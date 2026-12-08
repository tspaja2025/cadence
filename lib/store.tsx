"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { INITIAL_WORKSPACE_STATE } from "@/lib/seed";
import {
  Board,
  BoardColor,
  TaskCard,
  UserProfile,
  WorkspacePreferences,
  WorkspaceState,
} from "@/lib/types";

const STORAGE_KEY = "cadence_workspace_v1";

export interface NewTaskDefaults {
  boardId?: string;
  column?: string;
  dueLabel?: string;
}

interface WorkspaceContextValue {
  state: WorkspaceState;
  hydrated: boolean;
  syncStatus: "Synced" | "Syncing";
  // Modals & Drawers
  newTaskModalOpen: boolean;
  newTaskDefaults: NewTaskDefaults;
  openNewTaskModal: (defaults?: NewTaskDefaults) => void;
  closeNewTaskModal: () => void;
  newBoardModalOpen: boolean;
  openNewBoardModal: () => void;
  closeNewBoardModal: () => void;
  drawerTaskId: string | null;
  openCardDrawer: (taskId: string) => void;
  closeCardDrawer: () => void;
  commandSearchOpen: boolean;
  openCommandSearch: () => void;
  closeCommandSearch: () => void;
  // Mutations
  createBoard: (input: {
    title: string;
    category: string;
    description: string;
    color: BoardColor;
  }) => Board;
  createTask: (input: {
    boardId: string;
    column: string;
    title: string;
    notes: string;
    dueLabel: string;
    tag: string;
    checklistTexts: string[];
  }) => TaskCard;
  updateTask: (
    taskId: string,
    patch: Partial<TaskCard>,
    logMessage?: string,
  ) => void;
  moveTask: (taskId: string, toColumn: string) => void;
  toggleChecklistItem: (taskId: string, itemId: string) => void;
  addChecklistStep: (taskId: string, text: string) => void;
  toggleCompleteTask: (taskId: string) => void;
  archiveTask: (taskId: string) => void;
  restoreTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  clearArchivedTasks: () => void;
  resetWorkspace: () => void;
  updatePreferences: (patch: Partial<WorkspacePreferences>) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleSidebar: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function formatNowShort(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `Today, ${hh}:${mm}`;
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WorkspaceState>(INITIAL_WORKSPACE_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"Synced" | "Syncing">("Synced");

  const [newTaskModalOpen, setNewTaskModalOpen] = useState(false);
  const [newTaskDefaults, setNewTaskDefaults] = useState<NewTaskDefaults>({});
  const [newBoardModalOpen, setNewBoardModalOpen] = useState(false);
  const [drawerTaskId, setDrawerTaskId] = useState<string | null>(null);
  const [commandSearchOpen, setCommandSearchOpen] = useState(false);

  const syncTimerRef = useRef<number | null>(null);

  const pulseSync = useCallback(() => {
    setSyncStatus("Syncing");
    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      setSyncStatus("Synced");
    }, 160);
  }, []);

