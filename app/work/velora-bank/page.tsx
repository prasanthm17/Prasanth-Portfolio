import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Layers, MoveRight } from "lucide-react";
import {
  experienceBlocks,
  nextSteps,
  palette,
  patterns,
  screenGroups,
  transferFlow,
  typeSamples,
  veloraProject,
  veloraSections
} from "@/app/data/velora";
import { PageTransition } from "@/components/page-transition";
import { ScreenGallery } from "@/components/screen-gallery";
import { SiteNav } from "@/components/site-nav";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/tag";

const TITLE = "Velora Bank – Mobile Banking UX/UI Concept | Prasanth M";
const DESCRIPTION =
  "A mobile banking concept exploring clarity and confidence across transfers, card controls and spending insight — with the full screen library and interface language documented.";
const HERO_IMAGE = "/velora/og.jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work/velora-bank" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: "/work/velora-bank",
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "Velora Bank mobile app screens" }]
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE]
  }
};

const sectionById = new Map(veloraSections.map((section) => [section.id, section]));

function SectionHeading({ id }: { id: string }) {
  const section = sectionById.get(id);
  if (!section) return null;
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{section.number}</p>
      <h2 className="mt-2 text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-text">
        {section.title}
      </h2>
      <p className="mt-3 text-[clamp(1.15rem,2vw,1.6rem)] font-medium leading-[1.2] tracking-[-0.03em] text-text">
        {section.lede}
      </p>
      {section.body?.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-sm leading-7 text-muted md:text-[15px] md:leading-8">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 max-w-3xl rounded-2xl border border-dashed border-border bg-surface/60 px-4 py-3 text-[12.5px] leading-6 text-muted">
      {children}
    </p>
  );
}

