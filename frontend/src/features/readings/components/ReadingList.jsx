
import { useEffect, useState } from "react";
import api from "../../../services/api";
import "./ReadingList.css";

function ReadingList({ refreshTrigger }) {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch readings
  useEffect(() => {
    async function fetchReadings() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/readings");
        setReadings(response.data.data);
      } catch (error) {
        setError("Unable to load readings.");
      } finally {
        setLoading(false);
      }
    }

    fetchReadings();
  }, [refreshTrigger]);

  // Delete reading
  async function handleDelete(readingId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this reading?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/readings/${readingId}`);

      setReadings((previousReadings) =>
        previousReadings.filter(
          (reading) => reading.id !== readingId
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to delete reading. Please try again."
      );
    }
  }

  return (
    <section className="reading-list">
      <h2>Reading History</h2>

      {loading && <p>Loading readings...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && readings.length === 0 && (
        <p className="empty-readings">
          No readings found. Add your first reading.
        </p>
      )}

      {!loading && !error && readings.length > 0 && (
        <div className="table-container">
          <table className="reading-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Glucose Value</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {readings.map((reading) => (
                <tr key={reading.id}>
                  <td>{reading.reading_date.slice(0, 10)}</td>
                  <td>{reading.time_slot}</td>
                  <td>{reading.glucose_value} mg/dL</td>
                  <td>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => handleDelete(reading.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ReadingList;
