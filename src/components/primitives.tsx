import { cn } from "@/lib/utils";

/** Heading beside the content on wide screens, above it on narrow ones. */
export function Section({
  id,
  title,
  lede,
  children,
}: {
  id: string;
  title: string;
  lede?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="shell grid gap-x-16 gap-y-7 pt-20 lg:grid-cols-[250px_minmax(0,1fr)] lg:pt-28"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading id={`${id}-heading`}>{title}</SectionHeading>
        {lede && <p className="mt-3 text-muted-foreground">{lede}</p>}
      </div>
      <div>{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="text-balance text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-4xl"
    >
      {children}
    </h2>
  );
}

/** Links to a website, repo or paper. `about` tells screen readers what for. */
export function LinkPill({
  href,
  icon,
  label,
  about,
}: {
  href: string;
  icon?: React.ReactNode;
  label: string;
  about: string;
}) {
  const external = !href.startsWith("#");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="inline-flex h-9 items-center gap-2 rounded-full border bg-card px-3.5 text-[0.9375rem] font-semibold transition-colors hover:border-primary hover:text-primary"
    >
      {icon}
      {label}
      <span className="sr-only"> for {about}</span>
    </a>
  );
}

export function Logo({ src, className }: { src: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={56}
      height={56}
      loading="lazy"
      className={cn(
        "size-11 shrink-0 rounded-full sm:size-14 border-[3px] border-white bg-white object-contain shadow-float",
        className,
      )}
    />
  );
}
