import { ClipboardList } from "lucide-react";

export default function EmptyState({ title, description }) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-4 rounded-full bg-teal-50 p-4 text-teal-700 dark:bg-teal-950 dark:text-teal-300">
        <ClipboardList className="h-8 w-8" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  );
}
