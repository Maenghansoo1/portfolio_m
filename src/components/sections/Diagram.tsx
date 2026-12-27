"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Diagram, DiagramEdge, DiagramMarker, DiagramNode, DiagramPoint } from "@/content/diagrams";

// 선 끝 표시: tip은 상자에 닿는 점, next는 선이 뻗어 나가는 방향의 다음 점
function markerShape(type: DiagramMarker, [x, y]: DiagramPoint, [nx, ny]: DiagramPoint) {
  const length = Math.hypot(nx - x, ny - y) || 1;
  const dx = (nx - x) / length;
  const dy = (ny - y) / length;
  const at = (along: number, across: number) => `${x + dx * along - dy * across} ${y + dy * along + dx * across}`;
  const circle = (along: number) => <circle cx={x + dx * along} cy={y + dy * along} r={3.2} />;

  if (type === "arrow") return <path d={`M${at(6.5, 4)}L${at(0, 0)}L${at(6.5, -4)}`} />;
  if (type === "one") return <path d={`M${at(5, 4.5)}L${at(5, -4.5)}M${at(8, 4.5)}L${at(8, -4.5)}`} />;
  if (type === "zeroOne") {
    return (
      <>
        <path d={`M${at(4.5, 4.5)}L${at(4.5, -4.5)}`} />
        {circle(10.5)}
      </>
    );
  }
  return (
    <>
      <path d={`M${at(0, 4.8)}L${at(8, 0)}L${at(0, -4.8)}M${at(0, 0)}L${at(8, 0)}`} />
      {circle(11.5)}
    </>
  );
}

function Edge({ edge, state }: { edge: DiagramEdge; state: string }) {
  const { points } = edge;
  return (
    <g className={`dg-edge${state}`}>
      <polyline points={points.map((point) => point.join(",")).join(" ")} className={edge.dashed ? "is-dashed" : undefined} />
      {edge.start ? markerShape(edge.start, points[0], points[1]) : null}
      {edge.end ? markerShape(edge.end, points[points.length - 1], points[points.length - 2]) : null}
    </g>
  );
}

function NodeText({ node }: { node: DiagramNode }) {
  const { x, y, w, h } = node;

  if (node.fields) {
    // 키가 "FK,UK"처럼 길면 컬럼 이름 열을 더 뒤로 보낸다
    const nameX = x + (node.fields.some(([key]) => key.includes(",")) ? 46.5 : 29.5);
    return (
      <>
        <text x={x + 9} y={y + 16.5} className="dg-title">{node.title}</text>
        <line x1={x} y1={y + 24} x2={x + w} y2={y + 24} />
        {node.fields.map(([key, name], index) => (
          <g key={name}>
            <text x={x + 9} y={y + 40 + index * 17} className="dg-key">{key}</text>
            <text x={nameX} y={y + 40 + index * 17} className="dg-field">{name}</text>
          </g>
        ))}
        {node.more ? <text x={x + 9} y={y + 40 + node.fields.length * 17} className="dg-sub">{node.more}</text> : null}
      </>
    );
  }

  const hasLines = node.lines && node.lines.length > 0;
  return (
    <>
      <text x={x + 9.5} y={hasLines ? y + 18 : y + h / 2 + 4} className="dg-title">{node.title}</text>
      {node.lines?.map((line, index) => (
        <text key={line} x={x + 9.5} y={y + 33 + index * 15} className="dg-sub">{line}</text>
      ))}
    </>
  );
}

function Canvas({ diagram, selected, onSelect }: { diagram: Diagram; selected: string | null; onSelect: (id: string | null) => void }) {
  const [left, top, width, height] = diagram.viewBox;
  const linked = new Set<string>();
  if (selected) {
    linked.add(selected);
    for (const edge of diagram.edges) {
      if (edge.from === selected) linked.add(edge.to);
      if (edge.to === selected) linked.add(edge.from);
    }
  }
  const isActive = (edge: DiagramEdge) => edge.from === selected || edge.to === selected;
  const edgeState = (edge: DiagramEdge) => (selected ? (isActive(edge) ? " is-active" : " is-dim") : "");
  // 강조한 선이 다른 선에 덮이지 않도록 마지막에 그린다
  const edges = selected ? [...diagram.edges].sort((a, b) => Number(isActive(a)) - Number(isActive(b))) : diagram.edges;

  const toggle = (id: string) => onSelect(id === selected ? null : id);
  const onKeyDown = (event: KeyboardEvent<SVGGElement>, id: string) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggle(id);
  };

  return (
    <svg className="dg-svg" viewBox={diagram.viewBox.join(" ")} role="group" aria-label={diagram.alt}>
      <rect x={left} y={top} width={width} height={height} className="dg-backdrop" onClick={() => onSelect(null)} />
      {diagram.groups?.map((group) => (
        <g key={group.title} className="dg-group">
          <rect x={group.x} y={group.y} width={group.w} height={group.h} className={group.dashDot ? "is-dash-dot" : undefined} />
          <text x={group.x + 9} y={group.y + 16}>{group.title}</text>
        </g>
      ))}
      {edges.map((edge) => <Edge key={`${edge.from}-${edge.to}`} edge={edge} state={edgeState(edge)} />)}
      {diagram.edges.map((edge) =>
        edge.label ? (
          <g key={edge.label.text} className={`dg-label${edgeState(edge)}`}>
            <text x={edge.label.x} y={edge.label.y}>{edge.label.text}</text>
          </g>
        ) : null,
      )}
      {diagram.nodes.map((node) => (
        <g
          key={node.id}
          className={`dg-node${node.bold ? " is-bold" : ""}${node.dashed ? " is-dashed" : ""}${selected ? (linked.has(node.id) ? "" : " is-dim") : ""}${node.id === selected ? " is-selected" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={node.id === selected}
          aria-label={`${node.title} 연결 관계 보기`}
          data-cursor="interactive"
          onClick={() => toggle(node.id)}
          onKeyDown={(event) => onKeyDown(event, node.id)}
        >
          <rect x={node.x} y={node.y} width={node.w} height={node.h} />
          <NodeText node={node} />
        </g>
      ))}
      {diagram.footnote ? <text x={diagram.footnote.x} y={diagram.footnote.y} className="dg-footnote">{diagram.footnote.text}</text> : null}
    </svg>
  );
}

export function DiagramView({ diagram }: { diagram: Diagram }) {
  const [selected, setSelected] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <figure className="cv dg">
      <div className="dg-panel">
        <Canvas diagram={diagram} selected={selected} onSelect={setSelected} />
      </div>
      <figcaption className="dg-caption">
        <span>
          {diagram.caption}{" "}
          <button type="button" onClick={() => dialogRef.current?.showModal()}>크게 보기</button>
        </span>
        <span>상자를 누르면 연결 관계가 표시됩니다.</span>
      </figcaption>
      <dialog
        ref={dialogRef}
        className="dg-dialog"
        aria-label={`${diagram.alt} (크게 보기)`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="dg-dialog-body">
          <button type="button" className="dg-close" onClick={() => dialogRef.current?.close()}>닫기</button>
          <div className="dg-panel">
            <Canvas diagram={diagram} selected={selected} onSelect={setSelected} />
          </div>
        </div>
      </dialog>
    </figure>
  );
}
