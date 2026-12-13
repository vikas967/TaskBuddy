// Task edit karne ka page. Pehle purana task load hota hai, phir form me bhar kar dikhta hai.

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTask, updateTask, getErrorMessage } from "../api/api.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import TaskForm from "../components/TaskForm.jsx";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTask(id)
      .then((data) => setTask(data.task))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(formData) {
    await updateTask(id, formData);
    navigate(`/tasks/${id}`);
  }

  if (loading) return <Loader text="Task load ho raha hai..." />;

  return (
    <div className="container narrow">
      <Link to={`/tasks/${id}`} className="back-link">← Wapas</Link>
      <h1>Task edit karein</h1>
      <ErrorMessage message={error} />
      {task && (
        <div className="card">
          <TaskForm initialTask={task} onSubmit={handleUpdate} submitText="Badlav save karein" />
        </div>
      )}
    </div>
  );
}

export default EditTask;
