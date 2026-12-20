import { getTranslations } from "next-intl/server";
import LocaleSwitcher from "@/components/controls/LocaleSwitcher";
import SoundToggle from "@/components/controls/SoundToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import PageSection from "@/components/layout/PageSection";
import StickerButton from "@/components/ui/StickerButton";
import { siteLinks } from "@/lib/site";

/** Top bar: page links on one side; theme, sound and languages on the other. */
export default async function SiteHeader() {
  const t = await getTranslations("Header");

  return (
    // Same layout in every language: nav on the left, controls on the right
    <PageSection as="header" dir="ltr" className="flex flex-wrap items-center justify-between gap-3 py-7">
      <nav className="flex flex-wrap items-center gap-3">
        <StickerButton href="#work">{t("nav.work")}</StickerButton>
        <StickerButton href="#stack">{t("nav.stack")}</StickerButton>
        <StickerButton href="#how">{t("nav.how")}</StickerButton>
        <StickerButton href={siteLinks.cv} download color="butter">
          {t("nav.cv")}
        </StickerButton>
      </nav>
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle />
        <SoundToggle />
        <LocaleSwitcher />
      </div>
    </PageSection>
  );
}
