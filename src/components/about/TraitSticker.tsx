import { useTranslations } from "next-intl";
import { cx } from "@/lib/cx";
import type { Trait } from "./data";
import { FLIP_MS } from "./layout";
import styles from "./stickers.module.css";

type TraitStickerProps = {
  trait: Trait;
  flipped: boolean;
  /** being dragged: the shadow drops further away */
  lifted?: boolean;
  reduced: boolean;
};

const face: React.CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

/** One trait sticker: a 3D flipper (front: icon + title, back: proof) over a separate ink shadow.
 *  Fills its parent, which sets the size and position. */
export default function TraitSticker({ trait, flipped, lifted = false, reduced }: TraitStickerProps) {
  const t = useTranslations("Traits");
  const Icon = trait.icon;

  return (
    <div className={cx("absolute inset-0", styles.sticker)}>
      <div
        aria-hidden="true"
        className={cx("absolute inset-0 bg-shadow-ink", styles.shadow)}
        style={{
          transform: lifted ? "translate(9px, 11px)" : "translate(var(--shadow-rest), var(--shadow-rest))",
          transition: reduced ? "none" : "transform 150ms",
        }}
      />
      <div
        className="relative size-full"
        style={{
          transform: `perspective(700px) rotateY(${flipped ? 180 : 0}deg)`,
          transformStyle: "preserve-3d",
          WebkitTransformStyle: "preserve-3d",
          transition: reduced ? "none" : `transform ${FLIP_MS}ms ease`,
        }}
      >
        <div
          className={cx(
            "absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center font-display text-base leading-tight font-bold text-sticker-ink min-[900px]:px-5",
            styles.face,
          )}
          style={{ ...face, transform: "rotateY(0deg) translateZ(1px)" }}
        >
          <Icon size={24} />
          {t(`items.${trait.key}.title`)}
        </div>
        <div
          className={cx(
            "absolute inset-0 flex flex-col items-center justify-center gap-1 px-3 text-center text-xs leading-snug text-sticker-ink min-[900px]:px-6 min-[900px]:text-[15px]",
            styles.face,
          )}
          style={{ ...face, transform: "rotateY(180deg) translateZ(1px)" }}
        >
          {t(`items.${trait.key}.proof`)}
        </div>
      </div>
    </div>
  );
}

/** Washi tape across the top of a sticker. */
export function StickerTape({ style }: { style?: React.CSSProperties }) {
  return <span aria-hidden="true" className={cx("pointer-events-none absolute z-10", styles.tape)} style={style} />;
}
