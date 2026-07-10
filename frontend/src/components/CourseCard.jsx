import ProgressRing from "./ProgressRing.jsx";

const STATUS_LABEL = {
  completed: "Completed",
  in_progress: "In progress",
  not_started: "Not started",
};

export default function CourseCard({ course, onStep, onDelete }) {
  const { _id, title, instructor, category, totalLessons, completedLessons, notes, status, progressPercent } = course;

  return (
    <div className={`course-card status-${status}`}>
      <div className="card-top">
        <ProgressRing percent={progressPercent} status={status} />
        <div>
          <h3 className="card-title">{title}</h3>
          <div className="card-meta">
            {instructor} · {category} · {STATUS_LABEL[status]}
          </div>
        </div>
      </div>

      {notes && <p className="card-notes">{notes}</p>}

      <div className="card-actions">
        <div className="step-btns">
          <button
            className="step-btn"
            onClick={() => onStep(_id, -1)}
            disabled={completedLessons <= 0}
            aria-label="Mark one lesson as not done"
            title="-1 lesson"
          >
            −
          </button>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", alignSelf: "center" }}>
            {completedLessons}/{totalLessons}
          </span>
          <button
            className="step-btn"
            onClick={() => onStep(_id, 1)}
            disabled={completedLessons >= totalLessons}
            aria-label="Mark one lesson as done"
            title="+1 lesson"
          >
            +
          </button>
        </div>
        <button className="delete-link" onClick={() => onDelete(_id)}>
          Remove
        </button>
      </div>
    </div>
  );
}
