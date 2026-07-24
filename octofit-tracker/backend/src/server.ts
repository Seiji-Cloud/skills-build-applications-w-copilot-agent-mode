import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase, User, Team, Activity, LeaderboardEntry, Workout } from './models';
import {
  activities as fallbackActivities,
  leaderboard as fallbackLeaderboard,
  teams as fallbackTeams,
  users as fallbackUsers,
  workouts as fallbackWorkouts,
} from './data';

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : `http://localhost:${port}`;
let isDatabaseReady = false;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'OctoFit Tracker backend is running', baseUrl });
});

app.get(['/api/users', '/api/users/'], async (_req, res) => {
  if (!isDatabaseReady) {
    return res.json(fallbackUsers);
  }

  const users = await User.find({}).lean();
  res.json(users);
});

app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
  if (!isDatabaseReady) {
    return res.json(fallbackTeams);
  }

  const teams = await Team.find({}).lean();
  res.json(teams);
});

app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
  if (!isDatabaseReady) {
    return res.json(fallbackActivities);
  }

  const activities = await Activity.find({}).lean();
  res.json(activities);
});

app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
  if (!isDatabaseReady) {
    return res.json(fallbackLeaderboard);
  }

  const leaderboard = await LeaderboardEntry.find({}).lean();
  res.json(leaderboard);
});

app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
  if (!isDatabaseReady) {
    return res.json(fallbackWorkouts);
  }

  const workouts = await Workout.find({}).lean();
  res.json(workouts);
});

connectToDatabase()
  .then((connection) => {
    isDatabaseReady = Boolean(connection);
    if (isDatabaseReady) {
      console.log('Connected to MongoDB');
    } else {
      console.log('MongoDB unavailable; using fallback data for development.');
    }

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
      console.log(`API base URL: ${baseUrl}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error);
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
      console.log(`API base URL: ${baseUrl}`);
    });
  });
