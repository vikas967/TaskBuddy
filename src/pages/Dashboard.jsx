// Dashboard: zaroori numbers (total, baaki, ho gaye, late) aur haal ke 5 tasks dikhata hai.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTaskStats, getErrorMessage } from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import StatCard from "../components/StatCard.jsx";
import TaskCard from "../components/TaskCard.jsx";

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTaskStats()
      .then((data) => {
        setStats(data.stats);
        setRecentTasks(data.recentTasks);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Dashboard load ho raha hai..." />;

  const isAdmin = user.role === "admin";

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1>Namaste, {user.name} 👋</h1>
          <p className="muted">{isAdmin ? "Aap admin hain: yahan saare users ke tasks ka hisaab hai." : "Yeh raha aapke kaam ka hisaab."}</p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary">+ Naya Task</Link>
      </div>

      <ErrorMessage message={error} />

      {stats && (
        <div className="stat-grid">
          <StatCard label="Total tasks" value={stats.total} color="blue" />
          <StatCard label="Karna hai" value={stats.todo} color="gray" />
          <StatCard label="Chal raha hai" value={stats.inProgress} color="orange" />
          <StatCard label="Ho gaye" value={stats.done} color="green" />
          <StatCard label="Date nikal gayi" value={stats.overdue} color="red" />
          {isAdmin && <StatCard label="Total users" value={stats.totalUsers} color="purple" />}
        </div>
      )}

      <div className="section-header">
        <h2>Haal ke tasks</h2>
        <Link to="/tasks">Saare tasks dekho →</Link>
      </div>

      {recentTasks.length === 0 ? (
        <div className="empty">
          <p>Abhi koi task nahi hai.</p>
          <Link to="/tasks/new" className="btn btn-primary">Pehla task banao</Link>
        </div>
      ) : (
        <div className="task-grid">
          {recentTasks.map((task) => (
            <TaskCard key={task._id} task={task} showOwner={isAdmin} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
