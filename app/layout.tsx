import type { Metadata } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import { WorkspaceProvider } from "@/lib/store";
import { GlobalOverlays } from "@/components/GlobalOverlays";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cadence - Personal Studio Boards",
  description:
    "Calm, local-first personal studio Kanban boards, timeline, and task planner.",
  openGraph: {
    title: "Cadence - Personal Studio Boards",
    description:
      "Calm, local-first personal studio Kanban boards, timeline, and task planner.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cadence - Personal Studio Boards",
    description:
      "Calm, local-first personal studio Kanban boards, timeline, and task planner.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased"
        suppressHydrationWarning
      >
        <WorkspaceProvider>
          {children}
          <GlobalOverlays />
        </WorkspaceProvider>
      </body>
    </html>
  );
}
