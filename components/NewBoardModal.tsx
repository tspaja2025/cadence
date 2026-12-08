"use client";

import { useWorkspace } from "@/lib/store";
import { BoardColor } from "@/lib/types";
import { Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const COLOR_OPTIONS: { id: BoardColor; label: string; dotClass: string }[] = [
  {
    id: "primary",
    label: "Forest",
    dotClass: "bg-light-primary dark:bg-dark-primary",
  },
  { id: "accent", label: "Amber", dotClass: "bg-accent" },
  {
    id: "secondary",
    label: "Sage",
    dotClass: "bg-light-secondary dark:bg-dark-secondary",
  },
  {
    id: "outline",
    label: "Stone",
    dotClass: "bg-light-outline dark:bg-dark-outline",
  },
];

function NewBoardModalInner() {
  const router = useRouter();
  const { closeNewBoardModal, createBoard } = useWorkspace();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Project");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState<BoardColor>("primary");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => titleRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const board = createBoard({ title, category, description, color });
    closeNewBoardModal();
    router.push(`/boards/${board.id}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-board-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={closeNewBoardModal}
        className="fixed inset-0 bg-light-on-surface/35 dark:bg-black/60"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 6, scale: 0.985 }}
        transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
        className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 shadow-[0_20px_48px_rgba(24,29,25,0.16)] p-section flex flex-col gap-section"
      >
        <header className="flex items-center justify-between gap-gutter-md">
          <h2
            id="new-board-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            New board
          </h2>
          <button
            type="button"
            onClick={closeNewBoardModal}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <X className="w-4.5 h-4.5" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Board name
            </span>
            <input
              ref={titleRef}
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Winter Retreat Planning"
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Category label
            </span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Workspace, Writing, Personal"
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Summary
            </span>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short goal or target date for this board..."
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary focus:outline-none resize-none"
            />
          </label>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Accent marker
            </span>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {COLOR_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setColor(opt.id)}
                  aria-pressed={color === opt.id}
                  className={`inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    color === opt.id
                      ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                      : "bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${opt.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <footer className="pt-gutter-lg border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={closeNewBoardModal}
              className="px-3 py-2 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap"
            >
              <Plus className="w-4.5 h-4.5" aria-hidden="true" />
              <span>Create board</span>
            </button>
          </footer>
        </form>
      </motion.div>
    </div>
  );
}

export function NewBoardModal() {
  const { newBoardModalOpen } = useWorkspace();
  return (
    <AnimatePresence>
      {newBoardModalOpen && <NewBoardModalInner />}
    </AnimatePresence>
  );
}
