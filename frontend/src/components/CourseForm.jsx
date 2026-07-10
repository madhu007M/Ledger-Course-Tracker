import { useState } from "react";

const initialState = {
  title: "",
  instructor: "",
  category: "",
  totalLessons: "",
  notes: "",
};

export default function CourseForm({ onSubmit, onClose }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.totalLessons) {
      setError("Title and total lessons are required.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        totalLessons: Number(form.totalLessons),
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add a course</h2>

        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Course title</label>
            <input
              id="title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. React & Node Fundamentals"
              autoFocus
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="instructor">Instructor</label>
              <input
                id="instructor"
                value={form.instructor}
                onChange={(e) => update("instructor", e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div className="field">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                placeholder="e.g. Web Dev"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="totalLessons">Total lessons</label>
            <input
              id="totalLessons"
              type="number"
              min="1"
              value={form.totalLessons}
              onChange={(e) => update("totalLessons", e.target.value)}
              placeholder="e.g. 12"
            />
          </div>

          <div className="field">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              rows={2}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Optional"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-add">
              Add course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
