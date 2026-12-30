"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { LinkPill, Section, SectionHeading } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn, slugify } from "@/lib/utils";

type Project = (typeof DATA.projects)[number];

const SHOWN_AT_FIRST = 8;
const SHOWN_AT_FIRST_ON_PHONES = 5;

const isFeatured = (project: Project) => "featured" in project;
const PROJECTS = [
  ...DATA.projects.filter(isFeatured),
  ...DATA.projects.filter((project) => !isFeatured(project)),
];

/** Treats "React" and "React.js", or "Spring-Boot" and "Spring Boot", as one. */
const normalize = (tech: string) =>
  tech.toLowerCase().replace(/\.js$/, "").replace(/-/g, " ");

const uses = (project: Project, skill: string) =>
  project.technologies.some((tech) => normalize(tech) === normalize(skill));

export function SkillsAndProjects() {
  const [skill, setSkill] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const projectsRef = useRef<HTMLElement>(null);

  const matches = skill ? PROJECTS.filter((project) => uses(project, skill)) : PROJECTS;

  const chooseSkill = (choice: string) => {
    setSkill(choice);
    projectsRef.current?.scrollIntoView();
  };

  // A link such as #tripwhiz may point at a card that is still tucked away.
  useEffect(() => {
    const reveal = () => {
      const id = window.location.hash.slice(1);
      if (!PROJECTS.some((project) => slugify(project.title) === id)) return;
      setSkill(null);
      setShowAll(true);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <>
      <Section
        id="skills"
        title="Skills"
        lede="Pick one with a number to see the projects that use it."
      >
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {DATA.skills.map(({ group, items }) => (
            <div key={group}>
              <dt className="text-lg font-bold">{group}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => {
                  const count = PROJECTS.filter((project) => uses(project, item)).length;
                  if (!count) {
                    return (
                      <span
                        key={item}
                        className="inline-flex h-9 items-center rounded-full bg-muted px-3.5 font-medium"
                      >
                        {item}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={skill === item}
                      onClick={() => chooseSkill(item)}
                      className={cn(
                        "inline-flex h-9 items-center gap-2 rounded-full border pl-3.5 pr-1.5 font-medium transition-colors",
                        skill === item
                          ? "border-primary bg-primary text-primary-foreground"
                          : "bg-card hover:border-primary hover:text-primary",
                      )}
                    >
                      {item}
                      <span
                        className={cn(
                          "min-w-6 rounded-full px-1.5 text-center text-sm font-bold leading-6 tabular-nums",
                          skill === item ? "bg-primary-foreground/20" : "bg-primary/10 text-primary",
                        )}
                      >
                        {count}
                        <span className="sr-only">
                          {count === 1 ? " project" : " projects"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <section
        id="projects"
        ref={projectsRef}
        aria-labelledby="projects-heading"
        className="shell pt-20 lg:pt-28"
      >
        <div className="grid gap-x-16 gap-y-3 lg:grid-cols-[250px_minmax(0,1fr)]">
          <SectionHeading id="projects-heading">Projects</SectionHeading>
          <div className="max-w-[60ch]">
            <p className="text-xl font-bold leading-snug sm:text-2xl">
              Some cool stuff I&apos;ve built
            </p>
            <p className="mt-2 text-muted-foreground">
              I&apos;ve developed many projects, from AI-powered web applications to
              machine learning models. Here are some of my favorites.
            </p>
          </div>
        </div>

        <div role="status">
          {skill && (
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-primary/10 py-3 pl-5 pr-3">
              <p className="mr-auto">
                <strong>{matches.length}</strong>{" "}
                {matches.length === 1 ? "project uses" : "projects use"}{" "}
                <strong>{skill}</strong>
              </p>
              <Button size="sm" variant="outline" onClick={() => setSkill(null)}>
                Clear filter
              </Button>
            </div>
          )}
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((project, i) => {
            const large = !skill && isFeatured(project);
            return (
              <li
                key={project.title}
                id={slugify(project.title)}
                hidden={skill ? !uses(project, skill) : !showAll && i >= SHOWN_AT_FIRST}
                className={cn(
                  large ? "lg:col-span-3" : "lg:col-span-2",
                  !skill && !showAll && i >= SHOWN_AT_FIRST_ON_PHONES && "max-sm:hidden",
                )}
              >
                <ProjectCard project={project} skill={skill} large={large} />
              </li>
            );
          })}
        </ul>

        {!skill && !showAll && (
          <div className="mt-12 flex justify-center">
            <Button onClick={() => setShowAll(true)}>
              Show all {PROJECTS.length} projects
            </Button>
          </div>
        )}
      </section>
    </>
  );
}

function ProjectCard({
  project,
  skill,
  large,
}: {
  project: Project;
  skill: string | null;
  large: boolean;
}) {
  const [start, end] = project.dates.split(" - ");
  const picture = (
    <Image
      src={project.image}
      alt=""
      width={1200}
      height={750}
      className={cn(
        "w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]",
        large ? "aspect-[16/9]" : "aspect-[16/10]",
      )}
    />
  );
  const frame =
    "group block overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/10";

  return (
    <article className="flex h-full flex-col">
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className={frame}
        >
          {picture}
        </a>
      ) : (
        <div className={frame}>{picture}</div>
      )}

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className={cn("font-bold leading-snug", large ? "text-2xl" : "text-xl")}>
          {project.title}
        </h3>
        <time className="text-[0.9375rem] tabular-nums text-muted-foreground">
          {start === end ? start : project.dates}
        </time>
      </div>
      {"legacy" in project && (
        <p className="mt-1 text-[0.9375rem]">
          Legacy, now{" "}
          <a href="#pathwise" className="text-link">
            Pathwise
          </a>
        </p>
      )}

      <p className="mt-2">{project.description}</p>

      <ul
        aria-label="Technologies"
        className="mt-3 flex flex-wrap gap-x-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground"
      >
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className={cn(
              "after:font-normal after:text-muted-foreground after:content-[','] last:after:content-none",
              skill && normalize(tech) === normalize(skill) && "font-bold text-primary",
            )}
          >
            {tech}
          </li>
        ))}
      </ul>

      {project.links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <LinkPill
              key={link.type}
              href={link.href}
              icon={link.icon}
              label={link.type}
              about={project.title}
            />
          ))}
        </div>
      )}
    </article>
  );
}
