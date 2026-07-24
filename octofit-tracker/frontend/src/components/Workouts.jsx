import { useEffect, useState } from 'react';
import { normalizeRecords } from '../api';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
const WORKOUTS_API_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/workouts`
  : 'http://localhost:8000/api/workouts';

function Workouts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadWorkouts() {
      try {
        const response = await fetch(WORKOUTS_API_URL);
        if (!response.ok) {
          throw new Error('Unable to load workouts.');
        }

        const payload = await response.json();
        if (isMounted) {
          setItems(normalizeRecords(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Request failed.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadWorkouts();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Workouts</h2>
            <p className="text-muted mb-0">Training plans available for each challenge.</p>
          </div>
        </div>

        {loading && <p className="text-muted">Loading workouts...</p>}
        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && (
          <div className="row g-3">
            {items.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-info mb-0">No workouts were returned.</div>
              </div>
            ) : (
              items.map((workout) => (
                <div className="col-md-6" key={workout.id || workout.title}>
                  <div className="border rounded p-3 h-100">
                    <div className="fw-semibold">{workout.title || 'Workout'}</div>
                    <div className="text-muted small">Difficulty: {workout.difficulty || 'unknown'}</div>
                    <div className="mt-2">Duration: {workout.duration ?? 'n/a'} min</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Workouts;
