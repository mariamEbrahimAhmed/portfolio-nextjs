"use client";

import {
  animate,
  motion,
  type PanInfo,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { cx } from "@/lib/cx";
import {
  DECK_OFFSET_PX,
  deckRotations,
  type WorkProject,
} from "./data";
import styles from "./work.module.css";

const SWIPE_PX = 70;
const SPRING_EASE = [0.2, 1.2, 0.4, 1] as const;

type Props = {
  project: WorkProject;
  /** position in the deck, 0 = top card */
  depth: number;
  reduced: boolean;
  onSendBack: () => void;
};

/** One project card in the deck. All cards share one grid cell; the top one can be dragged or tapped to the back. */
export default function WorkCard({
  project,
  depth,
  reduced,
  onSendBack,
}: Props) {
  const t = useTranslations("Work");
  const x = useMotionValue(0);
  const swipeRotate = useTransform(x, [-200, 200], [-12, 12]);
  // A drag that springs back must not also count as a tap
  const dragged = useRef(false);
  const top = depth === 0;
  const shown = Math.min(depth, deckRotations.length - 1);

  // Past 70px it flies out and goes to the back, otherwise it springs back
  async function onDragEnd(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > SWIPE_PX) {
      if (!reduced)
        await animate(x, Math.sign(info.offset.x) * 600, { duration: 0.22 });
      onSendBack();
      x.set(0);
    } else {
      animate(
        x,
        0,
        reduced
          ? { duration: 0 }
          : { type: "spring", stiffness: 500, damping: 30 },
      );
    }
  }

  const id = `work-${project.key}`;
  const tags = t.raw(`items.${project.key}.tags`) as string[];

  return (
    <motion.article
      aria-labelledby={id}
      className={cx(
        styles.card,
        "flex flex-col",
        top && "cursor-grab select-none active:cursor-grabbing",
      )}
      style={{
        // Card color mixed into the base; both are set once in work.module.css
        background: `color-mix(in srgb, ${project.color} var(--work-strength), var(--work-base))`,
        gridArea: "1 / 1",
        zIndex: 10 - depth,
        x,
        rotate: swipeRotate,
        touchAction: "pan-y",
      }}
      animate={{ y: shown * DECK_OFFSET_PX, rotateZ: deckRotations[shown] }}
      transition={
        reduced ? { duration: 0 } : { duration: 0.6, ease: SPRING_EASE }
      }
      drag={top ? "x" : false}
      onPointerDown={() => (dragged.current = false)}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={top ? onDragEnd : undefined}
      onTap={top ? () => !dragged.current && onSendBack() : undefined}
    >
      {/* Only the top card shows its content; the ones below are blank paper (still read by screen readers) */}
      <div
        className={cx(
          "flex flex-1 flex-col gap-3 transition-opacity duration-300",
          !top && "opacity-0",
        )}
      >
        <div className={styles.picture}>
          {/* A plain <img>, not next/image, so the SVG's own animation keeps running */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </div>
        <h3
          id={id}
          className="font-display text-xl leading-tight font-extrabold"
        >
          {t(`items.${project.key}.title`)}
        </h3>
        <p className="-mt-1.5 text-[13px] font-medium">
          {t(`items.${project.key}.subtitle`)}
        </p>
        <p className="text-[13px] leading-relaxed">
          {t(`items.${project.key}.text`)}
        </p>
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className={cx(styles.tag, "px-2.5 py-0.5 text-xs font-semibold")}
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
