import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Heading from "@/components/ui/Heading";
import StickerButton from "@/components/ui/StickerButton";
import { siteLinks } from "@/lib/site";
import CopyEmailButton from "./CopyEmailButton";

/** Footer: "Say hi!" with email, LinkedIn and YouTube. */
export default async function ContactSection() {
  const t = await getTranslations("Contact");

  return (
    <PageSection as="footer" className="pb-[72px] text-center">
      <Heading size="md">{t("title")}</Heading>
      <p className="mt-2.5 mb-[26px] leading-[1.6]">{t("description")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <CopyEmailButton />
        <StickerButton href={siteLinks.linkedin} size="md">
          {t("linkedin")}
        </StickerButton>
        <StickerButton href={siteLinks.youtube} size="md">
          {t("youtube")}
        </StickerButton>
      </div>
    </PageSection>
  );
}
