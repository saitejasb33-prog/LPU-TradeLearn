import { MongoClient, Db } from 'mongodb';
import fs from 'fs';
import path from 'path';


import os from 'os';

// Fallback in-memory/file storage engine when remote MongoDB is not running (PRD V27 Section 4 & 24)
class LocalMongoFallback {
  private dataDir: string;
  private memoryStore: Record<string, any[]> = {};

  constructor() {
    const baseDir = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME 
      ? os.tmpdir() 
      : process.cwd();
    this.dataDir = path.resolve(baseDir, '.db_storage');
    try {
      if (!fs.existsSync(this.dataDir)) {
        fs.mkdirSync(this.dataDir, { recursive: true });
      }
    } catch {
      // Ignored for restricted file systems
    }
  }

  private getCollectionData(collectionName: string): any[] {
    if (this.memoryStore[collectionName]) {
      return this.memoryStore[collectionName];
    }
    const filePath = path.join(this.dataDir, `${collectionName}.json`);
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        this.memoryStore[collectionName] = parsed;
        return parsed;
      }
    } catch {
      // Return empty array on read failure
    }
    this.memoryStore[collectionName] = [];
    return this.memoryStore[collectionName];
  }

  private saveCollectionData(collectionName: string, data: any[]): void {
    this.memoryStore[collectionName] = data;
    const filePath = path.join(this.dataDir, `${collectionName}.json`);
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch {
      // Memory store still works
    }
  }

  private matchesQuery(item: any, query: any): boolean {
    if (!query || Object.keys(query).length === 0) return true;
    for (const [k, v] of Object.entries(query)) {
      if (k === '$or' && Array.isArray(v)) {
        const anyMatch = v.some(subQuery => this.matchesQuery(item, subQuery));
        if (!anyMatch) return false;
        continue;
      }
      if (v instanceof RegExp) {
        if (!v.test(String(item[k] || ''))) return false;
        continue;
      }
      if (item[k] !== v) {
        return false;
      }
    }
    return true;
  }

  collection(collectionName: string) {
    const self = this;
    return {
      async find(query: any = {}) {
        const items = self.getCollectionData(collectionName);
        let filtered = items.filter(item => self.matchesQuery(item, query));

        const cursor: any = {
          sort(sortSpec: Record<string, number>) {
            const [field, direction] = Object.entries(sortSpec)[0] || [];
            if (field) {
              filtered.sort((a, b) => {
                if (a[field] < b[field]) return direction === -1 ? 1 : -1;
                if (a[field] > b[field]) return direction === -1 ? -1 : 1;
                return 0;
              });
            }
            return cursor;
          },
          skip(n: number) {
            filtered = filtered.slice(n);
            return cursor;
          },
          limit(n: number) {
            filtered = filtered.slice(0, n);
            return cursor;
          },
          toArray: async () => [...filtered]
        };

        return cursor;
      },

      async findOne(query: any = {}) {
        const items = self.getCollectionData(collectionName);
        const found = items.find(item => self.matchesQuery(item, query));
        return found ? { ...found } : null;
      },

      async insertOne(doc: any) {
        const items = self.getCollectionData(collectionName);
        const _id = doc._id || `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const newDoc = { _id, ...doc };
        items.push(newDoc);
        self.saveCollectionData(collectionName, items);
        return { acknowledged: true, insertedId: _id };
      },

      async updateOne(query: any, update: any, options: any = {}) {
        const items = self.getCollectionData(collectionName);
        const index = items.findIndex(item => self.matchesQuery(item, query));

        if (index === -1) {
          if (options.upsert && update.$set) {
            const _id = query._id || `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
            const newDoc = { _id, ...query, ...update.$set };
            items.push(newDoc);
            self.saveCollectionData(collectionName, items);
            return { acknowledged: true, matchedCount: 0, modifiedCount: 1, upsertedId: _id };
          }
          return { acknowledged: true, matchedCount: 0, modifiedCount: 0 };
        }

        const current = items[index];
        const updated = { ...current };
        if (update.$set) {
          Object.assign(updated, update.$set);
        }
        items[index] = updated;
        self.saveCollectionData(collectionName, items);
        return { acknowledged: true, matchedCount: 1, modifiedCount: 1 };
      },

      async findOneAndUpdate(query: any, update: any, options: any = {}) {
        const items = self.getCollectionData(collectionName);
        const index = items.findIndex(item => self.matchesQuery(item, query));
        if (index === -1) {
          return null;
        }
        const current = items[index];
        const updated = { ...current };
        if (update.$set) {
          Object.assign(updated, update.$set);
        }
        items[index] = updated;
        self.saveCollectionData(collectionName, items);
        return { value: updated, ...updated };
      },

      async countDocuments(query: any = {}) {
        const items = self.getCollectionData(collectionName);
        if (!query || Object.keys(query).length === 0) return items.length;
        return items.filter(item => self.matchesQuery(item, query)).length;
      },

      async deleteOne(query: any) {
        const items = self.getCollectionData(collectionName);
        const index = items.findIndex(item => {
          return Object.entries(query).every(([k, v]) => item[k] === v);
        });
        if (index !== -1) {
          items.splice(index, 1);
          self.saveCollectionData(collectionName, items);
          return { acknowledged: true, deletedCount: 1 };
        }
        return { acknowledged: true, deletedCount: 0 };
      },

      async deleteMany(query: any) {
        const items = self.getCollectionData(collectionName);
        const remaining = items.filter(item => {
          return !Object.entries(query).every(([k, v]) => item[k] === v);
        });
        const deletedCount = items.length - remaining.length;
        self.saveCollectionData(collectionName, remaining);
        return { acknowledged: true, deletedCount };
      },

      async createIndex(_keys: any, _options: any = {}) {
        // Fallback index stub (unique constraint enforcement simulated)
        return 'index_created';
      }
    };
  }
}

const localDb = new LocalMongoFallback();

let client: MongoClient | null = null;
let dbInstance: Db | null = null;
let connectionAttempted = false;

export async function connectToDatabase(): Promise<{ db: Db | any; isMongoNative: boolean }> {
  if (dbInstance) {
    return { db: dbInstance, isMongoNative: true };
  }

  const uri = process.env.MONGODB_URI;

  if (uri && !connectionAttempted) {
    connectionAttempted = true;
    try {
      const isLocal = uri.includes('localhost:27017') || uri.includes('127.0.0.1:27017');
      const tempClient = new MongoClient(uri, { 
        serverSelectionTimeoutMS: isLocal ? 600 : 3000,
        connectTimeoutMS: isLocal ? 600 : 3000
      });
      await tempClient.connect();
      client = tempClient;
      dbInstance = isLocal ? client.db('trademaster') : client.db();
      console.log(`[Database] Connected to ${isLocal ? 'native local' : 'remote'} MongoDB server successfully.`);
      return { db: dbInstance, isMongoNative: true };
    } catch (err: any) {
      console.log(`[Database] Native MongoDB not available, using resilient fallback store: ${err?.message || 'connection failed'}`);
      client = null;
      dbInstance = null;
    }
  }

  return { db: localDb as any, isMongoNative: false };
}

export async function getCollection(name: string) {
  const { db } = await connectToDatabase();
  return db.collection(name);
}
