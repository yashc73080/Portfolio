"use client";

import { Plus, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MapBackdrop } from "@/components/map-backdrop";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { MAX_STOPS, solveRoute, tourLength, type Point } from "@/lib/route";
import { slugify } from "@/lib/utils";

/*
 * Where pins sit, in percent of the map. Jobs fill these in order, so a new
 * job added to resume.tsx gets a pin automatically until the slots run out.
 * On wide screens the left side is covered by the intro card.
 */
const SLOTS: { wide: [number, number]; narrow: [number, number] }[] = [
  { wide: [59, 13], narrow: [27, 17] },
  { wide: [79, 15], narrow: [62, 13] },
  { wide: [91.5, 27], narrow: [88, 27] },
  { wide: [70, 36], narrow: [57, 38] },
  { wide: [51.5, 37], narrow: [12, 38] },
  { wide: [63, 55], narrow: [37, 60] },
  { wide: [87.5, 51], narrow: [86, 57] },
  { wide: [52, 79], narrow: [13, 74] },
  { wide: [76, 58], narrow: [64, 70] },
  { wide: [94, 9], narrow: [90, 9] },
];

const PINS = DATA.work.slice(0, SLOTS.length).map((job, i) => ({
  id: `work-${slugify(job.company)}`,
  name: job.company.replace(" - ", " "),
  title: job.title,
  logoUrl: job.logoUrl,
  slot: SLOTS[i],
}));

const MAX_ADDED = MAX_STOPS - PINS.length;
const DRONE_OFFSET = 32;

