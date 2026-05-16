import { useEffect, useState } from "react";
import { Save, X } from "lucide-react";

import Button from "./Button.jsx";
import Field from "./Field.jsx";
import { toInputDateTime } from "../utils/date.js";

const initialState = {
  title: "",
  description: "",
  priority: "medium",
  due_date: "",
};

export default function TaskForm({ selectedTask, onCancel, onSubmit, submitting }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title,
        description: selectedTask.description || "",
        priority: selectedTask.priority,
        due_date: toInputDateTime(selectedTask.due_date),
      });
    } else {
      setForm(initialState);
    }
    setErrors({});
  }, [selectedTask]);

  const updateField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const validate = () => {
    const nextErrors = {};
    if (form.title.trim().length < 2) {
      nextErrors.title = "Title must be at least 2 characters.";
    }
    if (form.description.length > 2000) {
      nextErrors.description = "Description is too long.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    await onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      due_date: form.due_date ? new Date(form.due_date).toISOString() : null,
    });
    if (!selectedTask) {
      setForm(initialState);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <Field label="Title" error={errors.title}>
        <input
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          placeholder="Prepare sprint notes"
          className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </Field>

      <Field label="Description" error={errors.description}>
        <textarea
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          rows="4"
          placeholder="Add useful context"
          className="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Priority">
          <select
            value={form.priority}
            onChange={(event) => updateField("priority", event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </Field>

        <Field label="Due date">
          <input
            type="datetime-local"
            value={form.due_date}
            onChange={(event) => updateField("due_date", event.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </Field>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={submitting} className="flex-1">
          <Save className="h-4 w-4" />
          {selectedTask ? "Save changes" : "Create task"}
        </Button>
        {selectedTask ? (
          <Button type="button" variant="secondary" onClick={onCancel} aria-label="Cancel editing">
            <X className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </form>
  );
}