  // Load persisted state asynchronously on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as WorkspaceState;
          if (
            parsed &&
            Array.isArray(parsed.boards) &&
            Array.isArray(parsed.tasks)
          ) {
            setState(parsed);
          }
        }
      } catch {
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota fallback
    }
  }, [state, hydrated]);

  // Apply dark mode class cleanly on documentElement
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle(
      "dark",
      state.preferences.theme === "dark",
    );
  }, [state.preferences.theme, hydrated]);

  // Global keyboard shortcuts (Cmd+K, C to open New Task)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!state.preferences.enableKeyboardShortcuts) return;
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandSearchOpen((prev) => !prev);
        return;
      }

      if (
        !isInput &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.key.toLowerCase() === "c"
      ) {
        if (!newTaskModalOpen && !newBoardModalOpen && !commandSearchOpen) {
          e.preventDefault();
          setNewTaskDefaults({
            boardId: state.preferences.defaultBoardId,
            column: state.preferences.defaultColumn,
          });
          setNewTaskModalOpen(true);
        }
      }

      if (e.key === "Escape") {
        setCommandSearchOpen(false);
        setNewTaskModalOpen(false);
        setNewBoardModalOpen(false);
        setDrawerTaskId(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    state.preferences.enableKeyboardShortcuts,
    state.preferences.defaultBoardId,
    state.preferences.defaultColumn,
    newTaskModalOpen,
    newBoardModalOpen,
    commandSearchOpen,
  ]);

  const openNewTaskModal = useCallback(
    (defaults?: NewTaskDefaults) => {
      setNewTaskDefaults({
        boardId: defaults?.boardId ?? state.preferences.defaultBoardId,
        column: defaults?.column ?? state.preferences.defaultColumn,
        dueLabel: defaults?.dueLabel ?? "",
      });
      setNewTaskModalOpen(true);
    },
    [state.preferences.defaultBoardId, state.preferences.defaultColumn],
  );

  const closeNewTaskModal = useCallback(() => setNewTaskModalOpen(false), []);
  const openNewBoardModal = useCallback(() => setNewBoardModalOpen(true), []);
  const closeNewBoardModal = useCallback(() => setNewBoardModalOpen(false), []);
  const openCardDrawer = useCallback(
    (taskId: string) => setDrawerTaskId(taskId),
    [],
  );
  const closeCardDrawer = useCallback(() => setDrawerTaskId(null), []);
  const openCommandSearch = useCallback(() => setCommandSearchOpen(true), []);
  const closeCommandSearch = useCallback(() => setCommandSearchOpen(false), []);

  const createBoard = useCallback(
    (input: {
      title: string;
      category: string;
      description: string;
      color: BoardColor;
    }): Board => {
      const slug =
        input.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || "board";
      const newBoard: Board = {
        id: `${slug}-${Date.now().toString(36)}`,
        title: input.title.trim(),
        category: input.category.trim() || "Personal",
        description: input.description.trim() || "Personal studio board",
        color: input.color,
        columns: ["Backlog", "This Week", "In Progress", "Done"],
        updatedLabel: "Updated just now",
      };
      pulseSync();
      setState((prev) => ({
        ...prev,
        boards: [...prev.boards, newBoard],
      }));
      return newBoard;
    },
    [pulseSync],
  );

  const createTask = useCallback(
    (input: {
      boardId: string;
      column: string;
      title: string;
      notes: string;
      dueLabel: string;
      tag: string;
      checklistTexts: string[];
    }): TaskCard => {
      const dueTrim = input.dueLabel.trim();
      const lowerDue = dueTrim.toLowerCase();
      const isToday =
        lowerDue.includes("today") ||
        lowerDue.includes("dec 2") ||
        lowerDue.includes("dec 4");
      const isDueSoon =
        Boolean(dueTrim) &&
        (lowerDue.includes("today") ||
          lowerDue.includes("soon") ||
          lowerDue.includes("dec 2") ||
          lowerDue.includes("dec 3") ||
          lowerDue.includes("dec 4") ||
          lowerDue.includes("dec 5"));

      const newTask: TaskCard = {
        id: `card-${Date.now().toString(36)}`,
        boardId: input.boardId,
        column: input.column,
        title: input.title.trim(),
        notes:
          input.notes.trim() ||
          "Keep scope tight and ship the simplest version that feels great to use.",
        tag: input.tag || "Product",
        dueLabel: dueTrim || "No due date",
        dueSoon: isDueSoon,
        dueToday: isToday,
        timelineDay: lowerDue.includes("dec 4")
          ? "Dec 4"
          : lowerDue.includes("dec 6")
            ? "Dec 6"
            : lowerDue.includes("dec 8")
              ? "Dec 8"
              : lowerDue.includes("dec 10")
                ? "Dec 10"
                : lowerDue.includes("dec 12")
                  ? "Dec 12"
                  : dueTrim
                    ? "Dec 4"
                    : undefined,
        timelineStartCol: lowerDue.includes("dec 6")
          ? 3
          : lowerDue.includes("dec 8")
            ? 4
            : lowerDue.includes("dec 10")
              ? 5
              : lowerDue.includes("dec 12")
                ? 6
                : 2,
        timelineSpan: 1,
        estimate: "1h 00m",
        createdAt: "Dec 2, 2026",
        editedLabel: "Just now",
        completed: input.column === "Done",
        checklist: input.checklistTexts
          .filter((t) => t.trim().length > 0)
          .map((text, idx) => ({
            id: `step-${Date.now()}-${idx}`,
            text: text.trim(),
            done: false,
          })),
        logs: [
          {
            id: `log-${Date.now()}`,
            text: `Created card in ${input.column}.`,
            time: formatNowShort(),
          },
        ],
      };

      pulseSync();
      setState((prev) => ({
        ...prev,
        boards: prev.boards.map((b) =>
          b.id === input.boardId
            ? { ...b, updatedLabel: "Updated just now" }
            : b,
        ),
        tasks: [newTask, ...prev.tasks],
      }));

      return newTask;
    },
    [pulseSync],
  );

  const updateTask = useCallback(
    (taskId: string, patch: Partial<TaskCard>, logMessage?: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const nextLogs = logMessage
            ? [
                {
                  id: `log-${Date.now()}`,
                  text: logMessage,
                  time: formatNowShort(),
                },
                ...t.logs,
              ]
            : t.logs;
          return {
            ...t,
            ...patch,
            editedLabel: "Edited just now",
            logs: nextLogs,
          };
        }),
      }));
    },
    [pulseSync],
  );

  const moveTask = useCallback(
    (taskId: string, toColumn: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId || t.column === toColumn) return t;
          const fromCol = t.column;
          return {
            ...t,
            column: toColumn,
            completed: toColumn === "Done" ? true : false,
            editedLabel: "Edited just now",
            logs: [
              {
                id: `log-${Date.now()}`,
                text: `Moved card from ${fromCol} to ${toColumn}.`,
                time: formatNowShort(),
              },
              ...t.logs,
            ],
          };
        }),
      }));
    },
    [pulseSync],
  );

  const toggleChecklistItem = useCallback(
    (taskId: string, itemId: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          return {
            ...t,
            editedLabel: "Edited just now",
            checklist: t.checklist.map((item) =>
              item.id === itemId ? { ...item, done: !item.done } : item,
            ),
          };
        }),
      }));
    },
    [pulseSync],
  );

  const addChecklistStep = useCallback(
    (taskId: string, text: string) => {
      const clean = text.trim();
      if (!clean) return;
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          return {
            ...t,
            editedLabel: "Edited just now",
            checklist: [
              ...t.checklist,
              { id: `step-${Date.now()}`, text: clean, done: false },
            ],
          };
        }),
      }));
    },
    [pulseSync],
  );

  const toggleCompleteTask = useCallback(
    (taskId: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const nextCompleted = !(t.completed || t.column === "Done");
          const nextCol = nextCompleted ? "Done" : "In Progress";
          return {
            ...t,
            completed: nextCompleted,
            column: nextCol,
            editedLabel: "Edited just now",
            logs: [
              {
                id: `log-${Date.now()}`,
                text: nextCompleted
                  ? "Marked task complete."
                  : "Reopened task to In Progress.",
                time: formatNowShort(),
              },
              ...t.logs,
            ],
          };
        }),
      }));
    },
    [pulseSync],
  );

  const archiveTask = useCallback(
    (taskId: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                archived: true,
                logs: [
                  {
                    id: `log-${Date.now()}`,
                    text: "Archived card.",
                    time: formatNowShort(),
                  },
                  ...t.logs,
                ],
              }
            : t,
        ),
      }));
    },
    [pulseSync],
  );

  const restoreTask = useCallback(
    (taskId: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                archived: false,
                column: t.column === "Done" ? "This Week" : t.column,
                completed: false,
                logs: [
                  {
                    id: `log-${Date.now()}`,
                    text: "Restored from Archive.",
                    time: formatNowShort(),
                  },
                  ...t.logs,
                ],
              }
            : t,
        ),
      }));
    },
    [pulseSync],
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== taskId),
      }));
    },
    [pulseSync],
  );

  const clearArchivedTasks = useCallback(() => {
    pulseSync();
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => !t.archived),
    }));
  }, [pulseSync]);

  const resetWorkspace = useCallback(() => {
    pulseSync();
    setState(INITIAL_WORKSPACE_STATE);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(INITIAL_WORKSPACE_STATE),
      );
    } catch {}
  }, [pulseSync]);

  const updatePreferences = useCallback(
    (patch: Partial<WorkspacePreferences>) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
      }));
    },
    [pulseSync],
  );

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      pulseSync();
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    [pulseSync],
  );

  const toggleSidebar = useCallback(() => {
    pulseSync();
    setState((prev) => ({
      ...prev,
      sidebarCollapsed: !prev.sidebarCollapsed,
    }));
  }, [pulseSync]);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      state,
      hydrated,
      syncStatus,
      newTaskModalOpen,
      newTaskDefaults,
      openNewTaskModal,
      closeNewTaskModal,
      newBoardModalOpen,
      openNewBoardModal,
      closeNewBoardModal,
      drawerTaskId,
      openCardDrawer,
      closeCardDrawer,
      commandSearchOpen,
      openCommandSearch,
      closeCommandSearch,
      createBoard,
      createTask,
      updateTask,
      moveTask,
      toggleChecklistItem,
      addChecklistStep,
      toggleCompleteTask,
      archiveTask,
      restoreTask,
      deleteTask,
      clearArchivedTasks,
      resetWorkspace,
      updatePreferences,
      updateProfile,
      toggleSidebar,
    }),
    [
      state,
      hydrated,
      syncStatus,
      newTaskModalOpen,
      newTaskDefaults,
      openNewTaskModal,
      closeNewTaskModal,
      newBoardModalOpen,
      openNewBoardModal,
      closeNewBoardModal,
      drawerTaskId,
      openCardDrawer,
      closeCardDrawer,
      commandSearchOpen,
      openCommandSearch,
      closeCommandSearch,
      createBoard,
      createTask,
      updateTask,
      moveTask,
      toggleChecklistItem,
      addChecklistStep,
      toggleCompleteTask,
      archiveTask,
      restoreTask,
      deleteTask,
      clearArchivedTasks,
      resetWorkspace,
      updatePreferences,
      updateProfile,
      toggleSidebar,
    ],
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return ctx;
}
