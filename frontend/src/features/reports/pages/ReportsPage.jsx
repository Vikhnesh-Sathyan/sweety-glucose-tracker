import SummaryCards from "../components/SummaryCards";
import DailyReport from "../components/DailyReport";
import MonthToDateReport from "../components/MonthToDateReport";
import PreviousMonthReport from "../components/PreviousMonthReport";
import GlucoseTrendChart from "../components/GlucoseTrendChart";

import "./ReportsPage.css";

function ReportsPage() {
  return (
    <div className="reports-page">
      <header className="reports-header">
        <h1>Glucose Reports</h1>
        <p>View and understand your blood glucose readings.</p>
      </header>

      <SummaryCards />

      <GlucoseTrendChart />

      <DailyReport />

      <MonthToDateReport />

      <PreviousMonthReport />
    </div>
  );
}

export default ReportsPage;