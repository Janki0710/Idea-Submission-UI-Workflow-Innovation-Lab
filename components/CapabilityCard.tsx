"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const HOVER_FILLS = ["blue", "magenta", "orange", "sky"] as const;
type HoverFill = (typeof HOVER_FILLS)[number];

type CapabilityCardProps = {
  title: string;
  body: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  href?: string;
};

export function CapabilityCard({ title, body, icon, iconWidth, iconHeight, href }: CapabilityCardProps) {
  const lastFill = useRef<HoverFill | null>(null);
  const [fill, setFill] = useState<HoverFill | null>(null);

  function activate() {
    const choices = HOVER_FILLS.filter((colour) => colour !== lastFill.current);
    const next = choices[Math.floor(Math.random() * choices.length)];
    lastFill.current = next;
    setFill(next);
  }

  function clear() {
    setFill(null);
  }

  const className = fill ? `capability-card is-active is-${fill}` : "capability-card";
  const idea = icon.endsWith("/idea.svg");
  const content = (
    <>
      <span className="capability-card-icon">
        {idea ? (
          <span className="capability-card-idea">
            <span className="capability-card-idea-group">
              <img src={icon} width={iconWidth} height={iconHeight} alt="" />
            </span>
          </span>
        ) : (
          <img src={icon} width={iconWidth} height={iconHeight} alt="" />
        )}
        <img className="capability-card-mesh" src="/icons/icon-mesh.svg" width={150} height={150} alt="" />
      </span>
      <span className="capability-card-text">
        <span className="capability-card-title">{title}</span>
        <span className="capability-card-body">{body}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        className={className}
        href={href}
        onMouseEnter={activate}
        onMouseLeave={clear}
        onFocus={activate}
        onBlur={clear}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={className} tabIndex={-1} onMouseEnter={activate} onMouseLeave={clear}>
      {content}
    </div>
  );
}
