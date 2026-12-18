
import { useState } from "react";
import "./AddReadingForm.css";

function AddReadingForm() {
  const [formData, setFormData] = useState({
    reading_date: "",
    time_slot: "",
    glucose_value: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  }

  
async function handleSubmit(event) {
  event.preventDefault();

  if (!formData.reading_date) {
    setError("Please select a date.");
    return;
  }

  if (!formData.time_slot) {
    setError("Please select a time slot.");
    return;
  }

  if (formData.glucose_value === "") {
    setError("Please enter a glucose value.");
    return;
  }

  const glucoseValue = Number(formData.glucose_value);

  if (!Number.isInteger(glucoseValue) || glucoseValue < 40 || glucoseValue > 600) {
    setError("Value must be between 40 and 600 mg/dl.");
    return;
  }

  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  if (formData.reading_date > localToday) {
    setError("Date cannot be in the future.");
    return;
  }

  setError("");

  console.log("Ready to submit:", {
    ...formData,
    glucose_value: glucoseValue,
  });
}
  return (
    <section className="add-reading-form">
      <h2>Add New Reading</h2>
      <p>Record your blood glucose level.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="reading-date">Reading Date</label>
          <input
            type="date"
            id="reading-date"
            name="reading_date"
            value={formData.reading_date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="time-slot">Time Slot</label>
          <select
            id="time-slot"
            name="time_slot"
            value={formData.time_slot}
            onChange={handleChange}
          >
            <option value="">Choose a time slot</option>
            <option value="Morning fasting">Morning fasting</option>
            <option value="After breakfast">After breakfast</option>
            <option value="After lunch">After lunch</option>
            <option value="After dinner">After dinner</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="glucose-value">Glucose Value (mg/dL)</label>
          <input
            type="number"
            id="glucose-value"
            name="glucose_value"
            placeholder="Example: 120"
            min="40"
            max="600"
            step="1"
            value={formData.glucose_value}
            onChange={handleChange}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit">Save Reading</button>
      </form>
    </section>
  );
}

export default AddReadingForm;
