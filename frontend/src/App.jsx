import { useEffect, useMemo, useState } from "react";
import { api } from "./api.js";
import CourseCard from "./components/CourseCard.jsx";
import CourseForm from "./components/CourseForm.jsx";

const TABS = [
  { key: "all", label: "All" },
  { key: "in_progress", label: "In progress" },
  { key: "completed", label: "Completed" },
  { key: "not_started", label: "Not started" },
];

export default function App() {
  const [courses, setCourses] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  async function loadCourses(status = activeTab) {
    setLoading(true);
    setError("");
    try {
      const data = await api.list(status);
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCourses(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  async function handleAddCourse(payload) {
    const created = await api.create(payload);
    setShowForm(false);
    // Only splice into current view if it belongs in the active filter
    if (activeTab === "all" || created.status === activeTab) {
      setCourses((prev) => [created, ...prev]);
    }
  }

  async function handleStep(id, delta) {
    const updated = await api.updateProgress(id, delta);
    setCourses((prev) => {
      const next = prev.map((c) => (c._id === id ? updated : c));
      // Drop the card if it no longer belongs in the active filter
      return activeTab === "all" || updated.status === activeTab
        ? next
        : next.filter((c) => c._id !== id);
    });
  }

  async function handleDelete(id) {
    await api.remove(id);
    setCourses((prev) => prev.filter((c) => c._id !== id));
  }

  const stats = useMemo(() => {
    const total = courses.length;
    const completed = courses.filter((c) => c.status === "completed").length;
    const avgProgress = total
      ? Math.round(courses.reduce((sum, c) => sum + c.progressPercent, 0) / total)
      : 0;
    return { total, completed, avgProgress };
  }, [courses]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <h1>Ledger</h1>
          <p>A running log of what you're learning, and how far along you are.</p>
        </div>
        <div className="stat-strip">
          <div className="stat">
            <span className="value">{stats.total}</span>
            <span className="label">Courses</span>
          </div>
          <div className="stat">
            <span className="value">{stats.completed}</span>
            <span className="label">Completed</span>
          </div>
          <div className="stat">
            <span className="value">{stats.avgProgress}%</span>
            <span className="label">Avg. progress</span>
          </div>
        </div>
      </header>

      <div className="controls">
        <div className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="btn-add" onClick={() => setShowForm(true)}>
          + Add course
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading-state">Loading courses…</div>
      ) : courses.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing here yet</h3>
          <p>Add a course to start tracking your progress.</p>
        </div>
      ) : (
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onStep={handleStep}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {showForm && (
        <CourseForm onSubmit={handleAddCourse} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
