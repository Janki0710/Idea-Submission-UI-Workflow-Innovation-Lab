"use client";

import { useEffect, useRef } from "react";

type FocusOnLoadHeadingProps = {
  className: string;
  children: string;
};

export function FocusOnLoadHeading({ className, children }: FocusOnLoadHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <h1 className={className} ref={ref} tabIndex={-1}>
      {children}
    </h1>
  );
}
