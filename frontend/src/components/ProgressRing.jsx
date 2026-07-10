const STATUS_COLOR = {
  completed: "#4c7a5e",
  in_progress: "#e3a23c",
  not_started: "#b98268",
};

export default function ProgressRing({ percent, status, size = 58, stroke = 5 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const color = STATUS_COLOR[status] || STATUS_COLOR.not_started;

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
        />
        <circle
          className="ring-progress"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="ring-label">{percent}%</span>
    </div>
  );
}
