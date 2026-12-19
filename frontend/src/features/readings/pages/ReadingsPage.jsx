
import { useState } from "react";

import AddReadingForm from "../components/AddReadingForm";
import ReadingList from "../components/ReadingList";

import "./ReadingsPage.css";

function ReadingsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingReading, setEditingReading] = useState(null);

  // Refresh reading history
  function handleReadingAdded() {
    setRefreshTrigger((previous) => previous + 1);
  }

  // Handle successful update
  function handleReadingUpdated() {
    setRefreshTrigger((previous) => previous + 1);
  }

  // Select reading for editing
  function handleEditReading(reading) {
    setEditingReading(reading);
  }

  // Cancel editing
  function handleCancelEdit() {
    setEditingReading(null);
  }

  return (
    <div className="readings-page">
      <header className="readings-header">
        <h1>Glucose Readings</h1>
        <p>Track and manage your daily blood glucose levels.</p>
      </header>

      <AddReadingForm
        onReadingAdded={handleReadingAdded}
        editingReading={editingReading}
        onReadingUpdated={handleReadingUpdated}
        onCancelEdit={handleCancelEdit}
      />

      <ReadingList
        refreshTrigger={refreshTrigger}
        onEditReading={handleEditReading}
      />
    </div>
  );
}

export default ReadingsPage;
