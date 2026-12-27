"use client";

import { useId, useState } from "react";
import type { CaseFigure, CaseSection, CaseVisual } from "@/content/site";

export function CaseStudy({
  sections,
  open,
  onOpenChange,
}: {
  sections: readonly CaseSection[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const section = sections[active];

  return (
    <div className={`case-study${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="case-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        data-cursor="interactive"
      >
        <span>{open ? "접기" : "자세히 보기"}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1.5 1.5 4.5 4 4.5-4" /></svg>
      </button>
      <div id={panelId} className="case-panel" role="region" aria-hidden={!open}>
        <div className="case-panel-inner">
          <div className="case-tabs" role="tablist" aria-label="프로젝트 상세 항목">
            {sections.map((item, index) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={index === active}
                tabIndex={open ? 0 : -1}
                className={index === active ? "is-active" : undefined}
                onClick={() => setActive(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="case-body" role="tabpanel" key={section.title}>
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
          </div>
        </div>
      </div>
    </div>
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
      return (
        <figure className="cv cv-diagram">
          <VisualLabel text={visual.label} />
          <div className="cv-diagram-grid" style={{ "--cv-cols": visual.columns.map((column) => (column.wide ? "1.6fr" : "1fr")).join(" ") } as React.CSSProperties}>
            {visual.columns.map((column) => (
              <section key={column.title} className="cv-col">
                <h5>{column.title}</h5>
                <div className={`cv-boxes${column.wide ? " is-wide" : ""}`}>
                  {column.boxes.map((box) => (
                    <div key={box.title} className={`cv-box${box.tone === "dashed" ? " is-dashed" : ""}`}>
                      {box.tag ? <em>{box.tag}</em> : null}
                      <strong>{box.title}</strong>
                      {box.lines?.map((line) => <span key={line}>{line}</span>)}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {visual.edges ? (
            <ul className="cv-edges">
              {visual.edges.map((edge) => {
                const [path, ...rest] = edge.split(" · ");
                return <li key={edge}><b>{path}</b>{rest.join(" · ")}</li>;
              })}
            </ul>
          ) : null}
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
    case "erd":
      return (
        <figure className="cv cv-erd">
          <VisualLabel text={visual.label} />
          <div className="cv-erd-grid">
            {visual.groups.map((group) => (
              <section key={group.title} className="cv-erd-col">
                <h5>{group.title}</h5>
                {group.tables.map((table) => (
                  <div key={table.name} className="cv-erd-table">
                    <strong>{table.name}</strong>
                    <ul>
                      {table.fields.map(([name, key]) => (
                        <li key={name}><span>{name}</span>{key ? <em>{key}</em> : null}</li>
                      ))}
                    </ul>
                    {table.unique ? <small>{table.unique}</small> : null}
                  </div>
                ))}
              </section>
            ))}
          </div>
          {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
        </figure>
      );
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
                <h5>{group.title}</h5>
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
