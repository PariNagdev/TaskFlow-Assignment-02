import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";

import TaskListPage from "./pages/TaskListPage";
import CreateTaskPage from "./pages/CreateTaskPage";

import { initialTasks } from "./data/mockTasks";
import type { Task } from "./types/task";

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // ADD OR UPDATE TASK
  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      // UPDATE MODE
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? task : t))
      );
      setEditingTask(null);
    } else {
      // CREATE MODE
      setTasks((prev) => [...prev, task]);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
  };

  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <TaskListPage
              tasks={tasks}
              setTasks={setTasks}
              onEdit={handleEdit}
            />
          }
        />

        <Route
          path="/create"
          element={
            <CreateTaskPage
              onSaveTask={handleSaveTask}
              editingTask={editingTask}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;