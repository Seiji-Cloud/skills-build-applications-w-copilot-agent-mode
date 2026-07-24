"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const models_1 = require("./models");
const data_1 = require("./data");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT) || 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : `http://localhost:${port}`;
let isDatabaseReady = false;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', message: 'OctoFit Tracker backend is running', baseUrl });
});
app.get(['/api/users', '/api/users/'], async (_req, res) => {
    if (!isDatabaseReady) {
        return res.json(data_1.users);
    }
    const users = await models_1.User.find({}).lean();
    res.json(users);
});
app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
    if (!isDatabaseReady) {
        return res.json(data_1.teams);
    }
    const teams = await models_1.Team.find({}).lean();
    res.json(teams);
});
app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
    if (!isDatabaseReady) {
        return res.json(data_1.activities);
    }
    const activities = await models_1.Activity.find({}).lean();
    res.json(activities);
});
app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
    if (!isDatabaseReady) {
        return res.json(data_1.leaderboard);
    }
    const leaderboard = await models_1.LeaderboardEntry.find({}).lean();
    res.json(leaderboard);
});
app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
    if (!isDatabaseReady) {
        return res.json(data_1.workouts);
    }
    const workouts = await models_1.Workout.find({}).lean();
    res.json(workouts);
});
(0, models_1.connectToDatabase)()
    .then((connection) => {
    isDatabaseReady = Boolean(connection);
    if (isDatabaseReady) {
        console.log('Connected to MongoDB');
    }
    else {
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
