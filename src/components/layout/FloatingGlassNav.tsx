"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navigation, sourceRepository } from "@/content/site";

const watchedSections = ["home", "about", "skills", "projects", "certifications", "contact"];

export function FloatingGlassNav() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      let secondFrame = 0;
      const firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
        });
      });
      return () => {
        cancelAnimationFrame(firstFrame);
        cancelAnimationFrame(secondFrame);
      };
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -55%", threshold: [0.05, 0.2, 0.5] },
    );

    watchedSections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function closeOnOutside(event: PointerEvent) {
      if (menuOpen && !navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const isActive = (item: (typeof navigation)[number]) => item.matchSectionIds.includes(active);

  return (
    <nav ref={navRef} className="glass-nav" aria-label="주요 메뉴">
      <a className="nav-brand" href="#home" aria-label="맹한수, home">M.</a>
      <div className="nav-desktop">
        {navigation.map((item) =>
          item.parentMenu ? (
            <div className="more-wrap" key={item.label}>
              <button
                ref={menuButtonRef}
                className={`nav-item ${isActive(item) ? "is-active" : ""}`}
                type="button"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {isActive(item) && <motion.span className="active-pill" layoutId="nav-active" />}
                <span>{item.label}</span>
                <svg className="chevron" viewBox="0 0 12 8" aria-hidden="true">
                  <path d="m1.5 1.5 4.5 4 4.5-4" />
                </svg>
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    className="more-menu"
                    role="menu"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  >
                    <a role="menuitem" href="#skills" onClick={() => setMenuOpen(false)}>기술</a>
                    <a role="menuitem" href="#more" onClick={() => setMenuOpen(false)}>그 밖의 이야기</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <a
              key={item.label}
              href={item.href}
              className={`nav-item ${isActive(item) ? "is-active" : ""}`}
            >
              {isActive(item) && <motion.span className="active-pill" layoutId="nav-active" />}
              <span>{item.label}</span>
            </a>
          ),
        )}
      </div>
      <button
        ref={menuButtonRef}
        className="mobile-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "닫기" : "메뉴"}
      </button>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a
              className="mobile-source-link"
              href={sourceRepository.href}
              target="_blank"
              rel="noreferrer"
              aria-label="View portfolio source code on GitHub"
              onClick={() => setMenuOpen(false)}
            >
              {sourceRepository.mobileLabel} <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

