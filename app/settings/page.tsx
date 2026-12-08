"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { useWorkspace } from "@/lib/store";

function SettingSwitch({
  checked,
  label,
  description,
  onToggle,
}: {
  checked: boolean;
  label: string;
  description: string;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-gutter-md">
      <div className="flex flex-col">
        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          {label}
        </span>
        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {description}
        </span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-state-change ${
          checked
            ? "bg-light-primary dark:bg-dark-primary"
            : "bg-light-surface-container-highest dark:bg-dark-surface-container-highest"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full shadow transition duration-state-change mt-0.5 ml-0.5 ${
            checked
              ? "translate-x-5 bg-light-on-primary dark:bg-dark-on-primary"
              : "translate-x-0 bg-light-surface-container-lowest dark:bg-dark-on-surface-variant"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const {
    state,
    updateProfile,
    updatePreferences,
    clearArchivedTasks,
    resetWorkspace,
  } = useWorkspace();

  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmClearArchive, setConfirmClearArchive] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const archivedCount = state.tasks.filter((t) => t.archived).length;
  const displayName = state.profile.displayName;
  const studioName = state.profile.studioName;
  const initialLetter = (displayName.trim()[0] || "M").toUpperCase();

  const handleSavePreferences = () => {
    updateProfile({
      displayName: displayName.trim() || "Toni Siuro",
      studioName: studioName.trim() || "Personal Studio",
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <AppShell>
      <div className="max-w-3xl flex flex-col gap-section">
        <header className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface">
              Settings
            </h1>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Manage your solo studio profile, board defaults, and local
              storage.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSavePreferences}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
          >
            <span>
              {savedNotice ? "Preferences saved" : "Save preferences"}
            </span>
          </button>
        </header>

        <section
          aria-labelledby="profile-heading"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-lg">
              <div
                className="w-12 h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-headline text-headline-md shrink-0"
                aria-hidden="true"
              >
                {initialLetter}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="profile-heading"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  {displayName || "Toni Siuro"}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {studioName || "Personal Studio"} · Local-first workspace
                </p>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md">
              <Link
                href="/signin"
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                Switch account
              </Link>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-on-secondary-container bg-light-secondary-container dark:bg-dark-secondary-container px-2.5 py-1 rounded">
                {state.profile.plan}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Display name
              </span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => updateProfile({ displayName: e.target.value })}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Studio name
              </span>
              <input
                type="text"
                value={studioName}
                onChange={(e) => updateProfile({ studioName: e.target.value })}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </div>
        </section>

        <section
          aria-labelledby="workflow-heading"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation flex flex-col gap-gutter-lg"
        >
          <h2
            id="workflow-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Board defaults
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Default board on launch
              </span>
              <select
                value={state.preferences.defaultBoardId}
                onChange={(e) =>
                  updatePreferences({ defaultBoardId: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                {state.boards.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Default column for new cards
              </span>
              <select
                value={state.preferences.defaultColumn}
                onChange={(e) =>
                  updatePreferences({ defaultColumn: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value="Backlog">Backlog</option>
                <option value="This Week">This Week</option>
                <option value="In Progress">In Progress</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <SettingSwitch
              checked={state.preferences.showChecklistProgress}
              label="Show checklist progress on cards"
              description="Display completed step counts like 3/5 on board cards."
              onToggle={() =>
                updatePreferences({
                  showChecklistProgress:
                    !state.preferences.showChecklistProgress,
                })
              }
            />
            <SettingSwitch
              checked={state.preferences.autoArchiveDone}
              label="Auto-archive done cards"
              description="Move completed cards to Archive after 14 days."
              onToggle={() =>
                updatePreferences({
                  autoArchiveDone: !state.preferences.autoArchiveDone,
                })
              }
            />
            <SettingSwitch
              checked={state.preferences.enableKeyboardShortcuts}
              label="Enable keyboard shortcuts"
              description="Use ⌘K to filter cards and C to open the task modal."
              onToggle={() =>
                updatePreferences({
                  enableKeyboardShortcuts:
                    !state.preferences.enableKeyboardShortcuts,
                })
              }
            />
            <SettingSwitch
              checked={state.preferences.theme === "dark"}
              label="Dark studio theme"
              description="Switch between warm botanical light canvas and deep forest dark mode."
              onToggle={() =>
                updatePreferences({
                  theme: state.preferences.theme === "dark" ? "light" : "dark",
                })
              }
            />
          </div>
        </section>

        <section
          aria-labelledby="reminders-heading"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section card-elevation flex flex-col gap-gutter-lg"
        >
          <h2
            id="reminders-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Focus &amp; reminders
          </h2>
          <div className="flex flex-col gap-gutter-md">
            <SettingSwitch
              checked={state.preferences.morningDigest}
              label="Morning Today digest"
              description="Summarize cards due today at 08:30 AM local time."
              onToggle={() =>
                updatePreferences({
                  morningDigest: !state.preferences.morningDigest,
                })
              }
            />
            <SettingSwitch
              checked={state.preferences.highlightDueSoon}
              label="Highlight due-soon dates"
              description="Accent dates within 48 hours on board cards."
              onToggle={() =>
                updatePreferences({
                  highlightDueSoon: !state.preferences.highlightDueSoon,
                })
              }
            />
          </div>
        </section>

        <section
          aria-labelledby="danger-heading"
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md p-section border border-light-error/30 dark:border-dark-error/30 flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="danger-heading"
              className="font-headline text-headline-md text-light-error dark:text-dark-error"
            >
              Local data
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Clear archived items or reset your local browser storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            {!confirmClearArchive ? (
              <button
                type="button"
                disabled={archivedCount === 0}
                onClick={() => setConfirmClearArchive(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container disabled:opacity-50"
              >
                <span>Clear {archivedCount} archived cards</span>
              </button>
            ) : (
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    clearArchivedTasks();
                    setConfirmClearArchive(false);
                  }}
                  className="px-4 py-2 rounded bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-lg"
                >
                  Confirm clear ({archivedCount})
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearArchive(false)}
                  className="px-3 py-2 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg"
                >
                  Cancel
                </button>
              </div>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-lg transition-colors duration-state-change hover:opacity-90"
              >
                <span>Reset local workspace</span>
              </button>
            ) : (
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    resetWorkspace();
                    setConfirmReset(false);
                  }}
                  className="px-4 py-2 rounded bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-lg"
                >
                  Confirm full reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