export default function VeloraCaseStudyPage() {
  return (
    <PageTransition>
      <main id="top" className="relative z-10 overflow-x-clip pt-20 md:pt-24">
        <SiteNav />

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 py-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <ArrowLeft size={15} aria-hidden="true" /> Back to portfolio
            </Link>
            <p className="text-[10.5px] uppercase tracking-[0.24em] text-muted">{veloraProject.eyebrow}</p>
          </div>
        </div>

        {/* Hero */}
        <header className="mx-auto max-w-[1440px] px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-14 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="border-text/20 text-text">UX / UI design</Tag>
                  <Tag>Mobile banking</Tag>
                  <Tag>End-to-end concept</Tag>
                </div>
                <h1 className="mt-6 text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-text">
                  Money, made
                  <br />
                  more human.
                </h1>
                <p className="mt-5 max-w-xl text-[clamp(1.05rem,1.8vw,1.35rem)] leading-[1.35] text-text/85">
                  {veloraProject.subtitle}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#screens"
                    className="inline-flex items-center gap-2 rounded-full border border-transparent bg-text px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-bg transition hover:-translate-y-0.5"
                  >
                    Explore the screens <MoveRight size={15} aria-hidden="true" />
                  </a>
                  <a
                    href="#flow"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-text transition hover:-translate-y-0.5 hover:border-text/25"
                  >
                    See a key flow <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-accentSoft px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                  <Layers size={13} aria-hidden="true" />
                  {veloraProject.badge}
                </p>
              </div>

              <div className="grid grid-cols-3 items-end gap-3 sm:gap-4">
                {[
                  { slug: "splash-screen", classes: "translate-y-4" },
                  { slug: "send-money", classes: "-translate-y-2" },
                  { slug: "card-controls", classes: "translate-y-6" }
                ].map(({ slug, classes }) => (
                  <div
                    key={slug}
                    className={`overflow-hidden rounded-[1.25rem] border border-border bg-elevated shadow-soft ${classes}`}
                  >
                    <Image
                      src={`/velora/${slug}.webp`}
                      alt=""
                      width={590}
                      height={1044}
                      priority={slug === "send-money"}
                      sizes="(min-width: 1024px) 220px, 30vw"
                      className="h-auto w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border/70 pt-6 sm:grid-cols-4">
              {veloraProject.meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">{item.label}</dt>
                  <dd className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-text">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </header>

        {/* Body */}
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[220px_1fr] lg:gap-14 lg:px-8">
          <nav aria-label="Case study sections" className="hidden lg:block">
            <div className="sticky top-28 space-y-2 border-t border-border/70 pt-5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted">Contents</p>
              <ol className="mt-3 space-y-1">
                {veloraSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2 rounded-lg px-2 py-1.5 text-[12.5px] leading-5 text-muted transition hover:bg-surface hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                    >
                      <span className="tabular-nums text-[10px] tracking-[0.1em] text-border group-hover:text-muted">
                        {section.number}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0">
            {/* Overview */}
            <article id="overview" className="scroll-mt-28 border-t border-border/70 py-10 first:border-t-0 first:pt-0 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">00</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="overview" />
                  <dl className="mt-7 grid gap-4 sm:grid-cols-3">
                    {veloraProject.glance.map((item) => (
                      <div key={item.label} className="rounded-2xl border border-border bg-surface p-4">
                        <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">{item.label}</dt>
                        <dd className="mt-2 text-[15px] font-semibold leading-snug tracking-[-0.02em] text-text">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </article>

            {/* Challenge */}
            <article id="challenge" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">01</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="challenge" />
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {sectionById.get("challenge")?.bullets?.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
                        <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                        <span className="text-[13.5px] leading-6 text-text">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* Approach */}
            <article id="approach" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">02</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="approach" />
                  <ol className="mt-7 grid gap-4 md:grid-cols-3">
                    {sectionById.get("approach")?.steps?.map((step) => (
                      <li key={step.number} className="rounded-2xl border border-border bg-surface p-5">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-accent">{step.number}</span>
                        <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.02em] text-text">{step.title}</h3>
                        <p className="mt-2 text-[13px] leading-6 text-muted">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <Note>{sectionById.get("approach")?.note}</Note>
                </div>
              </div>
            </article>

            {/* Flow */}
            <article id="flow" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">03</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="flow" />

                  <ol className="mt-7 grid gap-3 sm:grid-cols-2">
                    {transferFlow.map((screen, index) => (
                      <li key={screen.slug} className="flex gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-text text-[11px] font-semibold text-bg">
                          {index + 1}
                        </span>
                        <span>
                          <span className="block text-[13.5px] font-semibold text-text">{screen.title}</span>
                          <span className="mt-0.5 block text-[12.5px] leading-6 text-muted">{screen.note}</span>
                        </span>
                      </li>
                    ))}
                  </ol>

                  <div
                    role="group"
                    aria-label="Transfer flow screens — scroll horizontally"
                    tabIndex={0}
                    className="-mx-4 mt-8 overflow-x-auto px-4 pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:mx-0 sm:px-0"
                  >
                    <div className="flex gap-4">
                      {transferFlow.map((screen) => (
                        <figure key={screen.slug} className="w-[46%] shrink-0 sm:w-[30%] lg:w-[19%]">
                          <div className="overflow-hidden rounded-xl border border-border bg-elevated">
                            <Image
                              src={`/velora/${screen.slug}.webp`}
                              alt={`${screen.title} screen`}
                              width={screen.width}
                              height={screen.height}
                              sizes="(min-width: 1024px) 190px, 45vw"
                              className="h-auto w-full"
                            />
                          </div>
                          <figcaption className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted">
                            {screen.title}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                  <Note>{sectionById.get("flow")?.note}</Note>
                </div>
              </div>
            </article>

            {/* Experience */}
            <article id="experience" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">04</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="experience" />
                  <div className="mt-7 space-y-4">
                    {experienceBlocks.map((block, index) => (
                      <div
                        key={block.title}
                        className={`grid items-center gap-5 rounded-3xl border border-border bg-surface p-4 sm:p-5 md:grid-cols-[1fr_200px] ${
                          index % 2 === 1 ? "md:grid-cols-[200px_1fr]" : ""
                        }`}
                      >
                        <div className={index % 2 === 1 ? "md:order-2" : ""}>
                          <p className="text-[10.5px] uppercase tracking-[0.2em] text-accent">{block.eyebrow}</p>
                          <h3 className="mt-2 text-[clamp(1.1rem,1.8vw,1.4rem)] font-semibold leading-tight tracking-[-0.03em] text-text">
                            {block.title}
                          </h3>
                          <p className="mt-2 text-[13.5px] leading-7 text-muted">{block.text}</p>
                        </div>
                        <div
                          className={`overflow-hidden rounded-2xl border border-border bg-elevated ${
                            index % 2 === 1 ? "md:order-1" : ""
                          }`}
                        >
                          <Image
                            src={`/velora/${block.image}.webp`}
                            alt={`${block.title} screen`}
                            width={590}
                            height={1044}
                            sizes="200px"
                            className="h-auto w-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Screen library */}
            <article id="screens" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">05</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="screens" />
                  <div className="mt-7">
                    <ScreenGallery groups={screenGroups} />
                  </div>
                  <Note>{sectionById.get("screens")?.note}</Note>
                </div>
              </div>
            </article>

            {/* Interface language */}
            <article id="language" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">06</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="language" />

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border bg-surface p-5">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Color palette</p>
                      <ul className="mt-4 space-y-3">
                        {palette.map((swatch) => (
                          <li key={swatch.name} className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 shrink-0 rounded-lg border border-border"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span className="min-w-0">
                              <span className="block text-[13px] font-medium text-text">
                                {swatch.name} · {swatch.hex}
                              </span>
                              <span className="block text-[11.5px] text-muted">{swatch.note}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-border bg-surface p-5">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Type & reusable patterns</p>
                      <div className="mt-4 space-y-3">
                        {typeSamples.map((sample) => (
                          <div key={sample.role} className="border-b border-border/70 pb-3 last:border-b-0 last:pb-0">
                            <p className="text-[10.5px] uppercase tracking-[0.16em] text-muted">{sample.role}</p>
                            <p
                              className={
                                sample.role === "Display"
                                  ? "mt-1 text-2xl font-semibold tracking-[-0.04em] text-text"
                                  : sample.role === "Screen title"
                                    ? "mt-1 text-lg font-semibold tracking-[-0.02em] text-text"
                                    : "mt-1 text-[13px] text-muted"
                              }
                            >
                              {sample.text}
                            </p>
                          </div>
                        ))}
                      </div>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {patterns.map((pattern) => (
                          <li key={pattern}>
                            <Tag>{pattern}</Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Note>{sectionById.get("language")?.note}</Note>
                </div>
              </div>
            </article>

            {/* Reflection */}
            <article id="reflection" className="scroll-mt-28 border-t border-border/70 py-10 md:py-12">
              <div className="grid gap-6 md:grid-cols-[92px_1fr] md:gap-10">
                <div className="flex items-center gap-3 md:block">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">07</p>
                  <span className="hidden h-px w-10 bg-border md:mt-3 md:block" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <SectionHeading id="reflection" />
                  <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                    {nextSteps.map((step, index) => (
                      <li key={step.title} className="rounded-2xl border border-border bg-surface p-5">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-2 text-[14.5px] font-semibold tracking-[-0.02em] text-text">{step.title}</h3>
                        <p className="mt-1.5 text-[13px] leading-6 text-muted">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                  <Note>{sectionById.get("reflection")?.note}</Note>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Footer CTA */}
        <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-border bg-text px-6 py-10 text-bg sm:px-10 md:py-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-[10.5px] uppercase tracking-[0.24em] text-bg/70">{veloraProject.name}</p>
                <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-tight tracking-[-0.04em]">
                  Mobile banking concept · End-to-end UX / UI
                </h2>
                <p className="mt-3 text-sm leading-7 text-bg/75">
                  23 screens across welcome, payments, cards, insight and account protection.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#top"
                  className="inline-flex items-center gap-2 rounded-full border border-transparent bg-bg px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-text transition hover:-translate-y-0.5"
                >
                  Back to top
                </a>
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 rounded-full border border-bg/30 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-bg transition hover:-translate-y-0.5 hover:border-bg/60"
                >
                  More work <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
