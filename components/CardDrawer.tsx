"use client";

import { useWorkspace } from "@/lib/store";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

export function CardDrawer() {
  const {
    state,
    drawerTaskId,
    closeCardDrawer,
    toggleChecklistItem,
    addChecklistStep,
    moveTask,
    updateTask,
  } = useWorkspace();

  const [newStep, setNewStep] = useState("");
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");

  const task = drawerTaskId
    ? state.tasks.find((t) => t.id === drawerTaskId)
    : null;
  const board = task ? state.boards.find((b) => b.id === task.boardId) : null;

  const doneCount = task ? task.checklist.filter((c) => c.done).length : 0;
  const totalCount = task ? task.checklist.length : 0;

  const handleOpenNotesEdit = () => {
    if (!task) return;
    setNotesDraft(task.notes);
    setEditingNotes(true);
  };

  const handleSaveNotes = () => {
    if (!task) return;
    updateTask(task.id, { notes: notesDraft }, "Updated card notes.");
    setEditingNotes(false);
  };

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task || !newStep.trim()) return;
    addChecklistStep(task.id, newStep);
    setNewStep("");
  };

  const nextColumn =
    task && board ? (task.column === "Done" ? "In Progress" : "Done") : "Done";

  return (
    <AnimatePresence>
      {task && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={closeCardDrawer}
            className="fixed inset-0 bg-light-on-surface/20 dark:bg-black/50"
            aria-hidden="true"
          />

          <motion.aside
            aria-label="Card details"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-l border-light-outline-variant/40 dark:border-dark-outline-variant/40 shadow-[0_12px_32px_rgba(24,29,25,0.12)] flex flex-col justify-between p-section overflow-y-auto"
          >
            <div className="flex flex-col gap-section">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                  {task.column}
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <Link
                    href={`/tasks/${task.id}`}
                    onClick={closeCardDrawer}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-light-primary dark:text-dark-primary font-label text-label-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
                  >
                    <span>Open full view</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeCardDrawer}
                    aria-label="Close card details"
                    className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  >
                    <X className="w-4.5 h-4.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                  {task.title}
                </h2>
                <div className="flex flex-wrap items-center gap-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-sm">
                    {task.tag}
                  </span>
                  <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                    {task.dueLabel}
                  </span>
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    Notes
                  </span>
                  {!editingNotes ? (
                    <button
                      type="button"
                      onClick={handleOpenNotesEdit}
                      className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                    >
                      Edit
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                    >
                      Save
                    </button>
                  )}
                </div>
                {editingNotes ? (
                  <textarea
                    rows={4}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    className="w-full px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary focus:outline-none"
                  />
                ) : (
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose whitespace-pre-line">
                    {task.notes}
                  </p>
                )}
              </div>

              {/* Checklist */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    Checklist
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {doneCount}/{totalCount}
                  </span>
                </div>

                {totalCount > 0 ? (
                  <div className="flex flex-col gap-gutter-sm">
                    {task.checklist.map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
                      >
                        <input
                          type="checkbox"
                          checked={item.done}
                          onChange={() => toggleChecklistItem(task.id, item.id)}
                          className="rounded border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary focus:ring-light-primary"
                        />
                        <span
                          className={`font-body text-body-sm ${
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
                ) : (
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No checklist steps yet.
                  </p>
                )}

                <form
                  onSubmit={handleAddStep}
                  className="flex items-center gap-gutter-sm pt-gutter-xs"
                >
                  <input
                    type="text"
                    value={newStep}
                    onChange={(e) => setNewStep(e.target.value)}
                    placeholder="Add step..."
                    className="flex-1 px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Add checklist step"
                    className="inline-flex items-center justify-center w-8 h-8 rounded bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>

            <div className="pt-gutter-lg mt-section border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between gap-gutter-md">
              <button
                type="button"
                onClick={() => {
                  moveTask(task.id, nextColumn);
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high whitespace-nowrap"
              >
                <span>Move to {nextColumn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (editingNotes) handleSaveNotes();
                  closeCardDrawer();
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap"
              >
                <span>Save &amp; close</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
