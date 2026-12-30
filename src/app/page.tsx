import { FileText, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";

import { HeroMap } from "@/components/hero-map";
import { MapBackdrop } from "@/components/map-backdrop";
import { LinkPill, Logo, Section, SectionHeading } from "@/components/primitives";
import { SkillsAndProjects } from "@/components/skills-and-projects";
import { DateRange, HereDot, Timeline } from "@/components/timeline";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn, slugify } from "@/lib/utils";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Page() {
  return (
    <main id="main">
      <HeroMap>
        <Intro />
      </HeroMap>

      <Section id="about" title="About">
        <p className="max-w-[62ch] text-pretty text-xl leading-relaxed sm:text-[1.375rem]">
          {DATA.summary}
        </p>
      </Section>

      <Section id="work" title="Work experience">
        <Timeline entries={DATA.work} idPrefix="work" />
      </Section>

      <Section id="education" title="Education">
        {DATA.education.map((education) => (
          <Education key={education.school} education={education} />
        ))}
      </Section>

      <SkillsAndProjects />
      <Hackathons />

      <Section
        id="publications"
        title="Research & publications"
        lede={
          <>
            Check out my{" "}
            <a href={DATA.scholarProfile} {...external} className="text-link">
              Google Scholar
            </a>{" "}
            profile for more details.
          </>
        }
      >
        <ul className="space-y-10">
          {DATA.publications.map((publication) => (
            <Publication key={publication.title} publication={publication} />
          ))}
        </ul>
      </Section>

      <Section
        id="clubs"
        title="Campus involvement"
        lede="Organizations I'm involved with at Rutgers University."
      >
        <Timeline entries={DATA.clubs} idPrefix="club" />
      </Section>

      <Contact />
    </main>
  );
}

/** The card over the map, laid out like a place listing in a map app. */
function Intro() {
  const { GitHub, LinkedIn, Email } = DATA.contact.social;
  const now = DATA.work.filter((job) => job.end === "Present");
  const actions = [
    { label: "Resume", href: DATA.resumeUrl, icon: FileText },
    { label: "GitHub", href: GitHub.url, icon: GitHub.icon },
    { label: "LinkedIn", href: LinkedIn.url, icon: LinkedIn.icon },
    { label: "Email", href: Email.url, icon: Email.icon },
  ];

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-[2.625rem] font-black leading-[1.02] tracking-[-0.03em] sm:text-5xl">
          Hi, I&apos;m{" "}
          <span className="whitespace-nowrap">
            {DATA.name.split(" ")[0]} <span aria-hidden="true">👋</span>
          </span>
        </h1>
        <Image
          src={DATA.avatarUrl}
          alt={DATA.name}
          width={512}
          height={512}
          priority
          className="size-24 shrink-0 rounded-full ring-1 ring-foreground/10 sm:size-28"
        />
      </div>
      <p className="mt-3 text-lg leading-normal">{DATA.description}</p>
      <p className="mt-2 text-balance text-muted-foreground">{DATA.focus.join(", ")}</p>

      <ul className="mt-6 grid grid-cols-4">
        {actions.map(({ label, href, icon: Icon }, i) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("mailto:") ? {} : external)}
              className="group flex flex-col items-center gap-2 rounded-xl text-[0.9375rem] font-semibold"
            >
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-full transition-colors",
                  i === 0
                    ? "bg-primary text-primary-foreground group-hover:bg-primary/85"
                    : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                )}
              >
                <Icon className="size-5" />
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <ul className="mt-6 space-y-3 border-t pt-5 leading-snug">
        {now.map((job) => (
          <IntroRow key={job.company} icon={<HereDot />}>
            {job.title} at{" "}
            <a href={`#work-${slugify(job.company)}`} className="text-link">
              {job.company.replace(" - ", " ")}
            </a>
          </IntroRow>
        ))}
        {DATA.education.map((education) => (
          <IntroRow
            key={education.school}
            icon={<GraduationCap className="size-5 text-primary" />}
          >
            {education.degree}
          </IntroRow>
        ))}
        <IntroRow icon={<MapPin className="size-5 text-primary" />}>
          <a href={DATA.locationLink} {...external} className="hover:text-primary">
            {DATA.location}
          </a>
        </IntroRow>
      </ul>
    </>
  );
}

function IntroRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[1.5rem_1fr] gap-3">
      <span className="flex h-[1.375em] items-center justify-center">{icon}</span>
      <span>{children}</span>
    </li>
  );
}

