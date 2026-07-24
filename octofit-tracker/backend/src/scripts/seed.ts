import mongoose from 'mongoose';
import { connectToDatabase, User, Team, Activity, LeaderboardEntry, Workout } from '../models';
import { users as fallbackUsers, teams as fallbackTeams, activities as fallbackActivities, leaderboard as fallbackLeaderboard, workouts as fallbackWorkouts } from '../data';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    const connection = await connectToDatabase();

    if (connection) {
      console.log('Connected to octofit_db');

      await User.deleteMany({});
      await Team.deleteMany({});
      await Activity.deleteMany({});
      await LeaderboardEntry.deleteMany({});
      await Workout.deleteMany({});

      await User.insertMany([
        { name: 'Aiko Tanaka', email: 'aiko@example.com', role: 'captain' },
        { name: 'Ben Carter', email: 'ben@example.com', role: 'member' },
        { name: 'Cora Diaz', email: 'cora@example.com', role: 'member' },
      ]);

      await Team.insertMany([
        {
          name: 'Night Runners',
          members: ['Aiko Tanaka', 'Ben Carter', 'Cora Diaz'],
        },
      ]);

      await Activity.insertMany([
        { userId: 'Aiko Tanaka', type: 'run', duration: 30, date: '2026-07-24' },
        { userId: 'Ben Carter', type: 'strength', duration: 45, date: '2026-07-24' },
        { userId: 'Cora Diaz', type: 'cycle', duration: 20, date: '2026-07-24' },
      ]);

      await LeaderboardEntry.insertMany([
        { userId: 'Aiko Tanaka', points: 1200, rank: 1 },
        { userId: 'Ben Carter', points: 950, rank: 2 },
        { userId: 'Cora Diaz', points: 800, rank: 3 },
      ]);

      await Workout.insertMany([
        { title: 'Morning Run', difficulty: 'easy', duration: 20 },
        { title: 'Core Circuit', difficulty: 'medium', duration: 35 },
        { title: 'HIIT Sprint', difficulty: 'hard', duration: 25 },
      ]);
    } else {
      console.log('Using fallback sample data for development.');
      console.log(JSON.stringify(fallbackUsers, null, 2));
      console.log(JSON.stringify(fallbackTeams, null, 2));
      console.log(JSON.stringify(fallbackActivities, null, 2));
      console.log(JSON.stringify(fallbackLeaderboard, null, 2));
      console.log(JSON.stringify(fallbackWorkouts, null, 2));
    }

    console.log('Database seeding complete');
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
