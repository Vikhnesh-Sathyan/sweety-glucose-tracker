import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import api from "../../../services/api";

import "./GlucoseTrendChart.css";

function GlucoseTrendChart() {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReadings() {
      try {
        const response = await api.get("/readings");

        const sortedReadings = [...response.data.data].sort(
          (a, b) =>
            new Date(a.reading_date) - new Date(b.reading_date)
        );

        const chartData = sortedReadings.map((reading) => ({
          date: `${reading.reading_date.slice(0, 10)} - ${reading.time_slot}`,
          glucose: Number(reading.glucose_value),
        }));

        setReadings(chartData);
      } catch (error) {
        setError("Unable to load glucose trend.");
      } finally {
        setLoading(false);
      }
    }

    fetchReadings();
  }, []);

  if (loading) return <p>Loading glucose trend...</p>;

  if (error) return <p>{error}</p>;

  if (readings.length === 0) {
    return <p>No readings available to display the chart.</p>;
  }

  return (
    <section className="glucose-trend">
      <h2>Glucose Trend</h2>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={readings}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="date"
              angle={-25}
              textAnchor="end"
              height={80}
              interval="preserveStartEnd"
            />

            <YAxis
              domain={[40, 600]}
              label={{
                value: "Glucose (mg/dL)",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="glucose"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default GlucoseTrendChart;