import { useTranslations } from "next-intl";
import { cx } from "@/lib/cx";
import type { Board } from "./layout";

type PackButtonProps = {
  open: boolean;
  shaking: boolean;
  size: Board;
  onToggle: () => void;
};

/** The striped sticker pack: opens and closes the traits. */
export default function PackButton({ open, shaking, size, onToggle }: PackButtonProps) {
  const t = useTranslations("Traits");

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={open ? t("pack.closeLabel") : t("pack.openLabel")}
      aria-expanded={open}
      onClick={onToggle}
      onKeyDown={onKeyDown}
      className="group cursor-pointer rounded-chip focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      style={{ width: size.w, height: size.h }}
    >
      <div className={cx("size-full", shaking && "animate-shake")}>
        <div
          className="flex size-full -rotate-3 flex-col items-center justify-center gap-4 rounded-chip border-[3px] border-sticker-ink shadow-[5px_5px_0_var(--shadow-ink)] transition-[rotate,scale] duration-200 motion-safe:group-hover:rotate-2 motion-safe:group-hover:scale-105"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, var(--pink-deep) 0 12px, var(--pink) 12px 24px)" }}
        >
          <span className="rounded-chip border-2 border-sticker-ink bg-cream px-4 py-2.5 text-center font-display text-2xl leading-tight min-[900px]:px-5 min-[900px]:py-3 min-[900px]:text-3xl font-extrabold text-sticker-ink">
            {t("pack.name")}
          </span>
          <span className="rounded-full bg-cream px-3.5 py-1 text-base font-semibold text-sticker-ink">
            {open ? t("pack.close") : t("pack.open")}
          </span>
        </div>
      </div>
    </div>
  );
}
