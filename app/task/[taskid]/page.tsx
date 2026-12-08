"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Archive, ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";

export default function TaskDetailPage() {
  const params = useParams<{ taskId: string }>();
  const router = useRouter();
  const taskId = params?.taskId || "card-7";

  const {
    state,
    toggleCompleteTask,
    toggleChecklistItem,
    addChecklistStep,
    moveTask,
    updateTask,
    archiveTask,
    restoreTask,
  } = useWorkspace();

  const [newStep, setNewStep] = useState("");
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");

  const task = state.tasks.find((t) => t.id === taskId);
  const board = task ? state.boards.find((b) => b.id === task.boardId) : null;

  const progress = useMemo(() => {
    if (!task || task.checklist.length === 0)
      return { done: 0, total: 0, pct: 0 };
    const done = task.checklist.filter((c) => c.done).length;
    const total = task.checklist.length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [task]);

  if (!task) {
    return (
      <AppShell>
        <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-section flex flex-col items-start gap-gutter-md max-w-lg">
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Task not found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This task may have been cleared from your local workspace.
          </p>
          <Link
            href="/"
            className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
          >
            Return to Boards Home
          </Link>
        </div>
      </AppShell>
    );
  }

  const isCompleted = Boolean(task.completed || task.column === "Done");
  const columns = board?.columns || [
    "Backlog",
    "This Week",
    "In Progress",
    "Done",
  ];

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStep.trim()) return;
    addChecklistStep(task.id, newStep);
    setNewStep("");
  };

  return (
    <AppShell>
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <Link
          href={board ? `/boards/${board.id}` : "/"}
          className="inline-flex items-center gap-gutter-sm px-gutter-sm py-1.5 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
        >
          <ArrowLeft className="w-4.5 h-4.5" aria-hidden="true" />
          <span>Back to {board ? board.title : "Boards Home"}</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleCompleteTask(task.id)}
          className={`inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap ${
            isCompleted
              ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
              : "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container"
          }`}
        >
          <CheckCircle2 className="w-4.5 h-4.5" aria-hidden="true" />
          <span>{isCompleted ? "Completed" : "Mark complete"}</span>
        </button>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-section items-start">
        <div className="flex flex-col gap-section min-w-0">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                {task.tag}
              </span>
              <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                {task.dueLabel}
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {task.title}
            </h1>
            {task.summary && (
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                {task.summary}
              </p>
            )}
          </div>

          <section
            aria-labelledby="notes-heading"
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <h2
                id="notes-heading"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                Notes
              </h2>
              <div className="flex items-center gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {task.editedLabel || "Edited 20m ago"}
                </span>
                {!editingNotes ? (
                  <button
                    type="button"
                    onClick={() => {
                      setNotesDraft(task.notes);
                      setEditingNotes(true);
                    }}
                    className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Edit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      updateTask(
                        task.id,
                        { notes: notesDraft },
                        "Updated task notes.",
                      );
                      setEditingNotes(false);
                    }}
                    className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Save
                  </button>
                )}
              </div>
            </div>

            {editingNotes ? (
              <textarea
                rows={5}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            ) : (
              <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                {task.notes.split("\n\n").map((para, i) => (
                  <p key={i} className="text-pretty whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </section>

          <section
            aria-labelledby="checklist-heading"
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <h2
                id="checklist-heading"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                Checklist
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {progress.done}/{progress.total} complete
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-state-change"
                style={{ width: `${progress.pct}%` }}
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              {task.checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low cursor-pointer hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                >
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleChecklistItem(task.id, item.id)}
                    className="rounded border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary focus:ring-light-primary"
                  />
                  <span
                    className={`font-body text-body-md ${
                      item.done
                        ? "line-through text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        : "text-light-on-surface dark:text-dark-on-surface"
                    }`}
                  >
                    {item.text}
                  </span>
                </label>
              ))}
            </div>

            <form
              onSubmit={handleAddStep}
              className="flex items-center gap-gutter-sm pt-gutter-xs"
            >
              <input
                type="text"
                value={newStep}
                onChange={(e) => setNewStep(e.target.value)}
                placeholder="Add a step..."
                className="flex-1 px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high whitespace-nowrap"
              >
                Add step
              </button>
            </form>
          </section>

          <section
            aria-labelledby="log-heading"
            className="flex flex-col gap-gutter-md"
          >
            <h2
              id="log-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Studio log
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {task.logs.length > 0 ? (
                task.logs.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-baseline justify-between gap-gutter-md p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low"
                  >
                    <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {entry.text}
                    </p>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 tabular-nums">
                      {entry.time}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-gutter-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No recent activity recorded for this card.
                </div>
              )}
            </div>
          </section>
        </div>

        <aside
          aria-label="Task properties"
          className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Column
            </span>
            <select
              aria-label="Task column"
              value={task.column}
              onChange={(e) => moveTask(task.id, e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              {columns.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Due date
            </span>
            <div className="flex items-center gap-gutter-sm px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <Calendar
                className="w-4 h-4 text-light-tertiary dark:text-dark-tertiary shrink-0"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Due date"
                value={task.dueLabel}
                onChange={(e) =>
                  updateTask(task.id, { dueLabel: e.target.value })
                }
                className="w-full bg-transparent border-0 p-0 font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums focus:ring-0 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Estimate
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {task.estimate || "1h 00m"}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Created
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {task.createdAt}
            </span>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            {task.archived ? (
              <button
                type="button"
                onClick={() => restoreTask(task.id)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container"
              >
                <Archive className="w-4.5 h-4.5" aria-hidden="true" />
                <span>Restore card</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  archiveTask(task.id);
                  router.push(board ? `/boards/${board.id}` : "/");
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
              >
                <Archive className="w-4.5 h-4.5" aria-hidden="true" />
                <span>Archive card</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
