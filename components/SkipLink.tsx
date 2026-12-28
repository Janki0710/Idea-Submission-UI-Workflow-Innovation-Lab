"use client";

import type { MouseEvent } from "react";
import content from "@/content.json";

export function SkipLink() {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const main = document.getElementById("content");
    if (!main) return;
    event.preventDefault();
    main.focus();
  }

  return (
    <a className="skip-link" href="#content" onClick={onClick}>
      {content.skipToContent}
    </a>
  );
}
