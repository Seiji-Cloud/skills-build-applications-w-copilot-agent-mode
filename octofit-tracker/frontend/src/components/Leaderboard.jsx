import { useEffect, useState } from 'react';
import { normalizeRecords } from '../api';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
const LEADERBOARD_API_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/leaderboard`
  : 'http://localhost:8000/api/leaderboard';

function Leaderboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadLeaderboard() {
      try {
        const response = await fetch(LEADERBOARD_API_URL);
        if (!response.ok) {
          throw new Error('Unable to load leaderboard.');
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

    loadLeaderboard();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Leaderboard</h2>
            <p className="text-muted mb-0">Top scoring users in the tracker.</p>
          </div>
        </div>

        {loading && <p className="text-muted">Loading leaderboard...</p>}
        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {items.length === 0 ? (
              <div className="alert alert-info mb-0">No leaderboard entries were returned.</div>
            ) : (
              items.map((entry) => (
                <div className="list-group-item d-flex justify-content-between align-items-center" key={entry.id || entry.userId || entry.rank}>
                  <div>
                    <div className="fw-semibold">#{entry.rank ?? 'n/a'} • {entry.userId || 'unknown user'}</div>
                    <div className="text-muted small">Points: {entry.points ?? 'n/a'}</div>
                  </div>
                  <span className="badge text-bg-primary">{entry.points ?? 0}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Leaderboard;
