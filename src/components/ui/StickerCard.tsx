import { cx } from "@/lib/cx";
import { stickerColor, tilt, tiltClass, type StickerColor } from "@/lib/sticker";

// Shapes from the design (all have a 3px ink border and a hard offset shadow):
// card   = project cards: radius 22, padding 26, 6px shadow
// panel  = "How I work" box: radius 26, padding 36, 8px shadow
// avatar = hero "that's me!" card: radius 28, padding 16/16/24, 8px shadow
const shapes = {
  card: "rounded-card p-[26px] shadow-sticker-md",
  panel: "rounded-panel p-9 shadow-sticker-lg",
  avatar: "rounded-avatar px-4 pt-4 pb-6 shadow-sticker-lg",
} as const;

// Hover from the design: straightens and lifts 4px. Off for reduced motion.
const lift =
  "motion-safe:transition-[rotate,translate] motion-safe:duration-200 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1";

export type StickerCardProps = {
  as?: "article" | "div" | "figure";
  shape?: keyof typeof shapes;
  color?: StickerColor;
  /** rotation in degrees */
  tiltDeg?: number;
  /** straighten and lift on hover (project cards) */
  liftOnHover?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Base for every card in the design. Server component: no JavaScript. */
export default function StickerCard({
  as: Tag = "div",
  shape = "card",
  color = "white",
  tiltDeg,
  liftOnHover = false,
  className,
  children,
}: StickerCardProps) {
  return (
    <Tag
      className={cx("border-[3px] border-sticker-ink", tiltClass, stickerColor[color], shapes[shape], liftOnHover && lift, className)}
      style={tilt(tiltDeg)}
    >
      {children}
    </Tag>
  );
}
