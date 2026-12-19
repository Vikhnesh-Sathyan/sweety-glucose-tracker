
import { useEffect, useState } from "react";
import api from "../../../services/api";

import "./SummaryCards.css";

function SummaryCards() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSummary() {
      try {
        const response = await api.get("/reports/summary");

        setSummary(response.data.data);
      } catch (error) {
        setError("Unable to load glucose summary.");
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, []);

  if (loading) {
    return <p>Loading summary...</p>;
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  const cards = [
    {
      title: "Highest Reading",
      value: summary.highest ?? "—",
      unit: "mg/dL",
    },
    {
      title: "Lowest Reading",
      value: summary.lowest ?? "—",
      unit: "mg/dL",
    },
    {
      title: "Average Reading",
      value: summary.average ?? "—",
      unit: "mg/dL",
    },
    {
      title: "Total Readings",
      value: summary.total,
      unit: "readings",
    },
  ];

  return (
    <section className="summary-section">
      <h2>Overall Summary</h2>

      <div className="summary-grid">
        {cards.map((card) => (
          <div className="summary-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>
              {card.value} <span>{card.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SummaryCards;
