"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useChat } from "@/components/chat";
import { ModeToggle } from "@/components/mode-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "publications", label: "Research" },
  { id: "clubs", label: "Clubs" },
  { id: "contact", label: "Contact" },
];
const IN_BAR = ["work", "projects", "hackathons", "publications", "contact"];

/** The section currently crossing the upper part of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    for (const id of ["top", ...SECTIONS.map((s) => s.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

export function SiteHeader() {
  const current = useCurrentSection();
  const { openChat } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b bg-card">
      <div className="shell flex h-16 items-center gap-2">
        <a
          href="#top"
          className="mr-auto rounded-md text-lg font-extrabold tracking-tight lg:mr-4"
        >
          <span className="hidden min-[430px]:inline">{DATA.name}</span>
          <span className="min-[430px]:hidden">{DATA.name.split(" ")[0]}</span>
        </a>

        <nav aria-label="Sections" className="mr-auto hidden lg:block">
          <ul className="flex">
            {SECTIONS.filter((s) => IN_BAR.includes(s.id)).map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={current === section.id ? "true" : undefined}
                  className={cn(
                    "block rounded-full px-3.5 py-2 font-semibold transition-colors",
                    current === section.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button size="sm" onClick={openChat}>
          <MessageCircle className="size-4" />
          Ask about Yash
        </Button>
        <a
          href={DATA.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "hidden sm:inline-flex",
          )}
        >
          Resume
        </a>
        <ModeToggle />
        <Button
          ref={menuButtonRef}
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label="Menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      <nav
        id="site-menu"
        aria-label="All sections"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-b bg-card shadow-float lg:hidden"
      >
        <ul className="shell grid grid-cols-2 gap-x-4 py-3">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-lg font-semibold"
              >
                {section.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2.5 text-lg font-semibold text-primary"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
