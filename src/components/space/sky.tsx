"use client";

import { useEffect, useRef } from "react";
import { placeOf, type Place } from "@/components/space/places";

const FLIGHT_MS = 950;
// How far one step between places moves the camera, in star-box units.
const STEP = { x: 2, y: 2, z: 0.9 };
const DRIFT_PER_SECOND = 0.012;
const POINTER_SHIFT = 0.04;
// Seconds of motion each star smears across while the camera flies.
const SMEAR = 0.035;
const NEAR = 0.04;

const wrap = (value: number, size: number) => ((value % size) + size) % size;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** One star field shared by every page. Changing `path` flies the camera there. */
export function Sky({ path }: { path: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flyToRef = useRef<((place: Place) => void) | null>(null);
  const firstPathRef = useRef(path);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = placeOf(firstPathRef.current);
    const camera = { x: start.x * STEP.x, y: start.y * STEP.y, z: start.z * STEP.z };
    const speed = { x: 0, y: 0, z: 0 };
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let flight: { from: Place; to: Place; startedAt: number } | null = null;
    let stars = new Float32Array(0);
    let width = 0;
    let height = 0;
    let drift = 0;
    let last = performance.now();
    let frame = 0;

    function draw() {
      if (!ctx) return;
      const focal = Math.max(width, height) / 2;
      const boxX = width / focal;
      const boxY = height / focal;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ctx.strokeStyle = "#fff";

      for (let i = 0; i < stars.length; i += 3) {
        const z = wrap(stars[i + 2] - camera.z - drift, 1);
        if (z < NEAR) continue;
        const x = wrap(stars[i] * boxX - camera.x - pointer.x, boxX) - boxX / 2;
        const y = wrap(stars[i + 1] * boxY - camera.y - pointer.y, boxY) - boxY / 2;
        const screenX = width / 2 + (x / z) * focal;
        const screenY = height / 2 + (y / z) * focal;

        const size = z < 0.3 ? 3 : z < 0.6 ? 2 : 1;
        ctx.globalAlpha = Math.min(1, (1 - z) * 4);

        const oldZ = Math.max(NEAR, z + speed.z * SMEAR);
        const oldX = width / 2 + ((x + speed.x * SMEAR) / oldZ) * focal;
        const oldY = height / 2 + ((y + speed.y * SMEAR) / oldZ) * focal;
        if (Math.abs(oldX - screenX) + Math.abs(oldY - screenY) > size) {
          ctx.lineWidth = size;
          ctx.beginPath();
          ctx.moveTo(oldX, oldY);
          ctx.lineTo(screenX, screenY);
          ctx.stroke();
        } else {
          ctx.fillRect(Math.round(screenX), Math.round(screenY), size, size);
        }
      }
    }

    function tick(now: number) {
      // A hidden tab resumes with a huge gap; don't jump.
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      drift += DRIFT_PER_SECOND * seconds;
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, seconds * 4);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, seconds * 4);

      if (flight && seconds > 0) {
        const t = Math.min(1, (now - flight.startedAt) / FLIGHT_MS);
        const eased = ease(Math.max(0, t));
        for (const axis of ["x", "y", "z"] as const) {
          const next = flight.from[axis] + (flight.to[axis] - flight.from[axis]) * eased;
          speed[axis] = (next - camera[axis]) / seconds;
          camera[axis] = next;
        }
        if (t === 1) {
          flight = null;
          speed.x = speed.y = speed.z = 0;
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas || !ctx) return;
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
      const count = Math.round(Math.min(900, Math.max(200, (width * height) / 2600)));
      if (stars.length !== count * 3) stars = Float32Array.from({ length: count * 3 }, Math.random);
      draw();
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointer.targetX = (event.clientX / width - 0.5) * POINTER_SHIFT;
      pointer.targetY = (event.clientY / height - 0.5) * POINTER_SHIFT;
    }

    flyToRef.current = (place) => {
      const to = { x: place.x * STEP.x, y: place.y * STEP.y, z: place.z * STEP.z };
      if (still) {
        Object.assign(camera, to);
        draw();
      } else {
        flight = { from: { ...camera }, to, startedAt: performance.now() };
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!still) {
      window.addEventListener("pointermove", onPointerMove);
      frame = requestAnimationFrame(tick);
    }
    return () => {
      flyToRef.current = null;
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (path === firstPathRef.current) return;
    firstPathRef.current = path;
    flyToRef.current?.(placeOf(path));
  }, [path]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 size-full bg-[radial-gradient(ellipse_at_bottom,#262626_0%,#000_100%)]"
    />
  );
}
