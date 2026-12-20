import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import AvatarCard from "@/components/cards/AvatarCard";
import LocaleSwitcher from "@/components/controls/LocaleSwitcher";
import SoundToggle from "@/components/controls/SoundToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import PageSection from "@/components/layout/PageSection";
import Badge from "@/components/ui/Badge";
import Highlighter from "@/components/ui/Highlighter";
import { routing } from "@/i18n/routing";
import { heroBadges } from "@/lib/site";

// Home page, laid out like the "Sticker notebook" design. The other sections come next.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const hero = await getTranslations("Hero");

  return (
    <>
      <PageSection as="header" className="flex flex-wrap items-center justify-end gap-3 py-7">
        <ThemeToggle />
        <SoundToggle />
        <LocaleSwitcher />
      </PageSection>

      {/* One gap between all sections: change the spacing here, not on each section */}
      <main className="flex flex-col gap-24 pt-12 pb-24 md:gap-36 md:pb-36">
        <PageSection className="flex flex-wrap items-center gap-12">
          <div className="flex flex-[1_1_300px] justify-center">
            <AvatarCard alt={hero("avatarAlt")} caption={hero("avatarCaption")} />
          </div>
          <div className="min-w-0 flex-[999_1_520px]">
            <h1 className="font-display text-[clamp(42px,5.6vw,68px)] leading-[1.08] font-extrabold rtl:leading-[1.4]">
              {hero.rich("title", {
                highlight: (chunks) => <Highlighter className="text-sticker-ink">{chunks}</Highlighter>,
              })}
            </h1>
            <p className="mt-[22px] max-w-[560px] text-[19px] leading-[1.65]">{hero("intro")}</p>
            <div className="mt-[26px] flex flex-wrap gap-2.5">
              {heroBadges.map(({ key, color }) => (
                <Badge key={key} variant="pill" color={color}>
                  {hero(`badges.${key}`)}
                </Badge>
              ))}
            </div>
          </div>
        </PageSection>
      </main>
    </>
  );
}
