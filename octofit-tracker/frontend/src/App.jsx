import { NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

const navItems = [
  { to: '/', label: 'Overview', end: true },
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
];

function HomePage() {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h1 className="display-6 fw-bold">OctoFit Tracker</h1>
        <p className="lead text-muted">
          Track workouts, manage teams, and stay motivated with a multi-tier experience backed by the backend API.
        </p>
        <p className="text-muted mb-4">
          Set <strong>VITE_CODESPACE_NAME</strong> in <strong>.env.local</strong> to target the GitHub Codespaces API URL automatically. If it is not defined, the app falls back to the local backend.
        </p>
        <div className="row g-3">
          <div className="col-md-4">
            <div className="border rounded p-3 h-100">
              <h2 className="h6">Users</h2>
              <p className="text-muted small mb-0">See the athletes and captains participating in the program.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border rounded p-3 h-100">
              <h2 className="h6">Teams</h2>
              <p className="text-muted small mb-0">Review group structures and shared progress.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="border rounded p-3 h-100">
              <h2 className="h6">Workouts</h2>
              <p className="text-muted small mb-0">Explore upcoming routines and challenge options.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="container py-4 py-md-5">
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
              <h1 className="h3 fw-bold mb-1">OctoFit Tracker</h1>
              <p className="text-muted mb-0">Presentation tier powered by React 19 and router-based views.</p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-outline-secondary'}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}

export default App;
