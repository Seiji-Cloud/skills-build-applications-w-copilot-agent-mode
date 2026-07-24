import { useEffect, useState } from 'react';
import { normalizeRecords } from '../api';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
const TEAMS_API_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/teams`
  : 'http://localhost:8000/api/teams';

function Teams() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadTeams() {
      try {
        const response = await fetch(TEAMS_API_URL);
        if (!response.ok) {
          throw new Error('Unable to load teams.');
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

    loadTeams();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Teams</h2>
            <p className="text-muted mb-0">Collaborative groups and their membership.</p>
          </div>
        </div>

        {loading && <p className="text-muted">Loading teams...</p>}
        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && (
          <div className="row g-3">
            {items.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-info mb-0">No teams were returned.</div>
              </div>
            ) : (
              items.map((team) => (
                <div className="col-md-6" key={team.id || team.name}>
                  <div className="border rounded p-3 h-100">
                    <div className="fw-semibold">{team.name || 'Untitled team'}</div>
                    <div className="text-muted small mt-1">Members: {team.members?.length ?? 0}</div>
                    <div className="mt-2">
                      {(team.members || []).map((member) => (
                        <span className="badge text-bg-light me-2" key={member}>
                          {member}
                        </span>
                      ))}
                    </div>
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

export default Teams;
