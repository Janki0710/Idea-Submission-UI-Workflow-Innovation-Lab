"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MenuPanel } from "@/components/MenuPanel";

const NAV_LINKS = [
  { label: "Services", href: "/#what-we-offer" },
  { label: "Projects", href: "/#projects" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#who-we-are" },
];
const ANNOUNCEMENT_TITLE = "Ideas are always open";
// content.json is not in the repo. Figma's Message matches the quoted sentence.
const ANNOUNCEMENT_MESSAGE = "You do not need a solution to share one.";
const ANNOUNCEMENT_LABEL = `${ANNOUNCEMENT_TITLE} ${ANNOUNCEMENT_MESSAGE}`;
const MARQUEE_SPEED_PX = 55;
const MIN_ANNOUNCEMENT_COPIES = 11;

export function Header() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [caretOn, setCaretOn] = useState(true);
  const logoHref = pathname === "/" ? undefined : "/";
  const announcementRef = useRef<HTMLDivElement>(null);
  const announcementGroupRef = useRef<HTMLDivElement>(null);
  const [announcementCopies, setAnnouncementCopies] = useState(MIN_ANNOUNCEMENT_COPIES);
  const [marqueeReady, setMarqueeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
  }, []);

  useLayoutEffect(() => {
    const bar = announcementRef.current;
    const group = announcementGroupRef.current;
    if (!bar || !group) return;

    const measure = () => {
      const item = group.querySelector(".announcement-item");
      if (!(item instanceof HTMLElement)) return;
      const itemWidth = item.getBoundingClientRect().width;
      if (itemWidth <= 0) return;
      const needed = Math.max(
        MIN_ANNOUNCEMENT_COPIES,
        Math.ceil(bar.clientWidth / itemWidth) + 1,
      );
      setAnnouncementCopies((current) => (current === needed ? current : needed));
      const shift = group.getBoundingClientRect().width;
      bar.style.setProperty("--announcement-shift", `${shift}px`);
      bar.style.setProperty("--announcement-duration", `${shift / MARQUEE_SPEED_PX}s`);
      setMarqueeReady(true);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(group);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [announcementCopies]);

  useEffect(() => {
    if (!searchOpen) return;
    const id = window.setInterval(() => setCaretOn((value) => !value), 500);
    return () => window.clearInterval(id);
  }, [searchOpen]);

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
    setCaretOn(true);
  }

  function onSearchSubmit(event: FormEvent) {
    event.preventDefault();
    // TODO(design): Search is visual only. Enter does nothing and results are not designed.
  }

  const logo = (
    <>
      <img className="logo-mark-desktop" src="/assets/logo-mark.svg" width={48.199} height={45} alt="" />
      <img className="logo-mark-phone" src="/assets/logo-mark-phone.svg" width={34.275} height={32} alt="" />
    </>
  );

  return (
    <header className={pathname === "/" ? "site-header is-home" : "site-header is-inner"}>
      <div
        className={marqueeReady ? "announcement is-marquee" : "announcement"}
        ref={announcementRef}
        tabIndex={0}
        aria-label={ANNOUNCEMENT_LABEL}
      >
        <div className="announcement-track" aria-hidden="true">
          <div className="announcement-group" ref={announcementGroupRef}>
            {Array.from({ length: announcementCopies }, (_, index) => (
              <div className="announcement-item" key={index}>
                <span className="announcement-lead">
                  <img src="/assets/announcement-dot.svg" width={10} height={10} alt="" />
                  <p>{ANNOUNCEMENT_TITLE}</p>
                </span>
                <p className="announcement-message">{ANNOUNCEMENT_MESSAGE}</p>
              </div>
            ))}
          </div>
          <div className="announcement-group">
            {Array.from({ length: announcementCopies }, (_, index) => (
              <div className="announcement-item" key={index}>
                <span className="announcement-lead">
                  <img src="/assets/announcement-dot.svg" width={10} height={10} alt="" />
                  <p>{ANNOUNCEMENT_TITLE}</p>
                </span>
                <p className="announcement-message">{ANNOUNCEMENT_MESSAGE}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="header-main">
        {logoHref ? (
          <Link className="logo-block" href={logoHref} aria-label="Innovation Lab">
            {logo}
          </Link>
        ) : (
          <div className="logo-block">{logo}</div>
        )}
        <div className="header-center">
          <div className="site-name">Innovation Lab</div>
          <div className="header-rule header-rule-desktop" />
          <div className="header-rule header-rule-phone" />
          <div className="nav-row">
            {searchOpen ? (
              <form className="search is-open" onSubmit={onSearchSubmit}>
                <div className="search-input-wrap">
                  <img src="/assets/icon-search-navy.svg" width={24} height={24} alt="" />
                  {query.length === 0 ? (
                    <img
                      className={caretOn ? "search-caret" : "search-caret is-hidden"}
                      src="/assets/search-caret.svg"
                      width={4}
                      height={4}
                      alt=""
                    />
                  ) : null}
                  <input
                    className="search-field"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    aria-label="Search"
                    autoFocus
                  />
                </div>
                <button className="search-close" type="button" onClick={closeSearch} aria-label="Close">
                  <img src="/assets/icon-close.svg" width={24} height={24} alt="" />
                </button>
                <span className="search-underline" />
              </form>
            ) : (
              <button className="search" type="button" onClick={() => setSearchOpen(true)}>
                <img className="search-icon-default" src="/assets/icon-search.svg" width={24} height={24} alt="" />
                <img className="search-icon-hover" src="/assets/icon-search-navy.svg" width={24} height={24} alt="" />
                <span>Search</span>
              </button>
            )}
            <div className="nav-links">
              <div className="nav-text-links nav-links">
                {NAV_LINKS.map((item) => (
                  <a className="nav-link" href={item.href} key={item.label}>
                    {item.label}
                  </a>
                ))}
              </div>
              <Link className="pill-button" href="/submit">
                Submit an idea
                <img src="/assets/icon-arrow-right.svg" width={20} height={20} alt="" />
              </Link>
            </div>
          </div>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          ref={menuButtonRef}
          onClick={() => setMenuOpen(true)}
        >
          <img className="menu-icon-desktop" src="/assets/icon-menu.svg" width={24} height={24} alt="" />
          <img className="menu-icon-phone" src="/assets/icon-menu-phone.svg" width={14.512} height={14.512} alt="" />
        </button>
      </div>
      <MenuPanel open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
