// Ek task ko card ke roop me dikhata hai: title, status, priority, due date aur buttons.
// onDelete diya ho to Delete button bhi dikhta hai.

import { Link } from "react-router-dom";
import { STATUS_LABELS, PRIORITY_LABELS, formatDueDate, isOverdue } from "../utils/helpers.js";

function TaskCard({ task, onDelete, showOwner = false }) {
  const overdue = isOverdue(task);

  return (
    <div className="task-card">
      <div className="task-card-top">
        <Link to={`/tasks/${task._id}`} className="task-title">
          {task.title}
        </Link>
        <span className={`badge status-${task.status}`}>{STATUS_LABELS[task.status]}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span className={`badge priority-${task.priority}`}>{PRIORITY_LABELS[task.priority]} priority</span>
        <span className={overdue ? "due overdue" : "due"}>
          📅 {formatDueDate(task.dueDate)} {overdue && "(date nikal gayi)"}
        </span>
        {showOwner && task.user && <span className="owner">👤 {task.user.name}</span>}
      </div>

      <div className="task-actions">
        <Link to={`/tasks/${task._id}`} className="btn btn-light btn-small">Dekho</Link>
        <Link to={`/tasks/${task._id}/edit`} className="btn btn-light btn-small">Edit</Link>
        {onDelete && (
          <button className="btn btn-danger btn-small" onClick={() => onDelete(task)}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
