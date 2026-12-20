import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Heading from "@/components/ui/Heading";
import TraitsPack from "./TraitsPack";

/** "A bit about me": the trait sticker pack. */
export default async function AboutSection() {
  const t = await getTranslations("Traits");

  return (
    <PageSection id="about">
      <Heading className="mb-7">{t("title")}</Heading>
      <TraitsPack />
    </PageSection>
  );
}
