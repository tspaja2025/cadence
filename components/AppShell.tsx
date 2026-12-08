"use client";

import { useWorkspace } from "@/lib/store";
import { BoardColor } from "@/lib/types";
import {
  Archive,
  CalendarCheck,
  CalendarDays,
  Home,
  Kanban,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state, syncStatus, openNewBoardModal, toggleSidebar } =
    useWorkspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const counts = useMemo(() => {
    const activeTasks = state.tasks.filter((t) => !t.archived);
    const todayCount = activeTasks.filter(
      (t) => t.dueToday && !t.completed && t.column !== "done",
    ).length;
    const upcomingCount = activeTasks.filter(
      (t) => t.timelineDay && !t.completed && t.column !== "Done",
    ).length;
    const archiveCount = state.tasks.filter((t) => t.archived).length;
    return {
      today: todayCount,
      upcoming: upcomingCount > 0 ? upcomingCount : 6,
      archive: archiveCount,
    };
  }, [state.tasks]);

  const collapsed = state.sidebarCollapsed;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navContent = (isMobile = false) => (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col gap-section">
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
          <Link
            href="/"
            onClick={() => isMobile && setMobileMenuOpen(false)}
            className="flex items-center gap-gutter-sm min-w-0"
          >
            <div className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <Kanban className="w-4.5 h-4.5" aria-hidden="true" />
            </div>
            {(!collapsed || isMobile) && (
              <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                Cadence
              </span>
            )}
          </Link>
          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            >
              <X className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4.5 h-4.5" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="w-4.5 h-4.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <nav
          aria-label="Workspace views"
          className="flex flex-col gap-gutter-xs"
        >
          {(!collapsed || isMobile) && (
            <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Focus
            </span>
          )}
          <Link
            href="/"
            onClick={() => isMobile && setMobileMenuOpen(false)}
            aria-current={isActive("/") ? "page" : undefined}
            title="Boards Home"
            className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
              isActive("/")
                ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <Home className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              {(!collapsed || isMobile) && (
                <span className="font-label text-label-lg whitespace-nowrap">
                  Boards Home
                </span>
              )}
            </span>
          </Link>

          <Link
            href="/today"
            onClick={() => isMobile && setMobileMenuOpen(false)}
            aria-current={isActive("/today") ? "page" : undefined}
            title="Today"
            className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
              isActive("/today")
                ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <CalendarCheck
                className="w-4.5 h-4.5 shrink-0"
                aria-hidden="true"
              />
              {(!collapsed || isMobile) && (
                <span className="font-label text-label-lg whitespace-nowrap">
                  Today
                </span>
              )}
            </span>
            {(!collapsed || isMobile) && (
              <span className="font-mono text-mono-sm text-light-tertiary dark:text-dark-tertiary tabular-nums">
                {counts.today}
              </span>
            )}
          </Link>

          <Link
            href="/upcoming"
            onClick={() => isMobile && setMobileMenuOpen(false)}
            aria-current={isActive("/upcoming") ? "page" : undefined}
            title="Upcoming"
            className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
              isActive("/upcoming")
                ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <CalendarDays
                className="w-4.5 h-4.5 shrink-0"
                aria-hidden="true"
              />
              {(!collapsed || isMobile) && (
                <span className="font-label text-label-lg whitespace-nowrap">
                  Upcoming
                </span>
              )}
            </span>
            {(!collapsed || isMobile) && (
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {counts.upcoming}
              </span>
            )}
          </Link>

          <Link
            href="/archive"
            onClick={() => isMobile && setMobileMenuOpen(false)}
            aria-current={isActive("/archive") ? "page" : undefined}
            title="Archive"
            className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
              isActive("/archive")
                ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <Archive className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              {(!collapsed || isMobile) && (
                <span className="font-label text-label-lg whitespace-nowrap">
                  Archive
                </span>
              )}
            </span>
            {(!collapsed || isMobile) && (
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {counts.archive}
              </span>
            )}
          </Link>
        </nav>

        <nav
          aria-label="Personal boards"
          className="flex flex-col gap-gutter-xs"
        >
          <div className="flex items-center justify-between px-gutter-sm">
            {(!collapsed || isMobile) && (
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Boards
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                if (isMobile) setMobileMenuOpen(false);
                openNewBoardModal();
              }}
              aria-label="Create board"
              title="Create board"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          {state.boards.map((board) => {
            const href = `/boards/${board.id}`;
            const active = pathname === href;
            return (
              <Link
                key={board.id}
                href={href}
                onClick={() => isMobile && setMobileMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                title={board.title}
                className={`flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded transition-colors duration-state-change ${
                  active
                    ? "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                <span className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${boardDotClass(board.color)}`}
                    aria-hidden="true"
                  />
                  {(!collapsed || isMobile) && (
                    <span className="font-label text-label-lg truncate">
                      {board.title}
                    </span>
                  )}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-lg border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between px-gutter-xs gap-gutter-sm">
        <Link
          href="/settings"
          onClick={() => isMobile && setMobileMenuOpen(false)}
          aria-current={isActive("/settings") ? "page" : undefined}
          title="Settings"
          className={`inline-flex items-center gap-gutter-xs font-label text-label-lg transition-colors duration-state-change ${
            isActive("/settings")
              ? "text-light-primary dark:text-dark-primary"
              : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
          {(!collapsed || isMobile) && <span>Settings</span>}
        </Link>
        {(!collapsed || isMobile) && (
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
            {syncStatus}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen grid grid-cols-1 ${
        collapsed ? "lg:grid-cols-[72px_1fr]" : "lg:grid-cols-[240px_1fr]"
      } bg-light-surface dark:bg-dark-surface transition-[grid-template-columns] duration-150`}
    >
      <aside
        id="left-rail"
        className="hidden lg:flex flex-col justify-between min-h-screen sticky top-0 max-h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant/40 dark:border-dark-outline-variant/40 p-gutter-lg overflow-y-auto"
      >
        {navContent(false)}
      </aside>

      <div className="min-w-0 flex flex-col">
        <header className="lg:hidden flex items-center justify-between px-gutter-lg py-gutter-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40 sticky top-0 z-30">
          <Link href="/" className="flex items-center gap-gutter-sm">
            <div className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
              <Kanban className="w-4.5 h-4.5" aria-hidden="true" />
            </div>
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Cadence
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-light-on-surface/35 dark:bg-black/60"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative w-72 max-w-[85vw] bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant/40 dark:border-dark-outline-variant/40 p-gutter-lg z-10 overflow-y-auto">
              {navContent(true)}
            </aside>
          </div>
        )}

        <main className="min-w-0 flex-1 flex flex-col gap-section p-page-margin">
          {children}
        </main>
      </div>
    </div>
  );
}
