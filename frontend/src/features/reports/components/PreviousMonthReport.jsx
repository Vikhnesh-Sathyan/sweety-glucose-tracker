import { useEffect, useState } from "react";
import api from "../../../services/api";

import "./DailyReport.css";
import "./MonthToDateReport.css";

function PreviousMonthReport() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPreviousMonthReport() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/reports/previous-month");

        setReport(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load previous month report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchPreviousMonthReport();
  }, []);

  return (
    <section className="report-section">
      <h2>Previous Month Report</h2>

      {loading && <p>Loading previous month report...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && report && (
        <div className="report-summary">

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

export default PreviousMonthReport;