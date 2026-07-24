"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const data_1 = require("../data");
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        const connection = await (0, models_1.connectToDatabase)();
        if (connection) {
            console.log('Connected to octofit_db');
            await models_1.User.deleteMany({});
            await models_1.Team.deleteMany({});
            await models_1.Activity.deleteMany({});
            await models_1.LeaderboardEntry.deleteMany({});
            await models_1.Workout.deleteMany({});
            await models_1.User.insertMany([
                { name: 'Aiko Tanaka', email: 'aiko@example.com', role: 'captain' },
                { name: 'Ben Carter', email: 'ben@example.com', role: 'member' },
                { name: 'Cora Diaz', email: 'cora@example.com', role: 'member' },
            ]);
            await models_1.Team.insertMany([
                {
                    name: 'Night Runners',
                    members: ['Aiko Tanaka', 'Ben Carter', 'Cora Diaz'],
                },
            ]);
            await models_1.Activity.insertMany([
                { userId: 'Aiko Tanaka', type: 'run', duration: 30, date: '2026-07-24' },
                { userId: 'Ben Carter', type: 'strength', duration: 45, date: '2026-07-24' },
                { userId: 'Cora Diaz', type: 'cycle', duration: 20, date: '2026-07-24' },
            ]);
            await models_1.LeaderboardEntry.insertMany([
                { userId: 'Aiko Tanaka', points: 1200, rank: 1 },
                { userId: 'Ben Carter', points: 950, rank: 2 },
                { userId: 'Cora Diaz', points: 800, rank: 3 },
            ]);
            await models_1.Workout.insertMany([
                { title: 'Morning Run', difficulty: 'easy', duration: 20 },
                { title: 'Core Circuit', difficulty: 'medium', duration: 35 },
                { title: 'HIIT Sprint', difficulty: 'hard', duration: 25 },
            ]);
        }
        else {
            console.log('Using fallback sample data for development.');
            console.log(JSON.stringify(data_1.users, null, 2));
            console.log(JSON.stringify(data_1.teams, null, 2));
            console.log(JSON.stringify(data_1.activities, null, 2));
            console.log(JSON.stringify(data_1.leaderboard, null, 2));
            console.log(JSON.stringify(data_1.workouts, null, 2));
        }
        console.log('Database seeding complete');
        if (mongoose_1.default.connection.readyState !== 0) {
            await mongoose_1.default.disconnect();
        }
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
