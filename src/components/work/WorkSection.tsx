import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Heading from "@/components/ui/Heading";
import WorkDeck from "./WorkDeck";

/** "Stuff I shipped": the project card deck. */
export default async function WorkSection() {
  const t = await getTranslations("Work");

  return (
    <PageSection id="work">
      <Heading className="mb-9">{t("title")}</Heading>
      <WorkDeck />
    </PageSection>
  );
}
