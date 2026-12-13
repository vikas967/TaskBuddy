// Saare tasks ki list. Upar search box aur status/priority filters hain.
// Search likhne ke thodi der (0.4 sec) baad hi server se data mangaya jata hai.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks, deleteTask, getErrorMessage } from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import TaskCard from "../components/TaskCard.jsx";

function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Jab bhi search ya filter badle, tasks dobara mangwao
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getTasks({ search, status, priority })
        .then((data) => {
          setTasks(data.tasks);
          setError("");
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timer); // Jaldi-jaldi type karne par purana call cancel
  }, [search, status, priority]);

  async function handleDelete(task) {
    if (!window.confirm(`"${task.title}" ko delete karna hai?`)) return;
    try {
      await deleteTask(task._id);
      setTasks(tasks.filter((item) => item._id !== task._id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function clearFilters() {
    setSearch("");
    setStatus("");
    setPriority("");
  }

  const hasFilters = search || status || priority;

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="muted">{user.role === "admin" ? "Saare users ke tasks" : "Aapke saare tasks"}</p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary">+ Naya Task</Link>
      </div>

      <div className="filters card">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Title ya description se dhoondo..."
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Saare status</option>
          <option value="todo">Karna hai</option>
          <option value="in-progress">Chal raha hai</option>
          <option value="done">Ho gaya</option>
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">Saari priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {hasFilters && (
          <button className="btn btn-light" onClick={clearFilters}>Filters hatao</button>
        )}
      </div>

      <ErrorMessage message={error} />

      {loading ? (
        <Loader text="Tasks load ho rahe hain..." />
      ) : tasks.length === 0 ? (
        <div className="empty">
          {hasFilters ? (
            <p>Is search/filter se koi task nahi mila.</p>
          ) : (
            <>
              <p>Abhi koi task nahi hai.</p>
              <Link to="/tasks/new" className="btn btn-primary">Pehla task banao</Link>
            </>
          )}
        </div>
      ) : (
        <>
          <p className="muted">{tasks.length} task mile</p>
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} onDelete={handleDelete} showOwner={user.role === "admin"} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Tasks;
