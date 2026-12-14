"use client";

import { motion, useReducedMotion } from "motion/react";

type HienlntSignatureProps = {
  compact?: boolean;
  progress?: number;
};

// "맹한수" 필기 서명. 획은 쓰는 순서대로 나열한다.
const strokes = [
  // 맹: ㅁ
  "M30 32 C29 50 30 66 32 80",
  "M31 31 C50 27 70 26 87 29 C90 46 89 62 86 78 C68 80 49 81 33 80",
  // 맹: ㅐ
  "M112 18 C113 44 114 70 112 98",
  "M113 56 C119 55 124 55 130 56",
  "M135 14 C136 44 136 74 134 102",
  // 맹: ㅇ
  "M80 98 C58 97 44 105 46 115 C48 126 70 131 90 128 C108 125 116 115 110 106 C104 99 91 97 80 98",
  // 한: ㅎ
  "M198 42 C219 39 241 38 263 40",
  "M231 53 C215 53 207 61 210 70 C213 79 231 81 245 76 C257 71 257 59 247 55 C242 53 237 53 231 53",
  // 한: ㅏ
  "M287 14 C288 40 288 66 287 94",
  "M288 50 C295 50 302 50 310 52",
  // 한: ㄴ
  "M215 96 C214 108 215 118 219 126 C252 127 292 126 333 121",
  // 수: ㅅ
  "M441 16 C432 38 412 60 381 77",
  "M434 37 C449 52 467 64 494 74",
  // 수: ㅡ, ㅜ
  "M366 96 C410 93 472 92 536 95",
  "M451 97 C452 112 452 124 449 138",
] as const;

// 로딩 진행률(0~100)에 맞춰 획을 차례로 그린다. 마지막 획이 100에서 끝난다.
const STROKE_WINDOW = 22;
const STROKE_STEP = (100 - STROKE_WINDOW) / (strokes.length - 1);

function revealFor(progress: number, index: number) {
  const start = index * STROKE_STEP;
  const end = start + STROKE_WINDOW;
  return Math.max(0, Math.min(1, (progress - start) / (end - start)));
}

export function HienlntSignature({ compact = false, progress }: HienlntSignatureProps) {
  const reduceMotion = useReducedMotion();
  const isLoader = typeof progress === "number";
  const shouldAnimate = !compact && !reduceMotion && !isLoader;
  const strokeWidth = compact ? 4.2 : isLoader ? 6 : 5.2;

  return (
    <svg
      className={`hienlnt-signature${compact ? " is-compact" : ""}${isLoader ? " is-loader" : ""}`}
      viewBox="0 0 580 150"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {strokes.map((stroke, index) => {
        const reveal = isLoader ? revealFor(progress, index) : 1;
        return isLoader || compact || reduceMotion ? (
          <path
            key={stroke}
            d={stroke}
            className="signature-stroke"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - reveal}
          />
        ) : (
          <motion.path
            key={stroke}
            d={stroke}
            className="signature-stroke"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.09, ease: [0.42, 0, 0.2, 1] }}
          />
        );
      })}
      <motion.circle
        className="signature-dot"
        cx="229"
        cy="22"
        r="5"
        initial={shouldAnimate ? { scale: 0, opacity: 0 } : false}
        whileInView={{ scale: isLoader ? (progress >= 96 ? 1 : 0) : 1, opacity: isLoader ? (progress >= 96 ? 1 : 0) : 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.2, delay: shouldAnimate ? (strokes.length * 0.09 + 0.1) : 0 }}
      />
    </svg>
  );
}
