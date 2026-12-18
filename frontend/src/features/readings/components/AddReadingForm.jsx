
function AddReadingForm() {
  return (
    <section className="add-reading-form">
      <h2>Add New Reading</h2>

      <form>
        <div>
          <label htmlFor="reading-date">Date</label>
          <input
            type="date"
            id="reading-date"
            name="reading_date"
            required
          />
        </div>

        <div>
          <label htmlFor="time-slot">Time Slot</label>
          <select id="time-slot" name="time_slot" required>
            <option value="">Select time slot</option>
            <option value="Morning fasting">Morning fasting</option>
            <option value="After breakfast">After breakfast</option>
            <option value="After lunch">After lunch</option>
            <option value="After dinner">After dinner</option>
          </select>
        </div>

        <div>
          <label htmlFor="glucose-value">Glucose Value (mg/dL)</label>
          <input
            type="number"
            id="glucose-value"
            name="glucose_value"
            placeholder="Enter glucose value"
            required
          />
        </div>

        <button type="submit">Save Reading</button>
      </form>
    </section>
  );
}

export default AddReadingForm;
