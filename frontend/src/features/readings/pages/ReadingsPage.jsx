import { useState } from "react";

import AddReadingForm from "../components/AddReadingForm";
import ReadingList from "../components/ReadingList";

import "./ReadingsPage.css";

function ReadingsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  function handleReadingAdded() {
    setRefreshTrigger((previous) => previous + 1);
  }

  return (
    <div className="readings-page">
      <header className="readings-header">
        <h1>Glucose Readings</h1>
        <p>Track and manage your daily blood glucose levels.</p>
      </header>

      <AddReadingForm onReadingAdded={handleReadingAdded} />

      <ReadingList refreshTrigger={refreshTrigger} />
    </div>
  );
}

export default ReadingsPage;