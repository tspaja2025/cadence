"use client";

import { useWorkspace } from "@/lib/store";
import { ArrowRight, Kanban, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

function CommandSearchInner() {
  const router = useRouter();
  const { state, closeCommandSearch, openNewTaskModal } = useWorkspace();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const boards = state.boards.filter(
      (b) =>
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q),
    );
    const tasks = state.tasks
      .filter((t) => !t.archived)
      .filter(
        (t) =>
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.tag.toLowerCase().includes(q) ||
          t.column.toLowerCase().includes(q),
      )
      .slice(0, 8);
    return { boards, tasks };
  }, [query, state.boards, state.tasks]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] p-gutter-lg"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.12 }}
        onClick={closeCommandSearch}
        className="fixed inset-0 bg-light-on-surface/30 dark:bg-black/60"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.985 }}
        transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
        className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 shadow-[0_20px_48px_rgba(24,29,25,0.18)] overflow-hidden"
      >
        <div className="flex items-center gap-gutter-sm px-gutter-lg py-gutter-md border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
          <Search
            className="w-4.5 h-4.5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to board or task..."
            className="flex-1 bg-transparent border-0 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeCommandSearch}
            aria-label="Close quick search"
            className="inline-flex items-center justify-center w-7 h-7 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-gutter-sm flex flex-col gap-gutter-md">
          {results.boards.length > 0 && (
            <div className="flex flex-col gap-gutter-xs">
              <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Boards
              </span>
              {results.boards.map((board) => (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => {
                    closeCommandSearch();
                    router.push(`/boards/${board.id}`);
                  }}
                  className="flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                >
                  <span className="flex items-center gap-gutter-sm min-w-0">
                    <Kanban
                      className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {board.title}
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    {board.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.tasks.length > 0 && (
            <div className="flex flex-col gap-gutter-xs">
              <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tasks
              </span>
              {results.tasks.map((task) => {
                const b = state.boards.find((br) => br.id === task.boardId);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => {
                      closeCommandSearch();
                      router.push(`/tasks/${task.id}`);
                    }}
                    className="flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded text-left hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {task.title}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {b?.title} · {task.column}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {results.boards.length === 0 && results.tasks.length === 0 && (
            <div className="py-6 text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No matching boards or tasks for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCommandSearch();
                  openNewTaskModal();
                }}
                className="px-3 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
              >
                Create new task
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function CommandSearchModal() {
  const { commandSearchOpen } = useWorkspace();
  return (
    <AnimatePresence>
      {commandSearchOpen && <CommandSearchInner />}
    </AnimatePresence>
  );
}
