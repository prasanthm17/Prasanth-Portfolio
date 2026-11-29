"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Screen, ScreenGroup } from "@/app/data/velora";

const allScreens = (groups: ScreenGroup[]): Screen[] => groups.flatMap((group) => group.screens);

export function ScreenGallery({ groups }: { groups: ScreenGroup[] }) {
  const screens = allScreens(groups);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + delta + screens.length) % screens.length;
      });
    },
    [screens.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : screens[openIndex];

  return (
    <>
      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-28">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border/70 pb-3">
              <h3 className="text-lg font-semibold tracking-[-0.03em] text-text">{group.title}</h3>
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
                {group.screens.length} screens
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{group.description}</p>

            <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.screens.map((screen) => {
                const index = screens.findIndex((item) => item.slug === screen.slug);
                return (
                  <li key={screen.slug}>
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setOpenIndex(index);
                      }}
                      className="group block w-full text-left focus-visible:outline-none"
                    >
                      <span className="block overflow-hidden rounded-2xl border border-border bg-elevated transition group-hover:-translate-y-1 group-hover:border-text/20 group-hover:shadow-soft group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-bg">
                        <Image
                          src={`/velora/${screen.slug}.webp`}
                          alt={`${screen.title} — ${screen.note}`}
                          width={screen.width}
                          height={screen.height}
                          loading="lazy"
                          sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
                          className="h-auto w-full"
                        />
                      </span>
                      <span className="mt-2.5 block">
                        <span className="block text-[13px] font-medium leading-5 text-text">{screen.title}</span>
                        <span className="mt-0.5 block text-[11.5px] leading-4 text-muted">{screen.note}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {active && mounted
        ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title} — ${active.note}`}
          className="fixed inset-0 z-[100] flex flex-col bg-bg"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-text">{active.title}</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{active.note}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screen"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:border-text/30"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screen"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:border-text/30"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close screen preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-text bg-text text-bg transition hover:opacity-90"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 p-4 sm:p-6">
            <div className="relative mx-auto h-full w-full max-w-[520px]">
              <Image
                src={`/velora/${active.slug}.webp`}
                alt={`${active.title} — ${active.note}`}
                fill
                sizes="(min-width: 640px) 520px, 92vw"
                className="rounded-2xl border border-border object-contain shadow-soft"
                priority
              />
            </div>
          </div>

          <p className="border-t border-border/70 px-4 py-3 text-center text-xs text-muted sm:px-6">
            {openIndex! + 1} of {screens.length} · Use the arrow keys to move between screens
          </p>
        </div>,
        document.body,
        )
        : null}
    </>
  );
}
