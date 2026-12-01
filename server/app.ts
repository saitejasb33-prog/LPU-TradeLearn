import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authenticateUser } from './middleware/auth.ts';
import subscriptionRoutes from './routes/subscriptionRoutes.ts';
import webhookRoutes from './routes/webhookRoutes.ts';
import adminRoutes from './routes/adminRoutes.ts';
import premiumRoutes from './routes/premiumRoutes.ts';
import skillRoutes from './routes/skillRoutes.ts';
import trainingRoutes from './routes/trainingRoutes.ts';
import tradeReviewRoutes from './routes/tradeReviewRoutes.ts';
import authRoutes from './routes/authRoutes.ts';
import dailyDrillRoutes from './routes/dailyDrillRoutes.ts';
import bugReportRoutes from './routes/bugReportRoutes.ts';
import { initPlansCollection } from './models/planModel.ts';
import { initSubscriptionCollection } from './models/subscriptionModel.ts';
import { initSkillCollection } from './models/skillModel.ts';
import { initScenarioCollection } from './models/trainingScenarioModel.ts';
import { initDailyDrillCollection } from './models/dailyDrillModel.ts';
import { initTradeReviewCollection } from './models/tradeReviewModel.ts';
import { initUserCollection } from './models/userModel.ts';
import { initBugReportCollection } from './models/bugReportModel.ts';

export function createServerApp() {
  const app = express();

  // CORS configuration
  app.use(cors({
    origin: true,
    credentials: true
  }));

  // Preserve raw body buffer for Razorpay cryptographic webhook verification (PRD Section 9)
  app.use(express.json({
    verify: (req: any, _res, buf) => {
      req.rawBody = buf.toString();
    }
  }));

  app.use(express.urlencoded({ extended: true }));

  // Global user authentication extraction
  app.use(authenticateUser);

  // Health check endpoint (PRD V35 Section 18)
  app.get('/api/health', (_req, res) => {
    const paymentsEnabled = process.env.PAYMENTS_ENABLED === 'true';
    res.json({
      status: 'healthy',
      app: 'LPU TradeLearn Free Trading Engine API Server',
      paymentsEnabled,
      pricing: 'FREE FOR ALL USERS',
      timestamp: new Date().toISOString()
    });
  });

  // Mount API Routers
  app.use('/api', authRoutes);
  app.use('/api', subscriptionRoutes);
  app.use('/api', skillRoutes);
  app.use('/api', trainingRoutes);
  app.use('/api', tradeReviewRoutes);
  app.use('/api/daily-drill', dailyDrillRoutes);
  app.use('/api', bugReportRoutes);
  app.use('/api/payment', webhookRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/premium', premiumRoutes);

  // Initialize DB collections on boot (PRD Section 15 & 38)
  initUserCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize users collection:', err);
  });
  initPlansCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize plans collection:', err);
  });
  initSubscriptionCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize subscriptions collection:', err);
  });
  initSkillCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize skills collection:', err);
  });
  initScenarioCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize scenarios collection:', err);
  });
  initDailyDrillCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize daily drills collection:', err);
  });
  initTradeReviewCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize trade reviews collection:', err);
  });
  initBugReportCollection().catch((err: any) => {
    console.error('[Server] Failed to initialize bug reports collection:', err);
  });

  return app;
}

export const serverApp = createServerApp();
