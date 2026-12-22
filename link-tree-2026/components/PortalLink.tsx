"use client";

import { useSyncExternalStore } from "react";

type PortalLinkProps = {
  /** Subdomain on whichever root the visitor used, e.g. "dev" -> dev.kkvasan.com */
  sub: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

// LEARNING NOTE: the hub is served on both kkvasan.ca and kkvasan.com, and
// each portal link should stay on the same root. useSyncExternalStore reads
// window.location after hydration (the server snapshot is always .ca), with
// no setState-in-an-effect and no hydration mismatch warning.
const subscribe = () => () => {};
const getRoot = () => (window.location.hostname.endsWith("kkvasan.com") ? "kkvasan.com" : "kkvasan.ca");
const getServerRoot = () => "kkvasan.ca";

export default function PortalLink({ sub, className, children, ...rest }: PortalLinkProps) {
  const root = useSyncExternalStore(subscribe, getRoot, getServerRoot);
  return (
    <a href={`https://${sub}.${root}/`} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}
