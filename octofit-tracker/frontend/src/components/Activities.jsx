import { useEffect, useState } from 'react';
import { normalizeRecords } from '../api';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
const ACTIVITIES_API_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/activities`
  : 'http://localhost:8000/api/activities';

function Activities() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadActivities() {
      try {
        const response = await fetch(ACTIVITIES_API_URL);
        if (!response.ok) {
          throw new Error('Unable to load activities.');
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

    loadActivities();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Activities</h2>
            <p className="text-muted mb-0">Recent fitness activity from the backend service.</p>
          </div>
        </div>

        {loading && <p className="text-muted">Loading activities...</p>}
        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && (
          <div className="row g-3">
            {items.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-info mb-0">No activities were returned.</div>
              </div>
            ) : (
              items.map((activity) => (
                <div className="col-md-6" key={activity.id || activity.userId || activity.type}>
                  <div className="border rounded p-3 h-100">
                    <div className="fw-semibold">{activity.type || 'Activity'}</div>
                    <div className="text-muted small">{activity.date || 'Unknown date'}</div>
                    <div className="mt-2">Duration: {activity.duration ?? 'n/a'} min</div>
                    <div className="text-muted small">User ID: {activity.userId || 'unknown'}</div>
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

export default Activities;
