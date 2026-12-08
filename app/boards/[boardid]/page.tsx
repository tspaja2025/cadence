"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  CheckSquare,
  GripVertical,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";

export default function BoardPage() {
  const params = useParams<{ boardId: string }>();
  const boardId = params?.boardId || "veloce";

  const {
    state,
    openNewTaskModal,
    openCardDrawer,
    openCommandSearch,
    moveTask,
    archiveTask,
  } = useWorkspace();

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [openMenuColumn, setOpenMenuColumn] = useState<string | null>(null);

  const board = state.boards.find((b) => b.id === boardId);

  const boardTasks = useMemo(
    () => state.tasks.filter((t) => t.boardId === boardId && !t.archived),
    [state.tasks, boardId],
  );

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    boardTasks.forEach((t) => tags.add(t.tag));
    const ordered = ["Product", "Writing", "Ops"].filter((t) => tags.has(t));
    Array.from(tags).forEach((t) => {
      if (!ordered.includes(t)) ordered.push(t);
    });
    return ordered;
  }, [boardTasks]);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return boardTasks.filter((t) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "due" && t.dueSoon) ||
        t.tag === activeFilter;
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q) ||
        t.notes.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [boardTasks, activeFilter, searchQuery]);

  if (!board) {
    return (
      <AppShell>
        <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-section flex flex-col items-start gap-gutter-md max-w-lg">
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Board not found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This board may have been removed or renamed.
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

  const gridColsClass =
    board.columns.length === 3
      ? "grid-cols-1 md:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2 xl:grid-cols-4";

  return (
    <AppShell>
      <header className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-start justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {board.title}
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {board.description}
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter cards..."
                aria-label="Filter cards"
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
              onClick={() => openNewTaskModal({ boardId: board.id })}
              className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
            >
              <Plus className="w-4.5 h-4.5" aria-hidden="true" />
              <span>New card</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter by tag or due date"
          >
            <button
              type="button"
              aria-pressed={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                activeFilter === "all"
                  ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                  : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              }`}
            >
              All cards
            </button>
            <button
              type="button"
              aria-pressed={activeFilter === "due"}
              onClick={() => setActiveFilter("due")}
              className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                activeFilter === "due"
                  ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                  : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              }`}
            >
              Due soon
            </button>
            {availableTags.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={activeFilter === tag}
                onClick={() => setActiveFilter(tag)}
                className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  activeFilter === tag
                    ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {board.columns.length} columns · {filteredTasks.length} cards
          </span>
        </div>
      </header>

      <section
        aria-label="Kanban board columns"
        className={`grid ${gridColsClass} gap-gutter-xl items-start`}
      >
        {board.columns.map((colName) => {
          const colCards = filteredTasks.filter((t) => t.column === colName);
          const isDropTarget = dragOverColumn === colName;

          return (
            <div
              key={colName}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverColumn(colName);
              }}
              onDragLeave={() => setDragOverColumn(null)}
              onDrop={(e) => {
                e.preventDefault();
                const id =
                  e.dataTransfer.getData("text/plain") || draggedTaskId;
                if (id) moveTask(id, colName);
                setDraggedTaskId(null);
                setDragOverColumn(null);
              }}
              className={`bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-md p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change ${
                isDropTarget
                  ? "ring-2 ring-light-primary/40 dark:ring-dark-primary/40 bg-light-surface-container dark:bg-dark-surface-container"
                  : ""
              }`}
            >
              <div className="relative flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {colName}
                  </h2>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {colCards.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenuColumn((prev) =>
                      prev === colName ? null : colName,
                    )
                  }
                  aria-label={`Column options for ${colName}`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  <MoreHorizontal className="w-4.5 h-4.5" aria-hidden="true" />
                </button>

                {openMenuColumn === colName && (
                  <div className="absolute right-0 top-9 z-20 w-44 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shadow-lg p-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenuColumn(null);
                        openNewTaskModal({
                          boardId: board.id,
                          column: colName,
                        });
                      }}
                      className="text-left px-3 py-1.5 rounded font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
                    >
                      Add card to {colName}
                    </button>
                    {colName === "Done" && colCards.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          colCards.forEach((c) => archiveTask(c.id));
                          setOpenMenuColumn(null);
                        }}
                        className="text-left px-3 py-1.5 rounded font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
                      >
                        Archive all Done cards
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-gutter-md">
                {colCards.map((card) => {
                  const doneItems = card.checklist.filter((c) => c.done).length;
                  const hasChecklist =
                    state.preferences.showChecklistProgress &&
                    card.checklist.length > 0;
                  const isOpsTag = card.tag === "Ops";
                  const isDoneColumn = colName === "Done";
                  const highlightDue =
                    state.preferences.highlightDueSoon &&
                    card.dueSoon &&
                    !isDoneColumn;

                  return (
                    <div
                      key={card.id}
                      role="button"
                      tabIndex={0}
                      draggable
                      onDragStart={(e) => {
                        setDraggedTaskId(card.id);
                        e.dataTransfer.setData("text/plain", card.id);
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onDragEnd={() => {
                        setDraggedTaskId(null);
                        setDragOverColumn(null);
                      }}
                      onClick={() => openCardDrawer(card.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openCardDrawer(card.id);
                        }
                      }}
                      className={`w-full text-left bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-gutter-lg card-elevation card-elevation-hover transition-all duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary flex flex-col gap-gutter-md cursor-pointer ${
                        draggedTaskId === card.id ? "opacity-50" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm ${
                            isOpsTag
                              ? "bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface-variant dark:text-dark-on-surface-variant"
                              : "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                          }`}
                        >
                          {card.tag}
                        </span>

                        {isDoneColumn ? (
                          <CheckCircle2
                            className="w-4 h-4 text-success dark:text-dark-primary"
                            aria-label="Completed"
                          />
                        ) : (
                          highlightDue && (
                            <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                              {card.dueLabel}
                            </span>
                          )
                        )}
                      </div>

                      <header>
                        <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                          {card.title}
                        </p>
                      </header>

                      <div className="flex items-center justify-between gap-gutter-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {hasChecklist ? (
                          <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm tabular-nums">
                            <CheckSquare
                              className="w-[15px] h-[15px]"
                              aria-hidden="true"
                            />
                            <span>
                              {doneItems}/{card.checklist.length}
                            </span>
                          </span>
                        ) : (
                          <span className="font-mono text-mono-sm tabular-nums">
                            {card.dueLabel !== "No due date"
                              ? card.dueLabel
                              : "—"}
                          </span>
                        )}

                        {!isDoneColumn && (
                          <GripVertical
                            className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  openNewTaskModal({ boardId: board.id, column: colName })
                }
                className="inline-flex items-center justify-start gap-gutter-sm px-gutter-sm py-1.5 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                <Plus className="w-4.5 h-4.5" aria-hidden="true" />
                <span>Add card</span>
              </button>
            </div>
          );
        })}
      </section>
    </AppShell>
  );
}
