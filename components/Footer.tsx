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
            {/* TODO: Explore our methodology has no designed destination. */}
            <button className="methodology-link" type="button">
              Explore our methodology
              <img src="/assets/icon-arrow-up-right.svg" width={18} height={18} alt="" />
            </button>
          </div>
          <div className="social-row">
            {SOCIAL.map((item) => (
              // TODO: Social profile URLs are not in Figma.
              <button className="social-icon" type="button" key={item.name} aria-label={item.name}>
                <img src={item.src} width={24} height={24} alt="" />
              </button>
            ))}
          </div>
          <div className="newsletter">
            <p className="newsletter-label">Get Lab updates</p>
            <form className="newsletter-form" onSubmit={onSubscribe}>
              <input className="email-field" type="email" name="email" placeholder="Your work email" aria-label="Your work email" />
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
              {/* TODO: Footer tiles have no prototype destination in Figma. */}
              <button className="footer-tile submit" type="button">
                <img className="tile-icon tile-icon-lg submit-icon" src="/assets/icon-submit-idea.svg" width={68} height={68} alt="" />
                <img className="tile-icon tile-icon-sm submit-icon" src="/assets/icon-submit-idea-sm.svg" width={42} height={42} alt="" />
                <span>Submit an idea</span>
              </button>
              <button className="footer-tile services" type="button">
                <img className="tile-icon tile-icon-lg prototype-icon" src="/assets/icon-prototype.svg" width={58} height={58} alt="" />
                <img className="tile-icon tile-icon-sm prototype-icon" src="/assets/icon-prototype-sm.svg" width={36} height={36} alt="" />
                <span>Services</span>
              </button>
              <button className="footer-tile projects" type="button">
                <img className="tile-icon tile-icon-lg research-icon" src="/assets/icon-research.svg" width={60} height={60} alt="" />
                <img className="tile-icon tile-icon-sm research-icon" src="/assets/icon-research-sm.svg" width={37} height={37} alt="" />
                <span>Projects</span>
              </button>
            </div>
          </div>
          <div className="footer-section">
            <p className="footer-label">Explore</p>
            <div className="explore-links">
              {/* TODO: Explore links have no designed destination screens. */}
              <button type="button">About</button>
              <button type="button">How it works</button>
              <button type="button">Services</button>
              <button type="button">Projects</button>
            </div>
          </div>
          <div className="footer-section">
            <p className="footer-label">Contact</p>
            <div className="contact-info">
              <p>innovationlab@example.org</p>
              <p>(585) 555-0123</p>
              <p>123 Example Street, Rochester, NY</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Concept by Janki Akbari. Not an official RRH website.</p>
        <div className="legal">
          {/* TODO: Privacy, Accessibility, and Terms pages are not in Figma. */}
          <button type="button">Privacy</button>
          <button type="button">Accessibility</button>
          <button type="button">Terms</button>
        </div>
      </div>
    </footer>
  );
}
