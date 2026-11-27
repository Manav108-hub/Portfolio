"use client";

import { useSyncExternalStore } from "react";
import Landing from "./Landing";
import MobileLanding from "./mobile/MobileLanding";

/* Keep in sync with the media query in mobile/mobile.css */
const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const mq = matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/* Only one layout is ever mounted: the desktop board hijacks wheel/touch scrolling,
   so it must not stay alive behind the mobile layout.
   The server renders desktop; CSS keeps it invisible on phones until the swap. */
export default function ResponsiveLanding() {
  const isMobile = useSyncExternalStore(
    subscribe,
    () => matchMedia(MOBILE_QUERY).matches,
    () => false,
  );

  if (isMobile) return <MobileLanding />;

  return (
    <div className="desktop-view">
      <Landing />
    </div>
  );
}
