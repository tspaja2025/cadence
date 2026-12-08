"use client";

import { NewTaskModal } from "@/components/NewTaskModal";
import { NewBoardModal } from "@/components/NewBoardModal";
import { CardDrawer } from "@/components/CardDrawer";
import { CommandSearchModal } from "@/components/CommandSearchModal";

export function GlobalOverlays() {
  return (
    <>
      <NewTaskModal />
      <NewBoardModal />
      <CardDrawer />
      <CommandSearchModal />
    </>
  );
}
