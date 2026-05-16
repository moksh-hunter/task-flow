import { CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";

import Button from "./Button.jsx";
import { formatDueDate } from "../utils/date.js";

const priorityStyles = {
  low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  medium: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  high: "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
};

export default function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const completed = task.status === "completed";

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete(task)}
          className="mt-1 rounded-full text-slate-400 transition hover:text-teal-600"
          aria-label={completed ? "Mark task pending" : "Mark task completed"}
        >
          {completed ? <CheckCircle2 className="h-6 w-6 text-teal-600" /> : <Circle className="h-6 w-6" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`break-words text-base font-semibold ${completed ? "text-slate-400 line-through" : "text-slate-950 dark:text-white"}`}>
              {task.title}
            </h3>
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${priorityStyles[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          {task.description ? (
            <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-600 dark:text-slate-300">
              {task.description}
            </p>
          ) : null}
          <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            Due: {formatDueDate(task.due_date)}
          </p>
        </div>

        <div className="flex shrink-0 gap-1">
          <Button variant="ghost" className="h-9 w-9 p-0" onClick={() => onEdit(task)} aria-label="Edit task">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" className="h-9 w-9 p-0 text-rose-600" onClick={() => onDelete(task)} aria-label="Delete task">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
