import type { Task } from "../types/task";

export const initialTasks: Task[] = [
  {
    id: 1,
    title: "Complete HTML structure",
    description: "Create semantic HTML structure for TaskFlow.",
    status: "Todo",
    priority: "High",
    dueDate: "2026-03-26",
    createdAt: "2026-03-20",
  },
  {
    id: 2,
    title: "Style UI with CSS",
    description: "Improve layout and responsiveness.",
    status: "In Progress",
    priority: "Medium",
    dueDate: "2026-03-28",
    createdAt: "2026-03-21",
  },
  {
    id: 3,
    title: "Add JavaScript logic",
    description: "Implement task add/delete functionality.",
    status: "Done",
    priority: "High",
    createdAt: "2026-03-22",
  },
  {
    id: 4,
    title: "Fix responsiveness",
    description: "Make layout mobile friendly.",
    status: "Todo",
    priority: "Low",
    createdAt: "2026-03-23",
  },
  {
    id: 5,
    title: "Prepare submission",
    description: "Record demo and upload GitHub repo.",
    status: "Todo",
    priority: "High",
    createdAt: "2026-03-24",
  },
];