"use client";

import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";
import { BoardColor } from "@/lib/types";
import { CalendarCheck, CheckCircle2, Clock, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

function boardDotClass(color: BoardColor): string {
  switch (color) {
    case "primary":
      return "bg-light-primary dark:bg-dark-primary";
    case "accent":
      return "bg-accent";
    case "secondary":
      return "bg-light-secondary dark:bg-dark-secondary";
    case "outline":
    default:
      return "bg-light-outline dark:bg-dark-outline";
  }
}

export default function Home() {
  const { state, openNewBoardModal, openCommandSearch } = useWorkspace();
  const [search, setSearch] = useState("");

  const firstName = useMemo(() => {
    const raw = state.profile.displayName.trim();
    return raw ? raw.split(" ")[0] : "Toni";
  }, [state.profile.displayName]);

  const activeTasks = useMemo(
    () => state.tasks.filter((t) => !t.archived),
    [state.tasks],
  );

  const metrics = useMemo(() => {
    const dueTodayTasks = activeTasks.filter(
      (t) => t.dueToday && !t.completed && t.column !== "Done",
    );
    const inProgressCount = activeTasks.filter(
      (t) => t.column === "In Progress",
    ).length;
    const shippedCount = activeTasks.filter(
      (t) => t.column === "Done" || t.completed,
    ).length;

    return {
      dueTodayTasks,
      dueTodayCount: dueTodayTasks.length,
      inProgressCount,
      shippedCount,
    };
  }, [activeTasks]);

  const filteredBoards = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.boards;
    return state.boards.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q),
    );
  }, [state.boards, search]);

  return (
    <AppShell>
      <header className="flex flex-wrap items-start justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Good morning, {firstName}
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {state.boards.length} active boards · {metrics.dueTodayCount} tasks
            due today across your studio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <label className="relative flex items-center w-64">
            <Search
              className="w-4.5 h-4.5 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search boards..."
              aria-label="Search boards"
              className="w-full pl-9 pr-12 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container focus:border-light-outline-variant dark:focus:border-dark-outline-variant focus:ring-0 focus:outline-none transition-colors duration-state-change"
            />
            <button
              type="button"
              onClick={openCommandSearch}
              aria-label="Open quick command search"
              className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant absolute right-2.5 hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              ⌘K
            </button>
          </label>

          <button
            type="button"
            onClick={openNewBoardModal}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
          >
            <Plus className="w-4.5 h-4.5" aria-hidden="true" />
            <span>New board</span>
          </button>
        </div>
      </header>

      <section
        aria-label="Studio summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
      >
        <Link
          href="/today"
          className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation card-elevation-hover transition-all duration-state-change hover:-translate-y-0.5 flex items-center justify-between gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Due today
            </span>
            <span className="font-headline text-headline-lg text-light-tertiary dark:text-dark-tertiary tabular-nums">
              {metrics.dueTodayCount}
            </span>
          </div>
          <CalendarCheck
            className="w-6 h-6 text-light-tertiary dark:text-dark-tertiary"
            aria-hidden="true"
          />
        </Link>

        <div className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              In progress
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {metrics.inProgressCount}
            </span>
          </div>
          <Clock
            className="w-6 h-6 text-light-primary dark:text-dark-primary"
            aria-hidden="true"
          />
        </div>

        <div className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Shipped this week
            </span>
            <span className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
              {metrics.shippedCount}
            </span>
          </div>
          <CheckCircle2
            className="w-6 h-6 text-light-primary dark:text-dark-primary"
            aria-hidden="true"
          />
        </div>
      </section>

      <section
        aria-labelledby="boards-heading"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="boards-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Your boards
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {filteredBoards.length}{" "}
            {filteredBoards.length === 1 ? "board" : "boards"}
          </span>
        </div>

        {filteredBoards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {filteredBoards.map((board, index) => {
              const boardTasks = activeTasks.filter(
                (t) => t.boardId === board.id,
              );
              const dueSoonCount = boardTasks.filter(
                (t) => t.dueSoon && !t.completed && t.column !== "Done",
              ).length;
              const isPrimaryFeatured = index === 0;

              return (
                <Link
                  key={board.id}
                  href={`/boards/${board.id}`}
                  className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation card-elevation-hover transition-all duration-state-change ease-state-change hover:-translate-y-0.5 flex flex-col justify-between gap-gutter-lg"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          isPrimaryFeatured
                            ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                            : "bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${boardDotClass(board.color)}`}
                          aria-hidden="true"
                        />
                        {board.category}
                      </span>
                      {dueSoonCount > 0 && (
                        <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                          {dueSoonCount} due soon
                        </span>
                      )}
                    </div>
                    <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {board.title}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {board.description}
                    </p>
                  </div>

                  <div className="pt-gutter-md border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span className="font-mono text-mono-sm tabular-nums">
                      {boardTasks.length} cards · {board.columns.length} columns
                    </span>
                    <span className="font-mono text-mono-sm tabular-nums">
                      {board.updatedLabel}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-section text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No boards match &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      <section
        aria-labelledby="today-heading"
        className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            id="today-heading"
            className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Focus today
          </h2>
          <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
            {metrics.dueTodayCount}{" "}
            {metrics.dueTodayCount === 1 ? "task" : "tasks"}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {metrics.dueTodayTasks.length > 0 ? (
            metrics.dueTodayTasks.map((task) => {
              const board = state.boards.find((b) => b.id === task.boardId);
              const isPrimaryBoard = board?.color === "primary";
              return (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        board ? boardDotClass(board.color) : "bg-light-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {task.title}
                    </span>
                    {board && (
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                          isPrimaryBoard
                            ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                            : "bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        }`}
                      >
                        {board.title}
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      task.dueLabel === "Due Today"
                        ? "text-light-tertiary dark:text-dark-tertiary"
                        : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    }`}
                  >
                    {task.dueLabel}
                  </span>
                </Link>
              );
            })
          ) : (
            <div className="p-gutter-md rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-body text-body-sm">
              All due-today tasks are complete. Enjoy the quiet studio.
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
