"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { CaseStudy } from "@/components/sections/CaseStudy";
import type { CaseSection } from "@/content/site";

export function ProjectCard({ sections, children }: { sections?: readonly CaseSection[]; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  // 카드의 아무 곳이나 눌러도 열리고 닫힌다. 링크, 버튼, 펼쳐진 상세 내용은 제외.
  function onCardClick(event: MouseEvent<HTMLElement>) {
    if (!sections) return;
    const target = event.target as HTMLElement;
    if (target.closest("a, button, .case-panel")) return;
    if (window.getSelection()?.toString()) return;
    setOpen((value) => !value);
  }

  return (
    <article className={`project-card${sections ? " is-clickable" : ""}`} onClick={onCardClick}>
      {children}
      {sections ? <CaseStudy sections={sections} open={open} onOpenChange={setOpen} /> : null}
    </article>
  );
}
