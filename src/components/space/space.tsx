"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { isPlace, placeOf } from "@/components/space/places";
import { Sky } from "@/components/space/sky";

const LEAVE = { duration: 0.35, ease: [0.6, 0, 0.9, 0.3] } as const;
const ARRIVE = { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const;
const FADE = { duration: 0.15 } as const;

function direction(from: string, to: string) {
  const a = placeOf(from);
  const b = placeOf(to);
  return { x: Math.sign(b.x - a.x), y: Math.sign(b.y - a.y), z: Math.sign(b.z - a.z) };
}

/** Keeps one sky behind every page and turns links between places into flights. */
export function Space({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const pageRef = React.useRef<HTMLDivElement>(null);
  const headingRef = React.useRef<string | null>(null);
  const [heading, setHeading] = React.useState(pathname);
  const [trip, setTrip] = React.useState<{ from: string | null; to: string }>({ from: null, to: pathname });

  // Also covers the browser's back and forward buttons, which skip travel().
  if (trip.to !== pathname) {
    setTrip({ from: trip.to, to: pathname });
    setHeading(pathname);
  }

  async function travel(to: string) {
    const alreadyLeaving = headingRef.current !== null;
    headingRef.current = to;
    setHeading(to);
    const page = pageRef.current;
    if (alreadyLeaving || !page) return;

    const { x, y, z } = direction(pathname, to);
    if (reducedMotion) {
      await animate(page, { opacity: 0 }, FADE);
    } else if (z > 0) {
      // Fly into the planet.
      const box = page.getBoundingClientRect();
      const planet = page.querySelector("[data-planet]")?.getBoundingClientRect() ?? box;
      page.style.transformOrigin = `${planet.left + planet.width / 2 - box.left}px ${planet.top + planet.height / 2 - box.top}px`;
      await animate(page, { scale: 5, opacity: 0 }, { ...LEAVE, duration: 0.5 });
    } else if (z < 0) {
      await animate(page, { scale: 0.6, opacity: 0 }, LEAVE);
    } else {
      await animate(page, { x: -x * window.innerWidth, y: -y * window.innerHeight, opacity: 0 }, LEAVE);
    }
    const destination = headingRef.current;
    headingRef.current = null;
    router.push(destination);
  }

  function onClickCapture(event: React.MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest("a");
    if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
    if (!isPlace(link.pathname) || link.pathname === pathname) return;
    event.preventDefault();
    void travel(link.pathname);
  }

  let arriveFrom: false | { x?: number; y?: number; scale?: number; opacity: number } = false;
  if (trip.from !== null) {
    const { x, y, z } = direction(trip.from, trip.to);
    if (reducedMotion) arriveFrom = { opacity: 0 };
    else if (z !== 0) arriveFrom = { scale: z > 0 ? 0.6 : 1.8, opacity: 0 };
    else arriveFrom = { x: x * window.innerWidth, y: y * window.innerHeight, opacity: 0 };
  }

  const insideProject = placeOf(pathname).z > 0;

  return (
    <div
      data-space
      onClickCapture={onClickCapture}
      className="relative isolate flex min-h-dvh flex-col overflow-clip bg-black"
    >
      <Sky path={heading} />
      {!insideProject && <SiteHeader />}
      <motion.div
        key={pathname}
        ref={pageRef}
        initial={arriveFrom}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        transition={reducedMotion ? FADE : ARRIVE}
        className="relative flex flex-1 flex-col"
      >
        {children}
      </motion.div>
      {!insideProject && pathname !== "/contact" && <SiteFooter />}
    </div>
  );
}
