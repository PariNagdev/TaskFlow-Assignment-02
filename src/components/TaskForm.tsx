import { useEffect, useState } from "react";
import type { Task, TaskPriority, TaskStatus } from "../types/task";

type Props = {
  onSaveTask: (task: Task) => void;
  editingTask: Task | null;
};

function TaskForm({ onSaveTask, editingTask }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("Todo");
  const [priority, setPriority] = useState<TaskPriority>("Low");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  // ✅ LOAD DATA INTO FORM WHEN EDITING
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setStatus(editingTask.status);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate || "");
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    const task: Task = {
      id: editingTask ? editingTask.id : Date.now(),
      title,
      description,
      status,
      priority,
      dueDate,
      createdAt: editingTask
        ? editingTask.createdAt
        : new Date().toISOString().split("T")[0],
    };

    onSaveTask(task);

    // RESET FORM
    setTitle("");
    setDescription("");
    setStatus("Todo");
    setPriority("Low");
    setDueDate("");
    setError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Update Task" : "Create Task"}</h2>

      {error && <p className="error">{error}</p>}

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
        <option value="Todo">Todo</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button className="btn" type="submit">
        {editingTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
}

export default TaskForm;