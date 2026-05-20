import type { Task } from "../types/task";

type Props = {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
};

function TaskCard({ task, onDelete, onEdit }: Props) {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <p><b>Status:</b> {task.status}</p>
      <p><b>Priority:</b> {task.priority}</p>

      <button className="btn" onClick={() => onEdit(task)}>
        Edit
      </button>

      <button className="btn danger" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskCard;