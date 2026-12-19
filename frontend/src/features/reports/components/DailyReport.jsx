
import { useEffect, useState } from "react";
import api from "../../../services/api";

import "./DailyReport.css";

function DailyReport() {
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDailyReport() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/reports/daily", {
          params: { date },
        });

        setReport(response.data.data || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load daily report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDailyReport();
  }, [date]);

  // Calculate daily summary
  const glucoseValues = report.map((reading) =>
    Number(reading.glucose_value)
  );

  const highest =
    glucoseValues.length > 0
      ? Math.max(...glucoseValues)
      : null;

  const lowest =
    glucoseValues.length > 0
      ? Math.min(...glucoseValues)
      : null;

  const average =
    glucoseValues.length > 0
      ? (
          glucoseValues.reduce((total, value) => total + value, 0) /
          glucoseValues.length
        ).toFixed(1)
      : null;

  const total = glucoseValues.length;

  return (
    <section className="report-section">
      <div className="report-header">
        <h2>Daily Report</h2>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      {loading && <p>Loading daily report...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && report.length === 0 && (
        <p>No readings found for this date.</p>
      )}

      {!loading && !error && report.length > 0 && (
        <>
          {/* Daily Summary */}
          <div className="daily-summary-grid">
            <div className="daily-summary-card">
              <h3>Highest</h3>
              <p>{highest} mg/dL</p>
            </div>

            <div className="daily-summary-card">
              <h3>Lowest</h3>
              <p>{lowest} mg/dL</p>
            </div>

            <div className="daily-summary-card">
              <h3>Average</h3>
              <p>{average} mg/dL</p>
            </div>

            <div className="daily-summary-card">
              <h3>Total Readings</h3>
              <p>{total}</p>
            </div>
          </div>

          {/* Daily Readings Table */}
          <div className="table-container">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Time Slot</th>
                  <th>Glucose Value</th>
                </tr>
              </thead>

              <tbody>
                {report.map((reading) => (
                  <tr
                    key={`${reading.reading_date}-${reading.time_slot}`}
                  >
                    <td>{reading.time_slot}</td>
                    <td>{reading.glucose_value} mg/dL</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export default DailyReport;
