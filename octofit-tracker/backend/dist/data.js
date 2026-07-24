"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workouts = exports.leaderboard = exports.activities = exports.teams = exports.users = void 0;
exports.users = [
    { id: '1', name: 'Aiko', email: 'aiko@example.com', role: 'captain' },
    { id: '2', name: 'Ben', email: 'ben@example.com', role: 'member' },
];
exports.teams = [
    { id: '1', name: 'Night Runners', members: ['1', '2'] },
];
exports.activities = [
    { id: '1', userId: '1', type: 'run', duration: 30, date: '2026-07-24' },
    { id: '2', userId: '2', type: 'strength', duration: 45, date: '2026-07-24' },
];
exports.leaderboard = [
    { id: '1', userId: '1', points: 1200, rank: 1 },
    { id: '2', userId: '2', points: 950, rank: 2 },
];
exports.workouts = [
    { id: '1', title: 'Morning Run', difficulty: 'easy', duration: 20 },
    { id: '2', title: 'Core Circuit', difficulty: 'medium', duration: 35 },
];
