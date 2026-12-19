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
                <tr key={`${reading.reading_date}-${reading.time_slot}`}>
                    
                  <td>{reading.time_slot}</td>
                  <td>{reading.glucose_value} mg/dL</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default DailyReport;