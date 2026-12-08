"use client";

import { useWorkspace } from "@/lib/store";
import { Calendar, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const AVAILABLE_TAGS = ["Product", "Writing", "Ops", "Workspace", "Reading", "Personal"];

function NewTaskModalInner() {
  const { state, newTaskDefaults, closeNewTaskModal, createTask } =
    useWorkspace();

  const initialBoardId =
    newTaskDefaults.boardId || state.preferences.defaultBoardId || "veloce";
  const initialBoard =
    state.boards.find((b) => b.id === initialBoardId) || state.boards[0];
  const initialCols = initialBoard?.columns || [
    "Backlog",
    "This Week",
    "In Progress",
    "Done",
  ];
  const preferredCol =
    newTaskDefaults.column || state.preferences.defaultColumn || "This Week";
  const initialCol = initialCols.includes(preferredCol)
    ? preferredCol
    : initialCols[0];

  const [boardId, setBoardId] = useState(initialBoard?.id || "veloce");
  const [column, setColumn] = useState(initialCol);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [dueLabel, setDueLabel] = useState(newTaskDefaults.dueLabel || "");
  const [selectedTag, setSelectedTag] = useState("Product");
  const [checklist, setChecklist] = useState<
    { id: string; text: string; done: boolean }[]
  >([]);
  const [newStepText, setNewStepText] = useState("");

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => titleInputRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, []);

  const activeBoard =
    state.boards.find((b) => b.id === boardId) || state.boards[0];
  const columns = activeBoard?.columns || [
    "Backlog",
    "This Week",
    "In Progress",
    "Done",
  ];

  const handleAddStep = () => {
    const clean = newStepText.trim();
    if (!clean) return;
    setChecklist((prev) => [
      ...prev,
      { id: `draft-${Date.now()}`, text: clean, done: false },
    ]);
    setNewStepText("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createTask({
      boardId: activeBoard.id,
      column,
      title,
      notes,
      dueLabel,
      tag: selectedTag,
      checklistTexts: checklist.map((c) => c.text),
    });
    closeNewTaskModal();
  };

  const handleFormKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (title.trim()) {
        createTask({
          boardId: activeBoard.id,
          column,
          title,
          notes,
          dueLabel,
          tag: selectedTag,
          checklistTexts: checklist.map((c) => c.text),
        });
        closeNewTaskModal();
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={closeNewTaskModal}
        className="fixed inset-0 bg-light-on-surface/35 dark:bg-black/60"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 6, scale: 0.985 }}
        transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
        className="relative z-10 w-full max-w-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 shadow-[0_20px_48px_rgba(24,29,25,0.16)] p-section flex flex-col gap-section"
      >
        <header className="flex items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <h2
              id="modal-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              New task
            </h2>
            <select
              aria-label="Target board"
              value={boardId}
              onChange={(e) => {
                const nextId = e.target.value;
                setBoardId(nextId);
                const nextBoard = state.boards.find((b) => b.id === nextId);
                if (nextBoard && !nextBoard.columns.includes(column)) {
                  setColumn(nextBoard.columns[0]);
                }
              }}
              className="inline-flex items-center px-2.5 py-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant border border-transparent focus:border-light-primary focus:outline-none"
            >
              {state.boards.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={closeNewTaskModal}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </header>

        <form
          onSubmit={handleSubmit}
          onKeyDown={handleFormKeyDown}
          className="flex flex-col gap-gutter-lg"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Task title
            </span>
            <input
              ref={titleInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to happen?"
              required
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Notes
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add context, links, or acceptance criteria..."
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none resize-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Column
              </span>
              <select
                value={column}
                onChange={(e) => setColumn(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
              >
                {columns.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Due date
              </span>
              <div className="relative flex items-center">
                <Calendar
                  className="w-[16px] h-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={dueLabel}
                  onChange={(e) => setDueLabel(e.target.value)}
                  placeholder="e.g. Dec 6 or Today"
                  className="w-full pl-9 pr-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-mono text-mono-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none tabular-nums"
                />
              </div>
            </label>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Tags
            </span>
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Task tags"
            >
              {AVAILABLE_TAGS.map((tag) => {
                const selected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedTag(tag)}
                    className={`inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                      selected
                        ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                        : "bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    }`}
                  >
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Checklist
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {checklist.length} {checklist.length === 1 ? "step" : "steps"}
              </span>
            </div>
            {checklist.length > 0 && (
              <div className="flex flex-col gap-gutter-xs">
                {checklist.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-sm px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container"
                  >
                    <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {item.text}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.text}`}
                      onClick={() =>
                        setChecklist((prev) =>
                          prev.filter((c) => c.id !== item.id),
                        )
                      }
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center gap-gutter-sm">
              <input
                type="text"
                value={newStepText}
                onChange={(e) => setNewStepText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddStep();
                  }
                }}
                placeholder="Add a step..."
                className="flex-1 px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddStep}
                className="inline-flex items-center justify-center gap-gutter-xs px-3 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high whitespace-nowrap"
              >
                <span>Add step</span>
              </button>
            </div>
          </div>

          <footer className="pt-gutter-lg border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              ⌘↵ to create
            </span>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={closeNewTaskModal}
                className="inline-flex items-center justify-center gap-gutter-sm px-3 py-2 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <Plus className="w-4.5 h-4.5" aria-hidden="true" />
                <span>Create task</span>
              </button>
            </div>
          </footer>
        </form>
      </motion.div>
    </div>
  );
}

export function NewTaskModal() {
  const { newTaskModalOpen } = useWorkspace();
  return (
    <AnimatePresence>
      {newTaskModalOpen && <NewTaskModalInner />}
    </AnimatePresence>
  );
}