function Education({ education }: { education: (typeof DATA.education)[number] }) {
  return (
    <article className="flex gap-4 sm:gap-5">
      <Logo src={education.logoUrl} />
      <div className="min-w-0 flex-1">
        <div className="justify-between gap-x-6 sm:flex">
          <div>
            <h3 className="text-xl font-bold leading-snug">
              <a href={education.href} {...external} className="hover:text-primary">
                {education.school}
              </a>
            </h3>
            <p className="font-semibold leading-snug">{education.degree}</p>
          </div>
          <p className="mt-1 shrink-0 text-[0.9375rem] leading-snug text-muted-foreground sm:mt-0.5">
            <DateRange start={education.start} end={education.end} />
          </p>
        </div>

        <dl className="mt-6 space-y-6">
          {education.details.map(({ label, items }) => (
            <div key={label}>
              <dt className="text-lg font-bold">{label}</dt>
              <dd className="mt-1.5">
                <ul
                  className={cn(
                    "space-y-1.5",
                    items.length > 3 && "sm:columns-2 sm:gap-10",
                  )}
                >
                  {items.map((item) => (
                    <li key={item} className="break-inside-avoid leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-2">
          {education.links.map((link) => (
            <LinkPill
              key={link.type}
              href={link.href}
              icon={link.icon}
              label={link.type}
              about={education.school}
            />
          ))}
        </div>
      </div>
    </article>
  );
}

function Hackathons() {
  return (
    <section
      id="hackathons"
      aria-labelledby="hackathons-heading"
      className="shell pt-20 lg:pt-28"
    >
      <div className="grid gap-x-16 gap-y-3 lg:grid-cols-[250px_minmax(0,1fr)]">
        <SectionHeading id="hackathons-heading">Hackathons</SectionHeading>
        <div className="max-w-[60ch]">
          <p className="text-xl font-bold leading-snug sm:text-2xl">
            Building things with friends
          </p>
          <p className="mt-2 text-muted-foreground">
            I love participating in hackathons and learning about wonderful and
            innovative ideas from my teammates and other groups.
          </p>
        </div>
      </div>

      <ul className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        {DATA.hackathons.map((hackathon) => (
          <li key={hackathon.title} className="flex gap-4 sm:gap-5">
            <Logo src={hackathon.image} />
            <div className="min-w-0">
              {"award" in hackathon && (
                <p className="mb-1.5 w-fit rounded-md bg-sign px-2 pb-0.5 pt-1 text-[0.9375rem] font-extrabold leading-tight text-sign-foreground">
                  {hackathon.award}
                </p>
              )}
              <h3 className="text-xl font-bold leading-snug">{hackathon.title}</h3>
              <p className="text-[0.9375rem] text-muted-foreground">
                {hackathon.dates}
                <br />
                {hackathon.location}
              </p>
              <p className="mt-2">{hackathon.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {"project" in hackathon && (
                  <LinkPill
                    href={`#${slugify(hackathon.project)}`}
                    label="See project"
                    about={hackathon.project}
                  />
                )}
                {hackathon.links.map((link) => (
                  <LinkPill
                    key={link.title}
                    href={link.href}
                    icon={link.icon}
                    label={link.title}
                    about={hackathon.title}
                  />
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Publication({ publication }: { publication: (typeof DATA.publications)[number] }) {
  return (
    <li className="flex gap-4 sm:gap-5">
      <Logo src={publication.logoUrl} />
      <article className="min-w-0">
        <h3 className="text-balance text-2xl font-bold leading-snug">
          {publication.title}
        </h3>
        <p className="mt-2">
          {publication.authors.split(", ").map((author, i) => (
            <span key={author}>
              {i > 0 && ", "}
              {author === DATA.name ? <strong>{author}</strong> : author}
            </span>
          ))}
        </p>
        <p className="text-muted-foreground">
          {publication.journal}, {publication.year}
        </p>
        <p className="mt-3 max-w-[65ch]">{publication.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {publication.links.map((link) => (
            <LinkPill
              key={link.type}
              href={link.href}
              icon={link.icon}
              label={link.type}
              about={publication.title}
            />
          ))}
        </div>
      </article>
    </li>
  );
}

function Contact() {
  const { GitHub, LinkedIn, Email } = DATA.contact.social;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mt-24 overflow-hidden bg-land lg:mt-32"
    >
      <MapBackdrop viewBox="560 90 1040 420" labels={false} />
      <div className="shell relative py-16 sm:py-24">
        <div className="max-w-xl rounded-3xl bg-card p-7 shadow-float sm:p-9">
          <SectionHeading id="contact-heading">Get in touch</SectionHeading>
          <p className="mt-3 text-lg">
            Please feel free to reach out to me via{" "}
            <a href={LinkedIn.url} {...external} className="text-link">
              LinkedIn
            </a>{" "}
            or{" "}
            <a href={Email.url} className="text-link">
              Email
            </a>{" "}
            if you have any questions or just want to chat.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={Email.url} className={buttonVariants()}>
              <Email.icon className="size-5" />
              {DATA.contact.email}
            </a>
            <a href={GitHub.url} {...external} className={buttonVariants({ variant: "outline" })}>
              <GitHub.icon className="size-5" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
