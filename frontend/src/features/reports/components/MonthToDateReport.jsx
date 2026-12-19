import { useEffect, useState } from "react";
import api from "../../../services/api";

import "./MonthToDateReport.css";

function MonthToDateReport() {
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMonthToDateReport() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/reports/month-to-date", {
          params: { date },
        });

        setReport(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load month-to-date report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMonthToDateReport();
  }, [date]);

  return (
    <section className="report-section">
      <div className="report-header">
        <h2>Month-to-Date Report</h2>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      {loading && <p>Loading month-to-date report...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && report && (
        <div className="report-summary">
          <p>
            <strong>Period:</strong>{" "}
            {report.start_date} to {report.end_date}
          </p>
          <p>
            <strong>Total Readings:</strong> {report.total}
          </p>
          <p>
            <strong>Highest:</strong> {report.highest ?? "—"} mg/dL
          </p>
          <p>
            <strong>Lowest:</strong> {report.lowest ?? "—"} mg/dL
          </p>
          <p>
            <strong>Average:</strong> {report.average ?? "—"} mg/dL
          </p>
        </div>
      )}
    </section>
  );
}

export default MonthToDateReport;