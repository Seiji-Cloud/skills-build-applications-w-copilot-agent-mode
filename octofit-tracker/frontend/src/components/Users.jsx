import { useEffect, useState } from 'react';
import { normalizeRecords } from '../api';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
const USERS_API_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api/users`
  : 'http://localhost:8000/api/users';

function Users() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        const response = await fetch(USERS_API_URL);
        if (!response.ok) {
          throw new Error('Unable to load users.');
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

    loadUsers();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 mb-1">Users</h2>
            <p className="text-muted mb-0">People participating in OctoFit challenges.</p>
          </div>
        </div>

        {loading && <p className="text-muted">Loading users...</p>}
        {error && <div className="alert alert-warning">{error}</div>}

        {!loading && !error && (
          <div className="row g-3">
            {items.length === 0 ? (
              <div className="col-12">
                <div className="alert alert-info mb-0">No users were returned.</div>
              </div>
            ) : (
              items.map((user) => (
                <div className="col-md-6" key={user.id || user.name}>
                  <div className="border rounded p-3 h-100">
                    <div className="fw-semibold">{user.name || 'Unnamed user'}</div>
                    <div className="text-muted small">{user.email || 'No email'}</div>
                    <div className="mt-2">
                      <span className="badge text-bg-secondary">{user.role || 'member'}</span>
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

export default Users;