interface MapSize {
  width: number;
  height: number;
  wide: boolean;
}

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export function HeroMap({ children }: { children: React.ReactNode }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const casingRef = useRef<SVGPathElement>(null);
  const droneRef = useRef<SVGGElement>(null);
  const flightTime = useRef(2600);

  const [size, setSize] = useState<MapSize | null>(null);
  // Stops the visitor added, as fractions of the map so they survive a resize.
  const [added, setAdded] = useState<(Point & { key: number })[]>([]);
  const nextKey = useRef(1);

  useEffect(() => {
    const map = mapRef.current!;
    const observer = new ResizeObserver(() => {
      setSize({
        width: map.clientWidth,
        height: map.clientHeight,
        wide: window.matchMedia("(min-width: 1024px)").matches,
      });
    });
    observer.observe(map);
    return () => observer.disconnect();
  }, []);

  const route = useMemo(() => {
    if (!size) return null;
    const points: Point[] = [
      ...PINS.map(({ slot }) => {
        const [x, y] = size.wide ? slot.wide : slot.narrow;
        return { x: (x / 100) * size.width, y: (y / 100) * size.height };
      }),
      ...added.map((stop) => ({
        x: stop.x * size.width,
        y: stop.y * size.height,
      })),
    ];
    const order = solveRoute(points);
    const inOrder = tourLength(points, points.map((_, i) => i));
    return {
      points,
      path: `M${order.map((i) => `${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}`).join("L")}Z`,
      saved: Math.round((1 - tourLength(points, order) / inOrder) * 100),
    };
  }, [size, added]);

  // The drone flies the loop once, drawing the route behind it.
  useEffect(() => {
    const line = routeRef.current;
    const casing = casingRef.current;
    const drone = droneRef.current;
    if (!route || !line || !casing || !drone) return;

    const total = line.getTotalLength();
    const show = (progress: number) => {
      for (const path of [line, casing]) {
        path.style.strokeDasharray = `${total}`;
        path.style.strokeDashoffset = `${total * (1 - progress)}`;
      }
      const at = line.getPointAtLength(total * progress);
      // Lift off from, and land beside, the first pin instead of on top of it.
      const lift = Math.max(0, 1 - Math.min(progress, 1 - progress) * 14);
      drone.setAttribute(
        "transform",
        `translate(${at.x + DRONE_OFFSET * lift} ${at.y - DRONE_OFFSET * lift})`,
      );
      drone.style.opacity = "1";
    };

    const duration = flightTime.current;
    flightTime.current = 0;
    if (
      !duration ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show(1);
      return;
    }
    let frame = 0;
    let start: number | null = null;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min((now - start) / duration, 1);
      show(easeInOut(t));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    show(0);
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [route]);

  const changeStops = useCallback((update: (stops: typeof added) => typeof added) => {
    flightTime.current = 1300;
    setAdded(update);
  }, [setAdded]);

  const addStop = (x: number, y: number) =>
    changeStops((stops) => [
      ...stops.slice(-(MAX_ADDED - 1)),
      { x, y, key: nextKey.current++ },
    ]);

  const addStopFromClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    const box = event.currentTarget.getBoundingClientRect();
    addStop(
      (event.clientX - box.left) / box.width,
      (event.clientY - box.top) / box.height,
    );
  };

  /** Picks the roomiest of a dozen random spots, so stops do not pile up. */
  const addStopAnywhere = () => {
    if (!size || !route) return;
    const [left, right, top, bottom] = size.wide
      ? [0.48, 0.96, 0.08, 0.7]
      : [0.08, 0.92, 0.1, 0.78];
    let best = { x: 0.5, y: 0.5, room: -1 };
    for (let i = 0; i < 12; i++) {
      const x = left + Math.random() * (right - left);
      const y = top + Math.random() * (bottom - top);
      const room = Math.min(
        ...route.points.map((p) =>
          Math.hypot(p.x - x * size.width, p.y - y * size.height),
        ),
      );
      if (room > best.room) best = { x, y, room };
    }
    addStop(best.x, best.y);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative lg:h-[calc(100svh-4rem)] lg:max-h-[860px] lg:min-h-[680px]"
    >
      <div
        ref={mapRef}
        onClick={addStopFromClick}
        className="relative h-[44svh] min-h-[330px] cursor-crosshair overflow-hidden bg-land lg:absolute lg:inset-0 lg:h-full"
      >
        <MapBackdrop />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path ref={casingRef} d={route?.path} className="stroke-card" strokeWidth="11" />
          <path ref={routeRef} d={route?.path} className="stroke-primary" strokeWidth="6" />
        </svg>

        {added.map((stop, i) => (
          <button
            key={stop.key}
            type="button"
            aria-label={`Remove added stop ${i + 1}`}
            onClick={() =>
              changeStops((stops) => stops.filter((s) => s.key !== stop.key))
            }
            className="absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-primary bg-card shadow-float after:absolute after:-inset-4"
            style={{ left: `${stop.x * 100}%`, top: `${stop.y * 100}%` }}
          />
        ))}

        <ul>
          {PINS.map((pin) => (
            <li
              key={pin.id}
              className="absolute left-[--nx] top-[--ny] lg:left-[--wx] lg:top-[--wy]"
              style={
                {
                  "--nx": `${pin.slot.narrow[0]}%`,
                  "--ny": `${pin.slot.narrow[1]}%`,
                  "--wx": `${pin.slot.wide[0]}%`,
                  "--wy": `${pin.slot.wide[1]}%`,
                } as React.CSSProperties
              }
            >
              <a
                href={`#${pin.id}`}
                aria-label={`${pin.name}, ${pin.title}`}
                className="group absolute -left-6 -top-6 block size-12 rounded-full lg:-left-7 lg:-top-7 lg:size-14"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pin.logoUrl}
                  alt=""
                  className="h-full w-full rounded-full border-[3px] border-white bg-white object-contain shadow-float transition-transform duration-200 group-hover:scale-110"
                />
                <span className="map-label pointer-events-none absolute left-1/2 top-full mt-1 hidden w-max max-w-[9.5rem] -translate-x-1/2 text-center text-[0.9375rem] font-bold leading-tight text-foreground group-hover:text-primary sm:block">
                  {pin.name}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g ref={droneRef} style={{ opacity: 0 }}>
            <g className="fill-foreground stroke-foreground" strokeWidth="3">
              <path d="M-9 -9L9 9M9 -9L-9 9" />
              <rect x="-5" y="-6" width="10" height="12" rx="3.5" />
            </g>
            <g className="fill-card stroke-foreground" strokeWidth="2.5">
              <circle cx="-10" cy="-10" r="5.5" />
              <circle cx="10" cy="-10" r="5.5" />
              <circle cx="-10" cy="10" r="5.5" />
              <circle cx="10" cy="10" r="5.5" />
            </g>
          </g>
        </svg>
      </div>

      <div className="pointer-events-none relative lg:h-full lg:py-10">
        <div className="mx-auto flex h-full w-full max-w-[1180px] flex-col justify-center lg:px-8">
          <div className="pointer-events-auto -mt-6 rounded-t-3xl bg-card px-5 pb-8 pt-7 sm:px-8 lg:mt-0 lg:w-[420px] lg:rounded-3xl lg:p-7 lg:shadow-float">
            {children}
          </div>
        </div>
      </div>

      <div className="border-y bg-card px-5 py-5 sm:px-8 lg:absolute lg:bottom-6 lg:right-6 lg:w-[344px] lg:rounded-2xl lg:border-0 lg:p-5 lg:shadow-float">
        <p className="font-bold leading-snug">Everywhere I&apos;ve worked, in one loop</p>
        <p className="mt-1 text-[0.9375rem] leading-snug text-muted-foreground">
          Add a stop anywhere on the map and the route re-solves with
          Christofides&apos; algorithm, the same one behind{" "}
          <a href="#pathwise" className="text-link">
            Pathwise
          </a>
          .
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={addStopAnywhere} disabled={!size}>
            <Plus className="size-4" />
            Add a stop
          </Button>
          {added.length > 0 && (
            <Button size="sm" variant="ghost" onClick={() => changeStops(() => [])}>
              <RotateCcw className="size-4" />
              Reset
            </Button>
          )}
        </div>
        <p role="status" className="mt-3 min-h-5 text-sm text-muted-foreground">
          {route &&
            `${route.points.length} stops, ${route.saved}% shorter than taking them in order`}
        </p>
      </div>
    </section>
  );
}
