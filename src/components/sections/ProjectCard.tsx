"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

export function ProjectCard({ href, children }: { href?: string; children: ReactNode }) {
  const router = useRouter();

  // 카드의 아무 곳이나 눌러도 상세 페이지로 넘어간다. 링크와 버튼은 제외.
  function onCardClick(event: MouseEvent<HTMLElement>) {
    if (!href) return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    router.push(href);
  }

  return (
    <article className={`project-card${href ? " is-clickable" : ""}`} onClick={onCardClick}>
      {children}
      {href ? (
        <div className="case-study">
          <Link href={href} className="case-trigger" data-cursor="interactive">
            <span>자세히 보기</span>
            <span className="case-trigger-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      ) : null}
    </article>
  );
}
