
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>
            Good day,{" "}
            {JSON.parse(localStorage.getItem("user") || "{}").name || "there"}!
          </h1>
          <p>Welcome to your glucose tracking dashboard.</p>
        </div>

        <div className="dashboard-actions">
          <Link to="/readings" className="add-reading-button">
            + Add Reading
          </Link>

          <Link to="/reports" className="add-reading-button">
            View Reports
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="logout-button"
          >
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-summary">
        <div className="summary-card">
          <h3>Today's Readings</h3>
          <p>—</p>
          <span>Total readings recorded today</span>
        </div>

        <div className="summary-card">
          <h3>Average Glucose</h3>
          <p>—</p>
          <span>Today's average (mg/dL)</span>
        </div>

        <div className="summary-card">
          <h3>Highest Reading</h3>
          <p>—</p>
          <span>Today's highest (mg/dL)</span>
        </div>

        <div className="summary-card">
          <h3>Lowest Reading</h3>
          <p>—</p>
          <span>Today's lowest (mg/dL)</span>
        </div>
      </section>

      <section className="dashboard-content">
        <div className="recent-readings">
          <div className="section-heading">
            <h2>Recent Readings</h2>
            <Link to="/readings">View all</Link>
          </div>

          <div className="empty-state">
            <h3>No readings yet</h3>
            <p>Your glucose readings will appear here.</p>
            <Link to="/readings">Add your first reading</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
