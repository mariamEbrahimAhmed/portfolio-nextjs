"use client";

import { useTranslations } from "next-intl";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { usePop } from "@/components/providers/SoundProvider";
import { cx } from "@/lib/cx";
import { stickerButtonClass, type StickerButtonSize, type StickerColor } from "@/lib/sticker";

type Common = { color?: StickerColor; size?: StickerButtonSize };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
export type StickerButtonProps = AsLink | AsButton;

// Links to other sites (http/https) open in a new tab; #anchors, mailto: and downloads stay in place
const isExternal = (href: string) => /^https?:\/\//.test(href);

/** A sticker-style button: thick ink border and a hard offset shadow. Renders a link when given `href`. */
export default function StickerButton({ color = "white", size = "sm", className, ...props }: StickerButtonProps) {
  const pop = usePop();
  const t = useTranslations("StickerButton");
  const classes = cx(stickerButtonClass(color, size), className);

  if (props.href !== undefined) {
    const { children, ...link } = props as AsLink;
    const external = isExternal(link.href) && link.download === undefined;
    return (
      <a
        {...pop}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...link}
        className={classes}
      >
        {children}
        {external && <span className="sr-only">{t("newTab")}</span>}
      </a>
    );
  }
  return <button type="button" {...pop} {...(props as AsButton)} className={classes} />;
}
