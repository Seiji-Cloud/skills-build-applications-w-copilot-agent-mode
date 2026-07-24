import './App.css'

function App() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="display-6 fw-bold">OctoFit Tracker</h1>
              <p className="lead text-muted">
                Track workouts, manage teams, and stay motivated.
              </p>
              <div className="d-grid gap-2 d-md-flex mt-4">
                <a className="btn btn-primary" href="#">View Dashboard</a>
                <a className="btn btn-outline-secondary" href="#">Create Team</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
