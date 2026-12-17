"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { usePop } from "@/components/providers/SoundProvider";
import { cx } from "@/lib/cx";
import { pressable, stickerColor, type StickerColor } from "@/lib/sticker";

// Sizes from the design:
// sm   = header nav (Work, Stack, How I work, CV)
// md   = "Say hi!" footer buttons (Email, LinkedIn, YouTube)
// icon = square icon buttons (theme, sound)
const sizes = {
  sm: "rounded-chip px-4 py-2 font-semibold shadow-sticker-sm",
  md: "rounded-button px-[22px] py-3 font-bold shadow-sticker",
  icon: "rounded-chip p-2 shadow-sticker-sm",
} as const;

type Common = { color?: StickerColor; size?: keyof typeof sizes };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
export type StickerButtonProps = AsLink | AsButton;

/** A sticker-style button: thick ink border and a hard offset shadow. Renders a link when given `href`. */
export default function StickerButton({ color = "white", size = "sm", className, ...props }: StickerButtonProps) {
  const pop = usePop();
  const classes = cx(
    "inline-flex items-center justify-center gap-2 border-[2.5px] border-sticker-ink no-underline",
    stickerColor[color],
    sizes[size],
    pressable,
    className,
  );

  if (props.href !== undefined) {
    return <a {...pop} {...(props as AsLink)} className={classes} />;
  }
  return <button type="button" {...pop} {...(props as AsButton)} className={classes} />;
}
