import AddReadingForm from "../components/AddReadingForm";

import "./ReadingsPage.css";

function ReadingsPage() {
  return (
    <div className="readings-page">
      <header className="readings-header">
        <h1>Glucose Readings</h1>
        <p>Track and manage your daily blood glucose levels.</p>
      </header>

      <AddReadingForm />
    </div>
  );
}

export default ReadingsPage;
