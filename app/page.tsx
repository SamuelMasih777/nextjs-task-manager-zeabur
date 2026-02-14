import TaskApp from "@/components/TaskApp";

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Task Manager</h1>
          <p className="mt-1 text-sm text-slate-300">
            Categories, priorities, filters, sorting, and local persistence.
          </p>
        </div>
        <div className="hidden sm:block text-xs text-slate-400">
          Data is stored in your browser (localStorage).
        </div>
      </header>

      <TaskApp />

      <footer className="mt-8 border-t border-white/10 pt-4 text-xs text-slate-400">
        Built with Next.js + Tailwind CSS.
      </footer>
    </main>
  );
}
