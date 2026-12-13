// Ek task ki puri jankari. Yahan se status jaldi badal sakte hain, edit ya delete kar sakte hain.

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTask, updateTask, deleteTask, getErrorMessage } from "../api/api.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { STATUS_LABELS, PRIORITY_LABELS, formatDate, formatDueDate, isOverdue } from "../utils/helpers.js";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getTask(id)
      .then((data) => setTask(data.task))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  async function changeStatus(newStatus) {
    setBusy(true);
    setError("");
    try {
      const data = await updateTask(id, { status: newStatus });
      setTask(data.task);
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setBusy(false);
  }

  async function handleDelete() {
    if (!window.confirm(`"${task.title}" ko delete karna hai?`)) return;
    setBusy(true);
    try {
      await deleteTask(id);
      navigate("/tasks");
    } catch (err) {
      setError(getErrorMessage(err));
      setBusy(false);
    }
  }

  if (loading) return <Loader text="Task load ho raha hai..." />;

  if (!task) {
    return (
      <div className="container narrow">
        <Link to="/tasks" className="back-link">← Saare tasks</Link>
        <ErrorMessage message={error || "Task nahi mila"} />
      </div>
    );
  }

  return (
    <div className="container narrow">
      <Link to="/tasks" className="back-link">← Saare tasks</Link>

      <div className="card detail">
        <div className="task-card-top">
          <h1>{task.title}</h1>
          <span className={`badge status-${task.status}`}>{STATUS_LABELS[task.status]}</span>
        </div>

        <ErrorMessage message={error} />

        <p className="detail-desc">{task.description || "Koi description nahi likhi gayi."}</p>

        <div className="detail-grid">
          <div>
            <span className="muted">Priority</span>
            <p><span className={`badge priority-${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span></p>
          </div>
          <div>
            <span className="muted">Due date</span>
            <p className={isOverdue(task) ? "overdue" : ""}>{formatDueDate(task.dueDate)}</p>
          </div>
          <div>
            <span className="muted">Banaya gaya</span>
            <p>{formatDate(task.createdAt)}</p>
          </div>
          {task.user && (
            <div>
              <span className="muted">Kiska task</span>
              <p>{task.user.name}</p>
            </div>
          )}
        </div>

        <div className="status-buttons">
          <span className="muted">Status badlo:</span>
          {Object.keys(STATUS_LABELS).map((key) => (
            <button
              key={key}
              className={task.status === key ? "btn btn-primary btn-small" : "btn btn-light btn-small"}
              disabled={busy || task.status === key}
              onClick={() => changeStatus(key)}
            >
              {STATUS_LABELS[key]}
            </button>
          ))}
        </div>

        <div className="task-actions">
          <Link to={`/tasks/${task._id}/edit`} className="btn btn-light">Edit</Link>
          <button className="btn btn-danger" onClick={handleDelete} disabled={busy}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
