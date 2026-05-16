import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ListChecks, Plus } from "lucide-react";

import { completeTask, createTask, deleteTask, fetchTasks, updateTask } from "../api/tasks";
import Button from "../components/Button.jsx";
import EmptyState from "../components/EmptyState.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import TaskFilters from "../components/TaskFilters.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskItem from "../components/TaskItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useTaskSocket } from "../hooks/useTaskSocket.js";

const defaultFilters = {
  search: "",
  status: "",
  priority: "",
};

export default function DashboardPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [formOpen, setFormOpen] = useState(true);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === "completed").length;
    const high = tasks.filter((task) => task.priority === "high").length;
    return { total: tasks.length, completed, high };
  }, [tasks]);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        search: filters.search || undefined,
        status: filters.status || undefined,
        priority: filters.priority || undefined,
      };
      const { data } = await fetchTasks(params);
      setTasks(data);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeoutId = window.setTimeout(loadTasks, 250);
    return () => window.clearTimeout(timeoutId);
  }, [loadTasks]);

  useTaskSocket(
    token,
    useCallback(() => {
      loadTasks();
    }, [loadTasks]),
  );

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedTask) {
        const { data } = await updateTask(selectedTask.id, payload);
        setTasks((current) => current.map((task) => (task.id === data.id ? data : task)));
        toast.success("Task updated");
        setSelectedTask(null);
      } else {
        const { data } = await createTask(payload);
        setTasks((current) => [data, ...current]);
        toast.success("Task created");
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || "Unable to save task");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;

    try {
      await deleteTask(task.id);
      setTasks((current) => current.filter((item) => item.id !== task.id));
      toast.success("Task deleted");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Unable to delete task");
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const { data } = await completeTask(task.id, task.status !== "completed");
      setTasks((current) => current.map((item) => (item.id === data.id ? data : item)));
    } catch (error) {
      toast.error(error.response?.data?.detail || "Unable to update task");
    }
  };

  const openEditor = (task) => {
    setSelectedTask(task);
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Plan, prioritize, and finish work without losing the thread.
          </p>
        </div>
        <Button onClick={() => setFormOpen((open) => !open)}>
          <Plus className="h-4 w-4" />
          {formOpen ? "Hide form" : "New task"}
        </Button>
      </div>

      <section className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Total tasks" value={stats.total} />
        <Stat label="Completed" value={stats.completed} />
        <Stat label="High priority" value={stats.high} />
      </section>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        {formOpen ? (
          <section className="h-fit rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 p-4 dark:border-slate-800">
              <h2 className="font-semibold text-slate-950 dark:text-white">
                {selectedTask ? "Edit task" : "Create task"}
              </h2>
            </div>
            <TaskForm
              selectedTask={selectedTask}
              submitting={submitting}
              onCancel={() => setSelectedTask(null)}
              onSubmit={handleSubmit}
            />
          </section>
        ) : null}

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <TaskFilters filters={filters} setFilters={setFilters} />
          <div className="min-h-96 p-4">
            {loading ? (
              <div className="grid min-h-80 place-items-center">
                <LoadingSpinner label="Loading tasks" />
              </div>
            ) : tasks.length === 0 ? (
              <EmptyState
                title="No tasks found"
                description="Create your first task or adjust the filters to bring tasks back into view."
              />
            ) : (
              <div className="space-y-3">
                <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  <ListChecks className="h-4 w-4" />
                  {tasks.length} task{tasks.length === 1 ? "" : "s"}
                </div>
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onEdit={openEditor}
                    onDelete={handleDelete}
                    onToggleComplete={handleToggleComplete}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
