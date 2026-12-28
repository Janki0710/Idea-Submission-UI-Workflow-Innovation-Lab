"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EXPLORE_LINKS = [
  { label: "Services", href: "/#what-we-offer" },
  { label: "Projects", href: "/#projects" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#who-we-are" },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

type MenuPanelProps = {
  open: boolean;
  onClose: () => void;
};

export function MenuPanel({ open, onClose }: MenuPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pendingHashRef = useRef<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [present, setPresent] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      setPresent(true);
      if (reduce) {
        setVisible(true);
        return;
      }
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }
    setVisible(false);
    setSearchOpen(false);
    setQuery("");
    if (reduce) {
      setPresent(false);
      return;
    }
    const timeout = window.setTimeout(() => setPresent(false), 200);
    return () => window.clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open || !present) return;
    const panel = panelRef.current;
    const shell = document.querySelector(".page-shell");
    const scrollY = window.scrollY;
    const previous = {
      htmlOverflow: document.documentElement.style.overflow,
      bodyOverflow: document.body.style.overflow,
      bodyPosition: document.body.style.position,
      bodyTop: document.body.style.top,
      bodyWidth: document.body.style.width,
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    shell?.setAttribute("inert", "");
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (item) => item.getClientRects().length > 0,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previous.htmlOverflow;
      document.body.style.overflow = previous.bodyOverflow;
      document.body.style.position = previous.bodyPosition;
      document.body.style.top = previous.bodyTop;
      document.body.style.width = previous.bodyWidth;
      shell?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      const hash = pendingHashRef.current;
      pendingHashRef.current = null;
      const target = hash ? document.getElementById(hash) : null;
      if (target) {
        target.scrollIntoView();
        return;
      }
      window.scrollTo(0, scrollY);
    };
  }, [open, present, onClose]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
  }

  function onSearchSubmit(event: FormEvent) {
    event.preventDefault();
    // TODO(design): Search is visual only. Enter does nothing and results are not designed.
  }

  function onNavigate(event: { currentTarget: HTMLAnchorElement }) {
    const href = event.currentTarget.getAttribute("href") ?? "";
    const hashIndex = href.indexOf("#");
    pendingHashRef.current = hashIndex >= 0 ? href.slice(hashIndex + 1) : null;
    onClose();
  }

  if (!mounted || !present) return null;

  return createPortal(
    <div
      className={visible ? "menu-overlay is-open" : "menu-overlay"}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="menu-canvas">
        <Link className="menu-logo" href="/" aria-label="Innovation Lab home" onClick={onNavigate}>
          <img className="logo-mark-desktop" src="/assets/logo-mark.svg" width={48.199} height={45} alt="" />
          <img className="logo-mark-phone" src="/assets/logo-mark-phone.svg" width={34.275} height={32} alt="" />
        </Link>
        <button
          className="menu-close"
          type="button"
          aria-label="Close"
          onClick={onClose}
          ref={closeRef}
        >
          <img src="/assets/icon-close-white.svg" width={24} height={24} alt="" />
        </button>

        {/* TODO(design): Search is visual only. Enter does nothing and results are not designed. */}
        <div className="menu-search-row">
          {searchOpen ? (
            <form className="menu-search is-open" onSubmit={onSearchSubmit}>
              <img src="/assets/icon-search-white.svg" width={24} height={24} alt="" />
              <input
                className="menu-search-field"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search"
                autoFocus
              />
              <button className="menu-search-close" type="button" onClick={closeSearch} aria-label="Close">
                <img src="/assets/icon-close-white.svg" width={24} height={24} alt="" />
              </button>
            </form>
          ) : (
            <button className="menu-search" type="button" onClick={() => setSearchOpen(true)}>
              <img src="/assets/icon-search-white.svg" width={24} height={24} alt="" />
              <span>Search</span>
            </button>
          )}
        </div>

        <div className="menu-intro">
          <div className="menu-photo">
            <img
              src="/assets/menu-nurse-close-up.png"
              alt="Nurse close up, AI generated image"
            />
          </div>
          <p>Clinicians, designers, researchers and partners across Rochester Regional Health prototype and test new ideas together.</p>
          <Link className="menu-methodology" href="/#how-it-works" onClick={onNavigate}>
            <img src="/assets/footer-dot.svg" width={10} height={10} alt="" />
            <span>
              Explore our methodology
              <img src="/assets/icon-arrow-up-right.svg" width={18} height={18} alt="" />
            </span>
          </Link>
        </div>

        <nav className="menu-explore" aria-label="Explore">
          <p className="menu-label">Explore</p>
          {EXPLORE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} onClick={onNavigate}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="menu-started">
          <p className="menu-label">Get started</p>
          <p className="menu-started-copy">Ideas are always open.</p>
          <Link className="pill-button" href="/submit" onClick={onNavigate}>
            Submit an idea
            <img src="/assets/icon-arrow-right.svg" width={20} height={20} alt="" />
          </Link>
        </div>

        <div className="menu-contact">
          <p className="menu-label">Contact</p>
          <div className="menu-contact-info">
            <a href="mailto:innovationlab@example.org">innovationlab@example.org</a>
            <p>(585) 555-0123</p>
            <p>123 Example Street, Rochester, NY</p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
