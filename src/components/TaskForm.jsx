// Task add aur edit dono ke liye ek hi form.
// onSubmit function parent page deta hai; error form ke upar hi dikhta hai.

import { useState } from "react";
import { getErrorMessage } from "../api/api.js";
import ErrorMessage from "./ErrorMessage.jsx";
import { toInputDate } from "../utils/helpers.js";

const EMPTY_TASK = { title: "", description: "", status: "todo", priority: "medium", dueDate: "" };

function TaskForm({ initialTask, onSubmit, submitText = "Save karein" }) {
  const [form, setForm] = useState(() => {
    if (!initialTask) return EMPTY_TASK;
    return {
      title: initialTask.title || "",
      description: initialTask.description || "",
      status: initialTask.status || "todo",
      priority: initialTask.priority || "medium",
      dueDate: toInputDate(initialTask.dueDate),
    };
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Kisi bhi input ke badalne par form ki value update karo
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task ka title likhna zaroori hai");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    } catch (err) {
      setError(getErrorMessage(err));
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <ErrorMessage message={error} />

      <label>
        Title *
        <input name="title" value={form.title} onChange={handleChange} placeholder="Jaise: Bill bharna" maxLength={100} />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Task ke baare me thoda likhein (optional)" maxLength={1000} />
      </label>

      <div className="form-row">
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="todo">Karna hai</option>
            <option value="in-progress">Chal raha hai</option>
            <option value="done">Ho gaya</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label>
          Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? "Save ho raha hai..." : submitText}
      </button>
    </form>
  );
}

export default TaskForm;
