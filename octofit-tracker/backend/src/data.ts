export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Team {
  id: string;
  name: string;
  members: string[];
}

export interface Activity {
  id: string;
  userId: string;
  type: string;
  duration: number;
  date: string;
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  points: number;
  rank: number;
}

export interface Workout {
  id: string;
  title: string;
  difficulty: string;
  duration: number;
}

export const users: User[] = [
  { id: '1', name: 'Aiko', email: 'aiko@example.com', role: 'captain' },
  { id: '2', name: 'Ben', email: 'ben@example.com', role: 'member' },
];

export const teams: Team[] = [
  { id: '1', name: 'Night Runners', members: ['1', '2'] },
];

export const activities: Activity[] = [
  { id: '1', userId: '1', type: 'run', duration: 30, date: '2026-07-24' },
  { id: '2', userId: '2', type: 'strength', duration: 45, date: '2026-07-24' },
];

export const leaderboard: LeaderboardEntry[] = [
  { id: '1', userId: '1', points: 1200, rank: 1 },
  { id: '2', userId: '2', points: 950, rank: 2 },
];

export const workouts: Workout[] = [
  { id: '1', title: 'Morning Run', difficulty: 'easy', duration: 20 },
  { id: '2', title: 'Core Circuit', difficulty: 'medium', duration: 35 },
];
