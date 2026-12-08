"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Kanban } from "lucide-react";
import { useWorkspace } from "@/lib/store";

export default function RegisterPage() {
  const router = useRouter();
  const { updateProfile } = useWorkspace();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName: fullName.trim() || "Toni Siuro",
      email: email.trim() || "cadence@cadence.cad",
      isSignedIn: true,
    });
    router.push("/");
  };

  const handleProviderContinue = () => {
    updateProfile({ isSignedIn: true });
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-light-surface dark:bg-dark-surface flex flex-col items-center justify-center gap-section p-page-margin">
      <Link href="/" className="flex items-center gap-gutter-sm">
        <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
          <Kanban className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Cadence
        </span>
      </Link>

      <section
        aria-labelledby="register-heading"
        className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg p-section shadow-[0_12px_32px_rgba(24,29,25,0.08)] border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-lg"
      >
        <header className="flex flex-col gap-gutter-xs">
          <h1
            id="register-heading"
            className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Create your studio
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Organize personal projects with calm, local-first boards.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Full name
            </span>
            <input
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Toni Siuro"
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Email
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="cadence@cadence.cad"
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="register-password"
              className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full pl-3 pr-10 py-2 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 inline-flex items-center justify-center w-7 h-7 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface"
              >
                {showPassword ? (
                  <EyeOff className="w-4.5 h-4.5" aria-hidden="true" />
                ) : (
                  <Eye className="w-4.5 h-4.5" aria-hidden="true" />
                )}
              </button>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Use 8 or more characters with a mix of letters and numbers.
            </span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary mt-gutter-xs"
          >
            Create account
          </button>
        </form>

        <div className="flex items-center gap-gutter-md">
          <div className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60" />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            or sign up with
          </span>
          <div className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60" />
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <button
            type="button"
            onClick={handleProviderContinue}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
          >
            Google
          </button>
          <button
            type="button"
            onClick={handleProviderContinue}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
          >
            GitHub
          </button>
        </div>

        <footer className="pt-gutter-sm border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-center">
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Already have an account?
          </span>
          <Link
            href="/signin"
            className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline ml-1"
          >
            Sign in
          </Link>
        </footer>
      </section>
    </main>
  );
}
