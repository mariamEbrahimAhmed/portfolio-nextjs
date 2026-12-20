import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import Badge from "@/components/ui/Badge";
import Heading from "@/components/ui/Heading";
import { toolbox, toolboxMore } from "./data";

/** Toolbox: tilted tool stickers. */
export default async function StackSection() {
  const t = await getTranslations("Toolbox");

  return (
    <PageSection id="stack">
      <Heading className="mb-2.5">{t("title")}</Heading>
      <p className="mb-14 max-w-[640px] leading-[1.6]">{t("description")}</p>
      <div className="flex flex-wrap gap-3 *:motion-safe:hover:animate-wiggle">
        {toolbox.map(({ name, color, tilt }) => (
          <Badge key={name} color={color} tiltDeg={tilt}>
            {name}
          </Badge>
        ))}
        <Badge color={toolboxMore.color} tiltDeg={toolboxMore.tilt}>
          {t("more")}
        </Badge>
      </div>
    </PageSection>
  );
}
