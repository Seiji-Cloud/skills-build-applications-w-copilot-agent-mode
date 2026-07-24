import mongoose, { Schema, model } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true },
});

const teamSchema = new Schema({
  name: { type: String, required: true },
  members: [{ type: String }],
});

const activitySchema = new Schema({
  userId: { type: String, required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  date: { type: String, required: true },
});

const leaderboardSchema = new Schema({
  userId: { type: String, required: true },
  points: { type: Number, required: true },
  rank: { type: Number, required: true },
});

const workoutSchema = new Schema({
  title: { type: String, required: true },
  difficulty: { type: String, required: true },
  duration: { type: Number, required: true },
});

export const User = model('User', userSchema);
export const Team = model('Team', teamSchema);
export const Activity = model('Activity', activitySchema);
export const LeaderboardEntry = model('LeaderboardEntry', leaderboardSchema);
export const Workout = model('Workout', workoutSchema);

export const connectToDatabase = async () => {
  const connectionString = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';

  try {
    await mongoose.connect(connectionString);
    return mongoose.connection;
  } catch (error) {
    if (process.env.MONGODB_URI) {
      throw error;
    }

    console.warn('MongoDB not available; using in-memory fallback data for development.');
    return null;
  }
};
