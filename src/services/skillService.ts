import { 
  TraderSkillProfile, 
  TraderSkillItem, 
  TrainingPlan, 
  PersonalWeakness, 
  ProcessAchievement, 
  WeeklyTraderReview 
} from '../types';

const API_BASE = '/api';

function getAuthHeaders(userId: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'Authorization': `Bearer ${userId}`
  };
}

export async function fetchTraderProfile(userId: string): Promise<{
  profile: TraderSkillProfile;
  weaknesses: PersonalWeakness[];
  trainingPlan: TrainingPlan;
}> {
  const res = await fetch(`${API_BASE}/trader-profile`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch trader profile');
  return await res.json();
}

export async function fetchTraderSkills(userId: string): Promise<{
  skills: TraderSkillItem[];
  categoryScores: any;
  overallSkillScore: number;
  strongestSkill: string;
  weakestSkill: string;
}> {
  const res = await fetch(`${API_BASE}/trader-skills`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch trader skills');
  return await res.json();
}

export async function fetchTrainingPlan(userId: string): Promise<TrainingPlan> {
  const res = await fetch(`${API_BASE}/training-plan`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch training plan');
  const data = await res.json();
  return data.plan;
}

export async function completePlanDrill(userId: string, drillId: string): Promise<TrainingPlan> {
  const res = await fetch(`${API_BASE}/training-plan/drill/${drillId}`, {
    method: 'POST',
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to complete drill');
  const data = await res.json();
  return data.plan;
}

export async function fetchWeeklyReview(userId: string): Promise<WeeklyTraderReview> {
  const res = await fetch(`${API_BASE}/weekly-review`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch weekly review');
  const data = await res.json();
  return data.review;
}

export async function fetchAchievements(userId: string): Promise<ProcessAchievement[]> {
  const res = await fetch(`${API_BASE}/achievements`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch achievements');
  const data = await res.json();
  return data.achievements;
}

export async function fetchSkillLeaderboard(): Promise<any[]> {
  const res = await fetch(`${API_BASE}/skill-leaderboard`);
  if (!res.ok) throw new Error('Failed to fetch skill leaderboard');
  const data = await res.json();
  return data.leaderboard;
}
