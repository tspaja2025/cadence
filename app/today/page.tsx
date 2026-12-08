"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CheckCircle2, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";

export default function TodayPage() {
  const { state, openNewTaskModal, toggleCompleteTask, openCardDrawer } =
    useWorkspace();

  const todayTasks = useMemo(
    () =>
      state.tasks.filter(
        (t) => !t.archived && t.dueToday && !t.completed && t.column !== "Done",
      ),
    [state.tasks],
  );

  const completedToday = useMemo(
    () =>
      state.tasks.filter(
        (t) =>
          !t.archived && t.dueToday && (t.completed || t.column === "Done"),
      ),
    [state.tasks],
  );

  return (
    <AppShell>
      <header className="flex flex-wrap items-start justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Today
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Wed, Dec 2 · {todayTasks.length}{" "}
            {todayTasks.length === 1 ? "task" : "tasks"} queued for your studio
          </p>
        </div>

        <button
          type="button"
          onClick={() => openNewTaskModal({ dueLabel: "Due Today" })}
          className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap"
        >
          <Plus className="w-4.5 h-4.5" aria-hidden="true" />
          <span>Add task for today</span>
        </button>
      </header>

      <section
        aria-label="Due today tasks"
        className="flex flex-col gap-gutter-md"
      >
        {todayTasks.length > 0 ? (
          todayTasks.map((task) => {
            const board = state.boards.find((b) => b.id === task.boardId);
            const doneSteps = task.checklist.filter((c) => c.done).length;
            return (
              <div
                key={task.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation flex flex-wrap items-center justify-between gap-gutter-md"
              >
                <div className="flex items-start gap-gutter-md min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleCompleteTask(task.id)}
                    aria-label={`Mark "${task.title}" complete`}
                    className="mt-0.5 w-5 h-5 rounded-full border border-light-outline dark:border-dark-outline flex items-center justify-center text-transparent hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors shrink-0"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <button
                      type="button"
                      onClick={() => openCardDrawer(task.id)}
                      className="text-left font-title text-title-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                    >
                      {task.title}
                    </button>
                    <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span>{board?.title}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.column}</span>
                      {task.checklist.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {doneSteps}/{task.checklist.length} steps
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-md">
                  <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                    {task.dueLabel}
                  </span>
                  <Link
                    href={`/tasks/${task.id}`}
                    className="px-3 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container"
                  >
                    Open
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-section text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Nothing left for today
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Your focus list is clear. Pull a card from Upcoming or add a new
              task.
            </p>
          </div>
        )}
      </section>

      {completedToday.length > 0 && (
        <section
          aria-label="Completed today"
          className="flex flex-col gap-gutter-sm pt-gutter-md"
        >
          <h2 className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Completed today ({completedToday.length})
          </h2>
          {completedToday.map((task) => (
            <div
              key={task.id}
              className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-md flex items-center justify-between gap-gutter-md opacity-80"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <button
                  type="button"
                  onClick={() => toggleCompleteTask(task.id)}
                  aria-label={`Reopen "${task.title}"`}
                  className="text-light-primary dark:text-dark-primary shrink-0"
                >
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </button>
                <Link
                  href={`/tasks/${task.id}`}
                  className="font-body text-body-md line-through text-light-on-surface-variant dark:text-dark-on-surface-variant truncate"
                >
                  {task.title}
                </Link>
              </div>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                Done
              </span>
            </div>
          ))}
        </section>
      )}
    </AppShell>
  );
}
