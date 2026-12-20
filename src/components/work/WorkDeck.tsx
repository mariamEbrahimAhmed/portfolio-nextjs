"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSound } from "@/components/providers/SoundProvider";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cx } from "@/lib/cx";
import { workProjects } from "./data";
import WorkCard from "./WorkCard";
import styles from "./work.module.css";

/**
 * The project cards as a stacked deck, on every screen size. Drag or tap the top card
 * to send it to the back; the dots and the left/right arrow keys move through it too.
 * Reduced motion: same deck, changes without animation.
 */
export default function WorkDeck() {
  const t = useTranslations("Work");
  const reduced = useReducedMotion();
  const { play } = useSound();
  // Card indices from the top of the deck down
  const [order, setOrder] = useState(() => workProjects.map((_, i) => i));

  const sendTopToBack = () => {
    play("press");
    setOrder((o) => [...o.slice(1), o[0]]);
  };
  const bringBackToTop = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  const bringToTop = (i: number) => setOrder((o) => [i, ...o.filter((c) => c !== i)]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      sendTopToBack();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      bringBackToTop();
    }
  }

  return (
    <div className={styles.root}>
      <div
        role="group"
        aria-label={t("deckLabel")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mx-auto grid max-w-[440px] pb-8 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink"
      >
        {/* Always all cards, in order, so screen readers read them the same whatever card is on top */}
        {workProjects.map((project, i) => (
          <WorkCard
            key={project.key}
            project={project}
            depth={order.indexOf(i)}
            reduced={reduced}
            onSendBack={sendTopToBack}
          />
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-2">
        {workProjects.map((project, i) => (
          <button
            key={project.key}
            type="button"
            onClick={() => bringToTop(i)}
            aria-label={t("showCard", { title: t(`items.${project.key}.title`) })}
            aria-current={order[0] === i ? "true" : undefined}
            className={cx(
              "size-2.5 cursor-pointer rounded-full border-[1.5px] border-ink",
              order[0] === i ? "bg-ink" : "bg-transparent",
            )}
          />
        ))}
      </div>
    </div>
  );
}
