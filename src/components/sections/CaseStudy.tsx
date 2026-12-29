"use client";

import { Fragment, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { DiagramView } from "@/components/sections/Diagram";
import type { CaseFigure, CaseSection, CaseTab, CaseVisual } from "@/content/site";

export function CaseStudy({ tabs, back, head }: { tabs: readonly CaseTab[]; back: ReactNode; head: ReactNode }) {
  const [current, setCurrent] = useState(tabs[0].id);
  const pinned = useRef(false);

  // 스크롤 위치에 맞춰 왼쪽 목차의 현재 항목을 표시한다.
  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>("[data-case-anchor]")];
    let frame = 0;
    function update() {
      frame = 0;
      if (pinned.current) return;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const line = window.innerHeight * 0.3;
      const passed = targets.filter((target) => target.getBoundingClientRect().top <= line);
      const target = atEnd && window.scrollY > 0 ? targets[targets.length - 1] : (passed[passed.length - 1] ?? targets[0]);
      setCurrent(target.id);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    // 목차를 눌러 이동한 동안에는 누른 항목을 유지하고, 직접 스크롤하면 다시 위치를 따른다.
    function release() {
      pinned.current = false;
    }
    const releaseEvents = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    releaseEvents.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      releaseEvents.forEach((name) => window.removeEventListener(name, release));
    };
  }, []);

  function go(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    pinned.current = true;
    setCurrent(id);
    if (id === tabs[0].id) window.scrollTo({ top: 0 });
    else document.getElementById(id)?.scrollIntoView();
    // 뒤로 가기를 한 번만 눌러도 프로젝트 목록으로 돌아가도록 기록을 쌓지 않는다.
    window.history.replaceState(null, "", `#${id}`);
  }

  const link = (id: string, title: string, isActive: boolean) => (
    <a href={`#${id}`} className={isActive ? "is-active" : undefined} aria-current={id === current ? "location" : undefined} onClick={(event) => go(event, id)}>
      {title}
    </a>
  );

  return (
    <div className="case-study case-layout">
      <div className="case-side">
        {back}
        <nav className="case-tabs" aria-label="프로젝트 목차">
          {tabs.map((tab) => (
            <Fragment key={tab.id}>
              {link(tab.id, tab.title, current === tab.id || current.startsWith(`${tab.id}-`))}
              {tab.split ? (
                <div className="case-subtabs">
                  {tab.sections.map((section, index) => {
                    const id = `${tab.id}-${index + 1}`;
                    return <Fragment key={id}>{link(id, section.title, current === id)}</Fragment>;
                  })}
                </div>
              ) : null}
            </Fragment>
          ))}
        </nav>
      </div>
      <div className="case-main">
        {head}
        <div className="case-body">
          {tabs.map((tab, tabIndex) => (
            <section key={tab.id} id={tab.id} data-case-anchor className="case-part">
              <h2 className={tabIndex === 0 ? "sr-only" : "case-part-title"}>{tab.title}</h2>
              {tab.sections.map((section, index) => (
                <section
                  key={section.title}
                  className="case-section"
                  {...(tab.split ? { id: `${tab.id}-${index + 1}`, "data-case-anchor": true } : {})}
                >
                  {tab.sections.length > 1 ? <h3 className="case-section-title">{section.title}</h3> : null}
                  <CaseSectionView section={section} />
                </section>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function CaseSectionView({ section }: { section: CaseSection }) {
  return (
    <>
      {section.lead ? <CaseVisualView visual={section.lead} /> : null}
      {section.intro ? <p className="case-intro">{section.intro}</p> : null}
      {section.figure ? <CaseFigureView figure={section.figure} /> : null}
      {section.visuals?.map((visual, index) => <CaseVisualView key={`${visual.kind}-${index}`} visual={visual} />)}
      {section.items ? <VisualLabel text={section.itemsLabel} /> : null}
      {section.items ? (
        <ul className="case-items">
          {section.items.map((item, itemIndex) => (
            <li key={`${item.head ?? ""}-${itemIndex}`}>
              {item.head ? <strong>{item.head}</strong> : null}
              {item.body ? <span>{item.body}</span> : null}
              {item.points ? (
                <ul className="case-points">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              ) : null}
              {item.figure ? <CaseFigureView figure={item.figure} /> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {section.note ? <p className="case-note">{section.note}</p> : null}
    </>
  );
}

function CaseFigureView({ figure }: { figure: CaseFigure }) {
  return (
    <figure className="case-figure">
      <a href={figure.src} target="_blank" rel="noreferrer noopener" aria-label={`${figure.alt} (원본 크기로 보기)`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.src} alt={figure.alt} loading="lazy" width={figure.width} height={figure.height} />
      </a>
      {figure.caption ? (
        <figcaption>{figure.caption} <span>/ 클릭하면 크게 볼 수 있습니다</span></figcaption>
      ) : null}
    </figure>
  );
}

function VisualLabel({ text }: { text?: string }) {
  return text ? <p className="cv-label">{text}</p> : null;
}

function CaseVisualView({ visual }: { visual: CaseVisual }) {
  switch (visual.kind) {
    case "screens":
      return (
        <figure className="cv cv-screens">
          <ol>
            {visual.items.map((item, index) => (
              <li key={item.src}>
                <div className="cv-phone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} loading="lazy" width={269} height={586} />
                </div>
                <span><b>{String(index + 1).padStart(2, "0")}</b> {item.label}</span>
              </li>
            ))}
          </ol>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
    case "flow":
      return (
        <div className="cv cv-flow-wrap">
          <VisualLabel text={visual.label} />
          <ol className="cv-flow">
            {visual.steps.map((step, index) => (
              <li key={step.title}>
                <strong><span>{index + 1}</span>{step.title}</strong>
                <small>{step.body}</small>
              </li>
            ))}
          </ol>
        </div>
      );
    case "table":
      return (
        <div className="cv">
          <VisualLabel text={visual.label} />
          <div className="cv-table-scroll">
            <table className="cv-table">
              <thead>
                <tr>{visual.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
              </thead>
              <tbody>
                {visual.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={index} scope="row">{cell}</th>
                      ) : (
                        <td key={index} className={index === visual.codeColumn ? "is-code" : undefined}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "diagram":
      return <DiagramView diagram={visual.diagram} />;
    case "list":
      return (
        <div className="cv">
          <VisualLabel text={visual.label} />
          <ul className="cv-list">
            {visual.items.map((item) => (
              <li key={item.head}><strong>{item.head}</strong><span>{item.body}</span></li>
            ))}
          </ul>
        </div>
      );
    case "versions":
      return (
        <figure className="cv cv-versions">
          <VisualLabel text={visual.label} />
          <div className="cv-versions-scroll">
            <ol style={{ "--cv-count": visual.items.length } as React.CSSProperties}>
              {visual.range ? (
                <li className="cv-range" style={{ gridColumn: `${visual.range.from} / ${visual.range.to + 1}` }}>{visual.range.text}</li>
              ) : null}
              {visual.items.map((item, index) => (
                <li key={item.code} style={{ gridColumn: index + 1, gridRow: 2 }}><b>{item.code}</b><span>{item.title}</span></li>
              ))}
            </ol>
          </div>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
    case "bars":
      return (
        <figure className="cv cv-bars">
          <div className="cv-bar-groups">
            {visual.groups.map((group) => (
              <section key={group.title} className="cv-bar-group">
                <h4>{group.title}</h4>
                {group.unit ? <p className="cv-unit">{group.unit}</p> : null}
                <ul>
                  {group.rows.map((row, index) => (
                    <li key={`${row.label}-${index}`}>
                      <span className="cv-bar-label">{row.label}{row.sub ? <small>{row.sub}</small> : null}</span>
                      <span className="cv-bar-track"><span className={`cv-bar is-${row.tone ?? "dark"}`} style={{ width: `${row.pct}%` }} /></span>
                      <b>{row.display}</b>
                    </li>
                  ))}
                </ul>
                {group.note ? <p className="cv-unit">{group.note}</p> : null}
              </section>
            ))}
          </div>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
  }
}
