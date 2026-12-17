import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import LocaleSwitcher from "@/components/controls/LocaleSwitcher";
import SoundToggle from "@/components/controls/SoundToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import { routing } from "@/i18n/routing";
import Section from "./Section";

// Dev-only page that shows every component, to build and check them against the design.
// Only available in `next dev`: production returns 404.
const enabled = process.env.NODE_ENV !== "production";

export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } };

const swatches = ["paper", "ink", "mint", "mint-soft", "pink", "butter", "sky", "sun", "sticker-paper", "sticker-ink", "inverse"] as const;
// Full class names so Tailwind can find them
const swatchBg: Record<(typeof swatches)[number], string> = {
  paper: "bg-paper",
  ink: "bg-ink",
  mint: "bg-mint",
  "mint-soft": "bg-mint-soft",
  pink: "bg-pink",
  butter: "bg-butter",
  sky: "bg-sky",
  sun: "bg-sun",
  "sticker-paper": "bg-sticker-paper",
  "sticker-ink": "bg-sticker-ink",
  inverse: "bg-inverse",
};

export default async function StyleguidePage({ params }: PageProps<"/[locale]/styleguide">) {
  if (!enabled) notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const controlClass =
    "rounded-chip border-[2.5px] border-sticker-ink bg-sticker-paper p-2 text-sticker-ink shadow-sticker-sm";

  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-6 py-10">
      <h1 className="font-display text-4xl font-extrabold">Styleguide</h1>

      <Section id="controls" title="Controls">
        <ThemeToggle className={controlClass} />
        <SoundToggle className={controlClass} />
        <LocaleSwitcher />
      </Section>

      <Section id="colors" title="Colors">
        {swatches.map((name) => (
          <figure key={name} className="flex flex-col items-center gap-2 text-sm">
            <div
              data-testid={`swatch-${name}`}
              className={`size-16 rounded-chip border-2 border-sticker-ink ${swatchBg[name]}`}
            />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </Section>
    </main>
  );
}
