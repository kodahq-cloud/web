"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  LuCircleCheck,
  LuChevronLeft,
  LuChevronRight,
  LuFlaskConical,
  LuLayers,
  LuMaximize2,
  LuSend,
  LuServer,
  LuSlidersVertical,
  LuX,
} from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";

const TAB_ICONS = [LuSend, LuFlaskConical, LuServer, LuLayers, LuSlidersVertical];

export function ProductShowcase() {
  const { t } = useLanguage();
  const s = t.home.showcase;
  const items = s.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = items[activeIndex] ?? items[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handlePrev, handleNext]);

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="scroll-mt-20 border-b border-blue-100 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {s.badge}
          </span>
          <h2
            id="showcase-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {s.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{s.subtitle}</p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label={s.title}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
        >
          {items.map((item, idx) => {
            const Icon = TAB_ICONS[idx] ?? LuSend;
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-blue-600/20"
                    : "border border-blue-100 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50/70 hover:text-blue-700"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Active Screenshot Display */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-blue-200/80 bg-linear-to-b from-slate-900 to-slate-950 shadow-2xl shadow-blue-950/15">
          {/* Top Window Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            </div>
            <span className="truncate font-mono text-xs font-medium text-slate-300">
              Koda API — {current.tab}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-micro font-medium text-slate-200 transition hover:border-blue-500 hover:text-white"
            >
              <LuMaximize2 className="h-3 w-3" />
              <span className="hidden sm:inline">{s.zoomHint}</span>
            </button>
          </div>

          {/* Screenshot Image Container */}
          <div className="relative flex items-center justify-center bg-slate-950 p-2 sm:p-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={s.previousShot}
              className="absolute left-3 z-10 hidden h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 shadow-lg backdrop-blur-sm transition hover:border-blue-500 hover:bg-primary hover:text-white sm:inline-flex"
            >
              <LuChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-800 bg-slate-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Image
                src={current.image}
                alt={current.title}
                width={1600}
                height={900}
                className="mx-auto max-h-[540px] w-full object-contain transition duration-300 group-hover:scale-[1.01]"
              />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={s.nextShot}
              className="absolute right-3 z-10 hidden h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 shadow-lg backdrop-blur-sm transition hover:border-blue-500 hover:bg-primary hover:text-white sm:inline-flex"
            >
              <LuChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption & Highlights Bar */}
          <div className="flex flex-col justify-between gap-4 border-t border-slate-800 bg-slate-900/95 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-white sm:text-lg">{current.title}</h3>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {current.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {current.highlights.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300"
                >
                  <LuCircleCheck className="h-3.5 w-3.5 text-blue-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Prev/Next Controls */}
        <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={s.previousShot}
            className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            <LuChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>
          <span className="text-xs font-medium text-slate-500">
            {activeIndex + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label={s.nextShot}
            className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            <span>Next</span>
            <LuChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{current.title}</p>
                <p className="truncate text-xs text-slate-400">{current.tab}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={s.previousShot}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition hover:border-blue-500 hover:text-white"
                >
                  <LuChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={s.nextShot}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition hover:border-blue-500 hover:text-white"
                >
                  <LuChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label={s.closeLightbox}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition hover:border-red-500 hover:text-white"
                >
                  <LuX className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-950 p-2 sm:p-4">
              <Image
                src={current.image}
                alt={current.title}
                width={1920}
                height={1080}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
