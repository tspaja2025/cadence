"use client";

import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";
import { Flag, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

const WEEK_DAYS: {
  day: "Dec 2" | "Dec 3" | "Dec 4" | "Dec 5" | "Dec 6";
  label: string;
  isToday?: boolean;
}[] = [
  { day: "Dec 2", label: "Wed · Dec 2", isToday: true },
  { day: "Dec 3", label: "Thu · Dec 3" },
  { day: "Dec 4", label: "Fri · Dec 4" },
  { day: "Dec 5", label: "Sat · Dec 5" },
  { day: "Dec 6", label: "Sun · Dec 6" },
];

export default function UpcomingPage() {
  const { state, openNewTaskModal } = useWorkspace();
  const [viewMode, setViewMode] = useState<"timeline" | "calendar">("timeline");
  const [boardFilter, setBoardFilter] = useState<string>("all");

  const scheduledTasks = useMemo(() => {
    return state.tasks.filter(
      (t) =>
        !t.archived &&
        t.timelineDay &&
        (boardFilter === "all" || t.boardId === boardFilter),
    );
  }, [state.tasks, boardFilter]);

  const timelineItems = useMemo(() => {
    return scheduledTasks.filter((t) => t.timelineStartCol !== undefined);
  }, [scheduledTasks]);

  const filterBoards = useMemo(() => {
    const ids = new Set(
      state.tasks
        .filter((t) => !t.archived && t.timelineDay)
        .map((t) => t.boardId),
    );
    return state.boards.filter((b) => ids.has(b.id));
  }, [state.boards, state.tasks]);

  const colStartClass = (col = 1) => {
    switch (col) {
      case 2:
        return "col-start-2";
      case 3:
        return "col-start-3";
      case 4:
        return "col-start-4";
      case 5:
        return "col-start-5";
      case 6:
        return "col-start-6";
      default:
        return "col-start-1";
    }
  };

  const colSpanClass = (span = 1) => {
    switch (span) {
      case 2:
        return "col-span-2";
      case 3:
        return "col-span-3";
      default:
        return "col-span-1";
    }
  };

  return (
    <AppShell>
      <header className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-start justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface">
              December 2026
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Upcoming milestones and scheduled cards across your studio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <div
              role="tablist"
              aria-label="Schedule view"
              className="inline-flex items-center p-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "timeline"}
                onClick={() => setViewMode("timeline")}
                className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  viewMode === "timeline"
                    ? "bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface shadow-[0_1px_2px_rgba(24,29,25,0.06)]"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                Timeline
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "calendar"}
                onClick={() => setViewMode("calendar")}
                className={`px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  viewMode === "calendar"
                    ? "bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface shadow-[0_1px_2px_rgba(24,29,25,0.06)]"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                Week Grid
              </button>
            </div>

            <button
              type="button"
              onClick={() => openNewTaskModal({ dueLabel: "Dec 6" })}
              className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container whitespace-nowrap"
            >
              <Plus className="w-4.5 h-4.5" aria-hidden="true" />
              <span>Schedule task</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter by board"
          >
            <button
              type="button"
              aria-pressed={boardFilter === "all"}
              onClick={() => setBoardFilter("all")}
              className={`inline-flex items-center px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                boardFilter === "all"
                  ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                  : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              }`}
            >
              All boards
            </button>
            {filterBoards.map((board) => (
              <button
                key={board.id}
                type="button"
                aria-pressed={boardFilter === board.id}
                onClick={() => setBoardFilter(board.id)}
                className={`inline-flex items-center px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  boardFilter === board.id
                    ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                {board.title}
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Dec 2 – Dec 12 · {scheduledTasks.length} scheduled
          </span>
        </div>
      </header>

      {viewMode === "timeline" ? (
        <section
          aria-label="Project timeline"
          className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-lg flex flex-col gap-gutter-lg overflow-x-auto"
        >
          <div className="min-w-180 flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-[200px_1fr] gap-gutter-md items-center pb-gutter-sm border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Task &amp; board
              </span>
              <div className="grid grid-cols-6 gap-gutter-sm text-center items-center">
                <span className="font-mono text-mono-sm text-light-on-primary dark:text-dark-on-primary bg-light-primary dark:bg-dark-primary px-2 py-0.5 rounded-full tabular-nums">
                  Today · Dec 2
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Dec 4
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Dec 6
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Dec 8
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Dec 10
                </span>
                <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                  Dec 12
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {timelineItems.map((task) => {
                const board = state.boards.find((b) => b.id === task.boardId);
                const doneCount = task.checklist.filter((c) => c.done).length;
                const rightBadge =
                  task.id === "card-7" && task.checklist.length > 0
                    ? `${doneCount}/${task.checklist.length}`
                    : task.timelineDay;

                return (
                  <div
                    key={task.id}
                    className="grid grid-cols-[200px_1fr] gap-gutter-md items-center"
                  >
                    <Link
                      href={`/tasks/${task.id}`}
                      className="flex flex-col hover:underline min-w-0"
                    >
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {task.title}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {board?.title}
                      </span>
                    </Link>

                    <div className="grid grid-cols-6 gap-gutter-sm items-center">
                      <Link
                        href={`/tasks/${task.id}`}
                        className={`${colStartClass(task.timelineStartCol)} ${colSpanClass(
                          task.timelineSpan,
                        )} bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md px-3 py-2 shadow-[0_1px_3px_rgba(24,29,25,0.05)] flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change`}
                      >
                        {(task.timelineSpan ?? 1) > 1 && (
                          <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                            {task.column}
                          </span>
                        )}
                        <span
                          className={`font-mono text-mono-sm tabular-nums ${
                            task.dueSoon
                              ? "text-light-tertiary dark:text-dark-tertiary"
                              : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
                          }`}
                        >
                          {rightBadge}
                        </span>
                      </Link>
                    </div>
                  </div>
                );
              })}

              {(boardFilter === "all" || boardFilter === "veloce") && (
                <div className="grid grid-cols-[200px_1fr] gap-gutter-md items-center">
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-primary dark:text-dark-primary">
                      Veloce 1.0 Public Launch
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Milestone
                    </span>
                  </div>
                  <div className="grid grid-cols-6 gap-gutter-sm items-center">
                    <Link
                      href="/boards/veloce"
                      className="col-start-6 col-span-1 bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-md px-3 py-2 flex items-center justify-center gap-gutter-xs hover:bg-light-primary-container transition-colors"
                    >
                      <Flag className="w-4 h-4" aria-hidden="true" />
                      <span className="font-mono text-mono-sm tabular-nums">
                        Dec 12
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section
          aria-label="Week calendar"
          className="grid grid-cols-1 md:grid-cols-5 gap-gutter-lg items-start"
        >
          {WEEK_DAYS.map((col) => {
            const dayTasks = scheduledTasks.filter(
              (t) => t.timelineDay === col.day,
            );
            return (
              <div
                key={col.day}
                className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-md min-h-80"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-title text-title-md ${
                      col.isToday
                        ? "text-light-primary dark:text-dark-primary"
                        : "text-light-on-surface dark:text-dark-on-surface"
                    }`}
                  >
                    {col.label}
                  </span>
                  {col.isToday && (
                    <span className="font-label text-label-sm text-light-on-primary dark:text-dark-on-primary bg-light-primary dark:bg-dark-primary px-2 py-0.5 rounded-full">
                      Today
                    </span>
                  )}
                </div>

                {dayTasks.length > 0 ? (
                  dayTasks.map((task) => {
                    const board = state.boards.find(
                      (b) => b.id === task.boardId,
                    );
                    const shortBoard =
                      board?.id === "veloce"
                        ? "Veloce 1.0"
                        : board?.id === "studio"
                          ? "Studio"
                          : board?.title || "Board";
                    return (
                      <Link
                        key={task.id}
                        href={`/tasks/${task.id}`}
                        className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-md shadow-[0_1px_3px_rgba(24,29,25,0.05)] hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors flex flex-col gap-gutter-xs"
                      >
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {shortBoard}
                        </span>
                        <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {task.title}
                        </p>
                      </Link>
                    );
                  })
                ) : (
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Open studio day
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </AppShell>
  );
}
