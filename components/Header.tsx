"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

const NAV_LINKS = ["Services", "Projects", "How it works", "About"];

export function Header() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [caretOn, setCaretOn] = useState(true);
  const logoHref = pathname === "/" ? undefined : "/";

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
    // TODO: Search results are not designed in Figma. Do not invent a results panel.
  }

  const logo = (
    <>
      <img className="logo-mark-desktop" src="/assets/logo-mark.svg" width={48.199} height={45} alt="" />
      <img className="logo-mark-phone" src="/assets/logo-mark-phone.svg" width={34.275} height={32} alt="" />
    </>
  );

  return (
    <header className={pathname === "/" ? "site-header" : "site-header is-inner"}>
      {/* Static announcement strip from the header. The looping marquee is out of scope for this turn. */}
      <div className="announcement" aria-hidden="true">
        <div className="announcement-track">
          {Array.from({ length: 11 }, (_, index) => (
            <div className="announcement-item" key={index}>
              <img src="/assets/announcement-dot.svg" width={10} height={10} alt="" />
              <p>Ideas are always open</p>
            </div>
          ))}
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
                {NAV_LINKS.map((label) => (
                  // TODO: No destination screen is designed for this header link.
                  <button className="nav-link" type="button" key={label}>
                    {label}
                  </button>
                ))}
              </div>
              <Link className="pill-button" href="/submit">
                Submit an idea
                <img src="/assets/icon-arrow-right.svg" width={20} height={20} alt="" />
              </Link>
            </div>
          </div>
        </div>
        {/* TODO: Menu button is in Figma, but no menu panel is designed. Do not invent one. */}
        <button className="menu-button" type="button" aria-label="Menu">
          <img className="menu-icon-desktop" src="/assets/icon-menu.svg" width={24} height={24} alt="" />
          <img className="menu-icon-phone" src="/assets/icon-menu-phone.svg" width={14.512} height={14.512} alt="" />
        </button>
      </div>
    </header>
  );
}
