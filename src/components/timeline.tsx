"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

import { LinkPill, Logo } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { cn, slugify } from "@/lib/utils";

export interface TimelineEntry {
  company: string;
  title: string;
  location: string;
  logoUrl: string;
  start: string;
  end: string;
  highlights: readonly string[];
  links: readonly { type: string; href: string; icon: React.ReactNode }[];
}

const OPEN_AT_FIRST = 3;

/** Jobs or clubs as stops along the route line that starts on the hero map. */
export function Timeline({
  entries,
  idPrefix,
}: {
  entries: readonly TimelineEntry[];
  idPrefix: string;
}) {
  const ids = entries.map((entry) => `${idPrefix}-${slugify(entry.company)}`);
  const [open, setOpen] = useState<readonly string[]>(ids.slice(0, OPEN_AT_FIRST));
  const allOpen = open.length === ids.length;

  const toggle = (id: string, isOpen: boolean) =>
    setOpen((current) => {
      if (current.includes(id) === isOpen) return current;
      return isOpen ? [...current, id] : current.filter((other) => other !== id);
    });

  // Map pins link here, so arriving at an entry opens it.
  useEffect(() => {
    const openTarget = () => {
      const id = window.location.hash.slice(1);
      if (id.startsWith(`${idPrefix}-`)) toggle(id, true);
    };
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, [idPrefix]);

  return (
    <div>
      {ids.length > OPEN_AT_FIRST && (
        <div className="mb-4 flex justify-end lg:-mt-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setOpen(allOpen ? [] : ids)}
          >
            {allOpen ? "Hide all details" : "Show all details"}
          </Button>
        </div>
      )}
      <ol>
        {entries.map((entry, i) => (
          <li
            key={ids[i]}
            className={cn(
              "relative pb-9 pl-[3.875rem] last:pb-0 sm:pl-[4.75rem]",
              "before:absolute before:bottom-0 before:left-[1.25rem] before:top-7 before:w-1.5 before:bg-primary last:before:hidden sm:before:left-[1.625rem]",
            )}
          >
            <Logo src={entry.logoUrl} className="absolute left-0 top-0 z-10" />
            <details
              id={ids[i]}
              className="group"
              open={open.includes(ids[i])}
              onToggle={(event) => toggle(ids[i], event.currentTarget.open)}
            >
              <summary className="-mx-2 flex cursor-pointer list-none items-start gap-3 rounded-lg px-2 py-0.5">
                <span className="min-w-0 flex-1 justify-between gap-x-6 sm:flex">
                  <span className="block">
                    <h3 className="text-xl font-bold leading-snug group-hover:text-primary">
                      {entry.company}
                    </h3>
                    <span className="block font-semibold leading-snug">{entry.title}</span>
                  </span>
                  <span className="mt-1 block shrink-0 text-[0.9375rem] leading-snug text-muted-foreground sm:mt-0.5 sm:text-right">
                    <DateRange start={entry.start} end={entry.end} />
                    <span className="block">{entry.location}</span>
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-hover:text-primary"
                />
              </summary>

              <div className="pt-3 sm:pr-8">
                {entry.highlights.length > 1 ? (
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{entry.highlights[0]}</p>
                )}
                {entry.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.links.map((link) => (
                      <LinkPill
                        key={link.type}
                        href={link.href}
                        icon={link.icon}
                        label={link.type}
                        about={entry.company}
                      />
                    ))}
                  </div>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function DateRange({ start, end }: { start: string; end: string }) {
  return (
    <span className="block tabular-nums">
      {end === "Present" && (
        <HereDot className="mr-2.5 inline-block align-[-0.1em] max-sm:ml-[5px]" />
      )}
      {start} - {end}
    </span>
  );
}

/** The "you are here" dot from map apps, for things still going on. */
export function HereDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("size-2.5 rounded-full bg-primary ring-[5px] ring-primary/25", className)}
    />
  );
}
