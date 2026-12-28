"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SOCIAL = [
  { name: "Instagram", src: "/assets/social-instagram.svg" },
  { name: "LinkedIn", src: "/assets/social-linkedin.svg" },
  { name: "TikTok", src: "/assets/social-tiktok.svg" },
  { name: "YouTube", src: "/assets/social-youtube.svg" },
];

const TILES = [
  {
    modifier: "footer-tile--submit",
    href: "/submit",
    label: "Submit an idea",
    iconLg: "/assets/icon-submit-idea.svg",
    iconSm: "/assets/icon-submit-idea-sm.svg",
    iconClass: "submit-icon",
    lg: 68,
    sm: 42,
  },
  {
    modifier: "footer-tile--offer",
    href: "/#what-we-offer",
    label: "Services",
    iconLg: "/assets/icon-prototype.svg",
    iconSm: "/assets/icon-prototype-sm.svg",
    iconClass: "prototype-icon",
    lg: 58,
    sm: 36,
  },
  {
    modifier: "footer-tile--work",
    href: "/#projects",
    label: "Projects",
    iconLg: "/assets/icon-research.svg",
    iconSm: "/assets/icon-research-sm.svg",
    iconClass: "research-icon",
    lg: 60,
    sm: 37,
  },
];

const EXPLORE = [
  { label: "About", href: "/#who-we-are" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Services", href: "/#what-we-offer" },
  { label: "Projects", href: "/#projects" },
];

export function Footer() {
  const pathname = usePathname();
  const homeBreaks = pathname === "/";

  function onSubscribe(event: FormEvent) {
    event.preventDefault();
    // TODO: Newsletter submission has no designed confirmation or backend.
  }

  return (
    <footer className={homeBreaks ? "site-footer is-home" : "site-footer"}>
      <div className="footer-gradient" />
      <div className="footer-logo">
        {homeBreaks ? (
          <img src="/assets/footer-mark.svg" width={59.981} height={56} alt="" />
        ) : (
          <Link href="/" aria-label="Innovation Lab">
            <img src="/assets/footer-mark.svg" width={59.981} height={56} alt="" />
          </Link>
        )}
      </div>
      <div className="footer-body">
        <div className="footer-statement">
          <div className="footer-statement-text">
            <p className="footer-headline">
              <span className="headline-desktop">
                {homeBreaks ? (
                  <>
                    Designing Better Care with the People
                    <br />
                    Who Give It.
                  </>
                ) : (
                  "Designing Better Care with the People Who Give It."
                )}
              </span>
              <span className="headline-tablet">
                {homeBreaks ? (
                  <>
                    Designing
                    <br />
                    Better Care
                    <br />
                    with the People Who Give It.
                  </>
                ) : (
                  "Designing Better Care with the People Who Give It."
                )}
              </span>
              <span className="headline-phone">
                Designing
                <br />
                Better Care
                <br />
                with the People
                <br />
                Who Give It.
              </span>
            </p>
            <p className="footer-kicker">An initiative of Rochester Regional Health</p>
          </div>
          <div className="methodology">
            <img className="dot" src="/assets/footer-dot.svg" width={10} height={10} alt="" />
            <a className="methodology-link" href="/#how-it-works">
              Explore our methodology
              <img src="/assets/icon-arrow-up-right.svg" width={18} height={18} alt="" />
            </a>
          </div>
          <div className="social-row">
            {SOCIAL.map((item) => (
              // TODO: Social profile URLs are not in Figma or content.json.
              <a className="social-icon" href="#" key={item.name} aria-label={item.name}>
                <img src={item.src} width={24} height={24} alt="" />
              </a>
            ))}
          </div>
          <div className="newsletter">
            <p className="newsletter-label">Get Lab updates</p>
            <form className="newsletter-form" onSubmit={onSubscribe}>
              <label className="visually-hidden" htmlFor="newsletter-email">Your work email</label>
              <input className="email-field" id="newsletter-email" type="email" name="email" placeholder="Your work email" />
              <button className="pill-button" type="submit">
                Subscribe
                <img src="/assets/icon-arrow-right.svg" width={20} height={20} alt="" />
              </button>
            </form>
          </div>
        </div>
        <div className="footer-sections">
          <div className="footer-section">
            <p className="footer-label">Start here</p>
            <div className="tile-row">
              {TILES.map((tile) => (
                <a className={`footer-tile ${tile.modifier}`} href={tile.href} key={tile.label}>
                  <img className={`tile-icon tile-icon-lg ${tile.iconClass}`} src={tile.iconLg} width={tile.lg} height={tile.lg} alt="" />
                  <img className={`tile-icon tile-icon-sm ${tile.iconClass}`} src={tile.iconSm} width={tile.sm} height={tile.sm} alt="" />
                  <span>{tile.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <p className="footer-label">Explore</p>
            <div className="explore-links">
              {EXPLORE.map((item) => (
                <a href={item.href} key={item.label}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <p className="footer-label">Contact</p>
            <div className="contact-info">
              <a href="mailto:innovationlab@example.org">innovationlab@example.org</a>
              <p>(585) 555-0123</p>
              <p>123 Example Street, Rochester, NY</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Concept by Janki Akbari. Not an official RRH website.</p>
        <div className="legal">
          {/* TODO: Privacy, Accessibility, and Terms have no URL in Figma or content.json. */}
          <a href="#">Privacy</a>
          <a href="#">Accessibility</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
