import TaskForm from "../components/TaskForm";
import type { Task } from "../types/task";

type Props = {
  onSaveTask: (task: Task) => void;
  editingTask: Task | null;
};

function CreateTaskPage({ onSaveTask, editingTask }: Props) {
  return (
    <div className="page">
      <TaskForm onSaveTask={onSaveTask} editingTask={editingTask} />
    </div>
  );
}

export default CreateTaskPage;