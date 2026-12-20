import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Heading from "@/components/ui/Heading";
import StickerCard from "@/components/ui/StickerCard";
import AiTerminal from "./AiTerminal";
import Certifications from "./Certifications";

/** "How I work": AI workflow, certifications and the terminal. */
export default async function HowSection() {
  const t = await getTranslations("HowIWork");

  return (
    <PageSection id="how">
      <StickerCard shape="panel">
        <Heading size="sm" className="mb-2">
          {t("title")}
        </Heading>
        <p className="mb-4 leading-[1.6]">{t("description")}</p>
        <Certifications label={t("certifications")} />
        <div className="mt-6">
          <AiTerminal lines={t.raw("terminal.lines") as string[]} label={t("terminal.label")} />
        </div>
      </StickerCard>
    </PageSection>
  );
}
