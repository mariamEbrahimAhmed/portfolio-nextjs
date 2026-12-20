"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePop } from "@/components/providers/SoundProvider";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cx } from "@/lib/cx";
import { stickerButtonClass } from "@/lib/sticker";

/** Language links with short labels (EN, DE, ع); sticker buttons like the theme and sound ones; the selected one pops (see `selected`).
 *  Screen readers and the tooltip get the full name (English, Deutsch, العربية). */
// The selected language pops: white like the others, but tilted, bigger and with a deeper shadow.
// "!" so it wins over the sticker button's own shadow and transition.
const selected =
  "relative z-10 rotate-[-7deg] scale-[1.12] !shadow-[4px_5px_0_var(--shadow-ink)] !transition-[rotate,scale,box-shadow] !duration-[220ms] !ease-[cubic-bezier(.2,1.6,.4,1)] motion-safe:animate-lang-pop motion-reduce:!transition-none";

export default function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const locale = useLocale();
  const pathname = usePathname();
  const pop = usePop();

  return (
    <nav aria-label={t("label")} className="flex items-center gap-2.5">
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            aria-label={t(l)}
            title={t(l)}
            {...pop}
            className={cx(
              stickerButtonClass("white", "icon"),
              "min-w-10 font-sans leading-5 font-extrabold",
              active && selected,
            )}
          >
            {t(`short.${l}`)}
          </Link>
        );
      })}
    </nav>
  );
}
