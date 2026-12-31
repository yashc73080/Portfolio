import { FileText, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn, slugify } from "@/lib/utils";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Who I am in two sentences: large portrait on computers, small one on phones. */
export function Hero() {
  const { GitHub, LinkedIn, Email } = DATA.contact.social;
  const actions = [
    { label: "Resume", href: DATA.resumeUrl, icon: FileText },
    { label: "GitHub", href: GitHub.url, icon: GitHub.icon },
    { label: "LinkedIn", href: LinkedIn.url, icon: LinkedIn.icon },
    { label: "Email", href: Email.url, icon: Email.icon },
  ];

  return (
    <section id="top" aria-label="Introduction" className="shell pt-10 sm:pt-16 lg:pt-[4.5rem]">
      <div className="items-center gap-x-10 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <div className="flex items-center gap-[0.22em] text-[clamp(2.25rem,11.2vw,5rem)] lg:text-[clamp(3.75rem,6vw,5.25rem)]">
            <h1 className="whitespace-nowrap font-black leading-none tracking-[-0.035em]">
              Hi, I&apos;m {DATA.name.split(" ")[0]}
              <span aria-hidden="true" className="ml-[0.2em] max-lg:hidden">
                👋
              </span>
            </h1>
            <div className="relative shrink-0 lg:hidden">
              <Portrait className="size-[1.12em]" />
              <span
                aria-hidden="true"
                className="absolute -bottom-[0.1em] -right-[0.35em] text-[0.44em] leading-none"
              >
                👋
              </span>
            </div>
          </div>

          <div className="intro mt-5 space-y-[0.6em] text-[clamp(1.5rem,1.05rem+2.4vw,2.5rem)] font-semibold leading-[1.3] tracking-[-0.022em] lg:mt-6 lg:text-[clamp(1.625rem,2.6vw,2.25rem)]">
            {DATA.intro.map((sentence) => (
              <p key={sentence[0].text} className="text-balance">
                {sentence.map(({ text, company, shortName }, i) => (
                  <span key={company}>
                    {/* A hyphenated word stays on one line. */}
                    {text.split(" ").map((word) =>
                      word.includes("-") ? (
                        <span key={word} className="whitespace-nowrap">
                          {word}{" "}
                        </span>
                      ) : (
                        `${word} `
                      ),
                    )}
                    <Employer company={company} name={shortName} />
                    {i === sentence.length - 1 ? "." : " "}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
        <Portrait className="size-80 max-lg:hidden" />
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-6 lg:mt-11">
        <ul className="flex flex-wrap gap-2.5">
          {actions.map(({ label, href, icon: Icon }, i) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("mailto:") ? {} : external)}
                className={buttonVariants({ variant: i === 0 ? "default" : "outline" })}
              >
                <Icon className="size-[1.125rem]" />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-1.5 leading-snug text-muted-foreground [&_svg]:mt-[0.1em] [&_svg]:size-[1.125rem] [&_svg]:shrink-0">
          {DATA.education.map(({ school, degree }) => (
            <li key={school} className="flex gap-2.5">
              <GraduationCap aria-hidden="true" />
              {degree}
            </li>
          ))}
          <li className="flex gap-2.5">
            <MapPin aria-hidden="true" />
            <a href={DATA.locationLink} {...external} className="hover:text-primary">
              {DATA.location}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Portrait({ className }: { className: string }) {
  return (
    <Image
      src={DATA.avatarUrl}
      alt={DATA.name}
      width={512}
      height={512}
      priority
      className={cn("rounded-full", className)}
    />
  );
}

/** A logo and name inside a sentence. It links to the job, and hovering shows the role. */
function Employer({ company, name }: { company: string; name: string }) {
  const job = DATA.work.find((entry) => entry.company === company);
  if (!job) throw new Error(`The intro mentions "${company}", which is not in DATA.work.`);

  // The logo and the first word stay together when the line wraps.
  const [first, ...rest] = name.split(" ");
  return (
    <a href={`#work-${slugify(company)}`} className="intro-link group">
      <span className="whitespace-nowrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={job.logoUrl}
          alt=""
          width={56}
          height={56}
          className="mr-[0.2em] inline-block size-[0.98em] rounded-full bg-white object-cover align-[-0.16em] ring-1 ring-foreground/10"
        />
        {first}
      </span>
      {rest.length > 0 && ` ${rest.join(" ")}`}
      <span
        aria-hidden="true"
        className="intro-role pointer-events-none absolute right-0 top-full z-10 mt-1.5 whitespace-nowrap rounded-lg bg-foreground px-3 py-2 text-base font-semibold leading-snug tracking-normal text-background"
      >
        {job.title}
        <br />
        <span className="font-normal">
          {job.end === "Present" ? `Since ${job.start}` : `${job.start} to ${job.end}`}
        </span>
      </span>
    </a>
  );
}
