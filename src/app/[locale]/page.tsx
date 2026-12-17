import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import LocaleSwitcher from "@/components/controls/LocaleSwitcher";
import SoundToggle from "@/components/controls/SoundToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import { routing } from "@/i18n/routing";

// Temporary page until the real sections (Hero, Projects, Toolbox, HowIWork, Contact) are built.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Hero");
  const controlClass =
    "rounded-chip border-[2.5px] border-sticker-ink bg-sticker-paper p-2 text-sticker-ink shadow-sticker-sm";

  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-8 px-6 py-7">
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle className={controlClass} />
        <SoundToggle className={controlClass} />
        <LocaleSwitcher />
      </div>
      <h1 className="font-display text-5xl font-extrabold leading-tight">
        {t.rich("title", {
          highlight: (chunks) => (
            <span className="rounded-[10px] bg-mint px-2 text-sticker-ink">{chunks}</span>
          ),
        })}
      </h1>
      <p className="max-w-[560px] text-lg leading-relaxed">{t("intro")}</p>
    </main>
  );
}
