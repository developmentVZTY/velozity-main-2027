"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { beacon, track } from "@/lib/events";
import { closeOnBackdrop } from "@/components/layout/dialog";
import { BriefForm } from "./BriefForm";

/** On guides, "Start a project" links open the brief in place; without scripting they lead to the Studio form. */
export function BriefDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-open-brief]") || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      e.stopPropagation();
      setSource(location.pathname === "/studio/guides/" ? "Guides page" : `Guide: ${document.querySelector("h1")?.textContent?.trim()}`);
      dialog.current?.showModal();
      beacon({ t: "st_open", p: location.pathname });
      track("brief_open", { event_category: "studio_brief", page: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="brief-title" onClick={closeOnBackdrop} className="m-auto w-[min(560px,calc(100%-32px))] overflow-hidden rounded-[24px] bg-white text-ink backdrop:bg-black/55">
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-ice text-ink hover:bg-brand hover:text-white"><X size={18} /></button>
      <div className="px-6 pt-7 md:px-9">
        <p className="pill">Start a project</p>
        <h2 id="brief-title" className="mt-4 text-[24px] leading-[1.2] font-semibold md:text-[28px]">Got a brand that needs to <span className="text-brand">move?</span></h2>
      </div>
      <div className="[&>form]:rounded-none [&>form]:border-0 [&>form]:shadow-none">{source && <BriefForm source={source} autoFocus />}</div>
    </dialog>
  );
}
