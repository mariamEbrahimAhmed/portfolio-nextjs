import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Badge from "@/components/ui/Badge";
import Highlighter from "@/components/ui/Highlighter";
import AvatarCard from "./AvatarCard";
import { heroBadges } from "./data";
import StickerRain from "./StickerRain";

/** Avatar polaroid, highlighted title, intro and badges. */
export default async function HeroSection() {
  const t = await getTranslations("Hero");

  return (
    <PageSection className="flex flex-wrap items-center gap-12">
      <div className="flex flex-[1_1_300px] justify-center">
        <StickerRain>
          <AvatarCard alt={t("avatarAlt")} caption={t("avatarCaption")} />
        </StickerRain>
      </div>
      <div className="min-w-0 flex-[999_1_520px]">
        <h1 className="font-display text-[clamp(42px,5.6vw,68px)] leading-[1.08] font-extrabold rtl:leading-[1.4]">
          {t.rich("title", {
            highlight: (chunks) => <Highlighter className="text-sticker-ink">{chunks}</Highlighter>,
          })}
        </h1>
        <p className="mt-[22px] max-w-[560px] text-[19px] leading-[1.65]">{t("intro")}</p>
        <div className="mt-[26px] flex flex-wrap gap-2.5">
          {heroBadges.map(({ key, color }) => (
            <Badge key={key} variant="pill" color={color}>
              {t(`badges.${key}`)}
            </Badge>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
