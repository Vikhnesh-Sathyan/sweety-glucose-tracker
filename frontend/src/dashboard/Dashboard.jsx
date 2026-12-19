
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get logged-in user
    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser && storedUser !== "undefined") {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Unable to read user data:", error);
    }

    // Fetch readings
    async function fetchReadings() {
      try {
        const response = await api.get("/readings");
        setReadings(response.data.data || []);
      } catch (error) {
        console.error("Unable to load dashboard readings:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchReadings();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  }

  // Get today's date in YYYY-MM-DD format
  const today = [
    new Date().getFullYear(),
    String(new Date().getMonth() + 1).padStart(2, "0"),
    String(new Date().getDate()).padStart(2, "0"),
  ].join("-");

  // Filter today's readings
  const todayReadings = readings.filter(
    (reading) => String(reading.reading_date).slice(0, 10) === today
  );

  // Calculate today's summary
  const glucoseValues = todayReadings.map(
    (reading) => Number(reading.glucose_value)
  );

  const total = glucoseValues.length;

  const average =
    total > 0
      ? (
          glucoseValues.reduce((sum, value) => sum + value, 0) / total
        ).toFixed(1)
      : "—";

  const highest =
    total > 0 ? Math.max(...glucoseValues) : "—";

  const lowest =
    total > 0 ? Math.min(...glucoseValues) : "—";

  // Get latest five readings
  const recentReadings = [...readings]
    .sort((a, b) => {
      const dateA = String(a.reading_date).slice(0, 10);
      const dateB = String(b.reading_date).slice(0, 10);

      if (dateA !== dateB) {
        return dateB.localeCompare(dateA);
      }

      return new Date(b.created_at) - new Date(a.created_at);
    })
    .slice(0, 5);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Good day, {user.name || "there"}!</h1>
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
          <p>{loading ? "..." : total}</p>
          <span>Total readings recorded today</span>
        </div>

        <div className="summary-card">
          <h3>Average Glucose</h3>
          <p>{loading ? "..." : average}</p>
          <span>Today's average (mg/dL)</span>
        </div>

        <div className="summary-card">
          <h3>Highest Reading</h3>
          <p>{loading ? "..." : highest}</p>
          <span>Today's highest (mg/dL)</span>
        </div>

        <div className="summary-card">
          <h3>Lowest Reading</h3>
          <p>{loading ? "..." : lowest}</p>
          <span>Today's lowest (mg/dL)</span>
        </div>
      </section>

      <section className="dashboard-content">
        <div className="recent-readings">
          <div className="section-heading">
            <h2>Recent Readings</h2>
            <Link to="/readings">View all</Link>
          </div>

          {loading ? (
            <p>Loading readings...</p>
          ) : recentReadings.length === 0 ? (
            <div className="empty-state">
              <h3>No readings yet</h3>
              <p>Your glucose readings will appear here.</p>
              <Link to="/readings">Add your first reading</Link>
            </div>
          ) : (
            <div className="recent-readings-list">
              {recentReadings.map((reading) => (
                <div className="recent-reading-item" key={reading.id}>
                  <div>
                    <h3>{reading.time_slot}</h3>
                    <span>
                      {String(reading.reading_date).slice(0, 10)}
                    </span>
                  </div>

                  <strong>{reading.glucose_value} mg/dL</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
