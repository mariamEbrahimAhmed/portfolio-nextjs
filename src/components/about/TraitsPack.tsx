"use client";

import { useTranslations } from "next-intl";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useSound } from "@/components/providers/SoundProvider";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { useTimers } from "@/hooks/useTimers";
import { cx } from "@/lib/cx";
import { type Trait, traits } from "./data";
import {
  BOARD_H,
  clampCenter,
  FLY_MS,
  PACK,
  PACK_MOBILE,
  type Placed,
  scatter,
  SHAKE_MS,
  SPRING,
  STAGGER_MS,
  startState,
  STICKER,
} from "./layout";
import PackButton from "./PackButton";
import TraitSticker, { StickerTape } from "./TraitSticker";
import { useStickerDrag } from "./useStickerDrag";

/**
 * "About me" sticker pack: opens when it scrolls into view (or on click) and scatters
 * trait stickers around it. Desktop: drag, double-click / long-press to flip. Touch and
 * narrow screens: a 2-column grid, tap to flip. Reduced motion: no shake, flying or flip animation.
 * Sizes, timings and layout math: ./layout.ts. Dragging: ./useStickerDrag.ts.
 */
export default function TraitsPack() {
  const t = useTranslations("Traits");
  const desktop = useMediaQuery("(pointer: fine) and (min-width: 900px)");
  const reduced = useReducedMotion();
  const { play } = useSound();
  const timers = useTimers();

  const [open, setOpen] = useState(false);
  const [placed, setPlaced] = useState<Placed[]>(startState);
  const [shaking, setShaking] = useState(false);
  const [board, setBoard] = useState({ w: 0, h: BOARD_H });

  const root = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const flip = (i: number) => setPlaced((all) => all.map((s, j) => (j === i ? { ...s, flipped: !s.flipped } : s)));
  const drag = useStickerDrag({ enabled: desktop && open, board, placed, setPlaced, timers, onLongPress: flip });

  // Board size, for clamping and landing spots (desktop only)
  useEffect(() => {
    const el = boardRef.current;
    if (!desktop || !el) return;
    const observer = new ResizeObserver(([entry]) =>
      setBoard({ w: entry.contentRect.width, h: entry.contentRect.height }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [desktop]);

  // Ignore clicks on the pack until the current open/close animation has finished
  const busy = useRef(false);

  function setPackOpen(next: boolean) {
    if (busy.current) return;
    if (!reduced) {
      busy.current = true;
      timers.later(() => (busy.current = false), (next ? SHAKE_MS : 0) + FLY_MS + (traits.length - 1) * STAGGER_MS);
    }
    if (next) {
      const el = boardRef.current;
      setPlaced(scatter(el?.clientWidth ?? board.w, el?.clientHeight ?? board.h));
      play("press");
      if (!reduced) {
        setShaking(true);
        timers.later(() => setShaking(false), SHAKE_MS);
      }
    } else {
      setPlaced((all) => all.map((s) => ({ ...s, flipped: false })));
    }
    setOpen(next);
  }

  // Open once, the first time the section scrolls into view
  const openOnView = useEffectEvent(() => setPackOpen(true));
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        openOnView();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePack = () => setPackOpen(!open);

  // Enter / Space flips; arrow keys move the sticker (desktop, pack open)
  function onStickerKey(e: React.KeyboardEvent, i: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip(i);
    } else if (drag.nudge(i, e.key)) {
      e.preventDefault();
    }
  }

  // A small handwritten note telling visitors the stickers can be clicked; shown once the pack is open
  const hint = (text: string) => (
    <p
      aria-hidden={!open}
      className={cx(
        "-rotate-2 rounded-chip border-2 border-dashed border-ink/40 px-4 py-2 font-display text-base font-bold text-ink transition-opacity duration-500",
        open ? "opacity-100 delay-700" : "opacity-0",
      )}
    >
      {text}
    </p>
  );

  const label = (trait: Trait) => `${t(`items.${trait.key}.title`)}: ${t(`items.${trait.key}.proof`)}`;

  return (
    <div ref={root}>
      {/* Screen readers and search engines get the plain list */}
      <ul className="sr-only">
        {traits.map((trait) => (
          <li key={trait.key}>{label(trait)}</li>
        ))}
      </ul>

      {desktop ? (
        <div
          ref={boardRef}
          className="relative overflow-hidden rounded-button bg-paper"
          style={{
            height: BOARD_H,
            backgroundImage: "radial-gradient(var(--paper-dot) 1.2px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="absolute top-1/2 left-1/2 z-30" style={{ marginLeft: -PACK.w / 2, marginTop: -PACK.h / 2 }}>
            <PackButton open={open} shaking={shaking} size={PACK} onToggle={togglePack} />
          </div>

          <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2">{hint(t("hint.desktop"))}</div>

          {traits.map((trait, i) => {
            const s = placed[i];
            const lifted = drag.dragging === i;
            const center = open
              ? clampCenter(s.x * board.w, s.y * board.h, board.w, board.h)
              : { x: board.w / 2, y: board.h / 2 };
            const flyDelay = open ? (reduced ? 0 : SHAKE_MS) + i * STAGGER_MS : i * STAGGER_MS;
            const transform = open
              ? `translate(${center.x - STICKER.w / 2}px, ${center.y - STICKER.h / 2}px) rotate(${lifted ? 0 : s.tilt}deg) scale(${lifted ? 1.05 : 1})`
              : `translate(${center.x - STICKER.w / 2}px, ${center.y - STICKER.h / 2}px) scale(0.3)`;
            return (
              <div
                key={trait.key}
                role="button"
                tabIndex={open ? 0 : -1}
                inert={!open}
                aria-label={label(trait)}
                {...drag.handlers(i)}
                onDoubleClick={() => flip(i)}
                onKeyDown={(e) => onStickerKey(e, i)}
                className={cx(
                  "absolute top-0 left-0 cursor-grab touch-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  lifted && "cursor-grabbing",
                )}
                style={{
                  width: STICKER.w,
                  height: STICKER.h,
                  zIndex: lifted ? 100 : s.z,
                  opacity: open ? 1 : 0,
                  transform,
                  transition:
                    reduced || lifted
                      ? "none"
                      : `transform ${FLY_MS}ms ${SPRING} ${flyDelay}ms, opacity 200ms ${open ? flyDelay : flyDelay + FLY_MS - 200}ms`,
                }}
              >
                <StickerTape
                  style={{
                    transform: `scale(${open ? 1 : 0})`,
                    transition: reduced ? "none" : `transform 220ms ${SPRING} ${open ? flyDelay + FLY_MS - 120 : 0}ms`,
                  }}
                />
                <TraitSticker trait={trait} flipped={s.flipped} lifted={lifted} reduced={reduced} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8">
          <PackButton open={open} shaking={shaking} size={PACK_MOBILE} onToggle={togglePack} />
          {hint(t("hint.mobile"))}
          {open && (
            <ul className="grid w-full max-w-[520px] grid-cols-2 gap-x-4 gap-y-6">
              {traits.map((trait, i) => (
                <li
                  key={trait.key}
                  className="motion-safe:animate-pop-in"
                  style={{ animationDelay: `${(reduced ? 0 : SHAKE_MS) + i * STAGGER_MS}ms` }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={label(trait)}
                    onClick={() => flip(i)}
                    onKeyDown={(e) => onStickerKey(e, i)}
                    className="relative w-full select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    style={{ height: STICKER.h, rotate: `${i % 2 === 0 ? -2 : 2}deg` }}
                  >
                    <StickerTape />
                    <TraitSticker trait={trait} flipped={placed[i].flipped} reduced={reduced} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
