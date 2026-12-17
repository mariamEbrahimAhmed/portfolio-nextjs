import { cx } from "@/lib/cx";
import { stickerColor, tilt, tiltClass, type StickerColor } from "@/lib/sticker";

// Variants from the design:
// pill = hero badges ("based in Egypt"...): fully rounded, small text
// tag  = toolbox tags ("React", "Next.js"...): rounded corners, often tilted
const variants = {
  pill: "rounded-full px-3.5 py-1.5 text-sm",
  tag: "rounded-chip px-3.5 py-2",
} as const;

export type BadgeProps = {
  variant?: keyof typeof variants;
  color?: StickerColor;
  /** rotation in degrees */
  tiltDeg?: number;
  className?: string;
  children: React.ReactNode;
};

/** A small sticker label. Not interactive, so it stays a server component. */
export default function Badge({ variant = "tag", color = "white", tiltDeg, className, children }: BadgeProps) {
  return (
    <span
      className={cx("inline-block border-2 border-sticker-ink font-semibold", tiltClass, stickerColor[color], variants[variant], className)}
      style={tilt(tiltDeg)}
    >
      {children}
    </span>
  );
}
