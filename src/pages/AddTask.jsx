// Naya task banane ka page. Save hone ke baad task ka detail page khulta hai.

import { useNavigate } from "react-router-dom";
import { createTask } from "../api/api.js";
import TaskForm from "../components/TaskForm.jsx";

function AddTask() {
  const navigate = useNavigate();

  async function handleCreate(formData) {
    const data = await createTask(formData);
    navigate(`/tasks/${data.task._id}`);
  }

  return (
    <div className="container narrow">
      <h1>Naya Task</h1>
      <div className="card">
        <TaskForm onSubmit={handleCreate} submitText="Task banao" />
      </div>
    </div>
  );
}

export default AddTask;
