export type BoardColor = "primary" | "accent" | "secondary" | "outline";

export type TaskTag =
  "Product" | "Writing" | "Ops" | "Workspace" | "Reading" | "Personal";

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface ActivityLogEntry {
  id: string;
  text: string;
  time: string;
}

export interface TaskCard {
  id: string;
  boardId: string;
  column: string;
  title: string;
  summary?: string;
  notes: string;
  tag: string;
  dueLabel: string;
  dueSoon: boolean;
  dueToday?: boolean;
  timelineDay?:
    "Dec 2" | "Dec 4" | "Dec 5" | "Dec 6" | "Dec 8" | "Dec 10" | "Dec 12";
  timelineStartCol?: number;
  timelineSpan?: number;
  estimate?: string;
  createdAt: string;
  editedLabel?: string;
  completed?: boolean;
  archived?: boolean;
  checklist: ChecklistItem[];
  logs: ActivityLogEntry[];
}

export interface Board {
  id: string;
  title: string;
  category: string;
  description: string;
  color: BoardColor;
  columns: string[];
  updatedLabel: string;
}

export interface UserProfile {
  displayName: string;
  studioName: string;
  email: string;
  plan: string;
  isSignedIn: boolean;
}

export interface WorkspacePreferences {
  defaultBoardId: string;
  defaultColumn: string;
  showChecklistProgress: boolean;
  autoArchiveDone: boolean;
  enableKeyboardShortcuts: boolean;
  morningDigest: boolean;
  highlightDueSoon: boolean;
  theme: "light" | "dark";
}

export interface WorkspaceState {
  profile: UserProfile;
  preferences: WorkspacePreferences;
  boards: Board[];
  tasks: TaskCard[];
  sidebarCollapsed: boolean;
}
