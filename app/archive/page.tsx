"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";

export default function ArchivePage() {
  const { state, restoreTask, deleteTask } = useWorkspace();
  const [boardFilter, setBoardFilter] = useState<string>("all");

  const archivedTasks = useMemo(
    () =>
      state.tasks.filter(
        (t) =>
          t.archived && (boardFilter === "all" || t.boardId === boardFilter),
      ),
    [state.tasks, boardFilter],
  );

  return (
    <AppShell>
      <header className="flex flex-wrap items-start justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            Archive
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Completed and shelved cards stored locally across your boards
          </p>
        </div>

        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {archivedTasks.length} archived
        </span>
      </header>

      <div
        className="flex flex-wrap items-center gap-gutter-sm"
        role="group"
        aria-label="Filter archived by board"
      >
        <button
          type="button"
          aria-pressed={boardFilter === "all"}
          onClick={() => setBoardFilter("all")}
          className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors whitespace-nowrap ${
            boardFilter === "all"
              ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
              : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          }`}
        >
          All boards
        </button>
        {state.boards.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={boardFilter === b.id}
            onClick={() => setBoardFilter(b.id)}
            className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors whitespace-nowrap ${
              boardFilter === b.id
                ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      <section
        aria-label="Archived cards"
        className="flex flex-col gap-gutter-sm"
      >
        {archivedTasks.length > 0 ? (
          archivedTasks.map((task) => {
            const board = state.boards.find((b) => b.id === task.boardId);
            return (
              <div
                key={task.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation flex flex-wrap items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
                  <Link
                    href={`/tasks/${task.id}`}
                    className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface hover:underline truncate"
                  >
                    {task.title}
                  </Link>
                  <div className="flex items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span>{board?.title}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {task.dueLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => restoreTask(task.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm hover:bg-light-surface-container"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/40"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-section text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Archive is empty
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Cards you archive from boards or task detail views will appear
              here.
            </p>
          </div>
        )}
      </section>
    </AppShell>
  );
}
