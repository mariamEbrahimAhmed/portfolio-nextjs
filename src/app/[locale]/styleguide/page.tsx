import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import LocaleSwitcher from "@/components/controls/LocaleSwitcher";
import SoundToggle from "@/components/controls/SoundToggle";
import AvatarCard from "@/components/cards/AvatarCard";
import ProjectCard from "@/components/cards/ProjectCard";
import StepCard from "@/components/cards/StepCard";
import ThemeToggle from "@/components/controls/ThemeToggle";
import Badge from "@/components/ui/Badge";
import StickerButton from "@/components/ui/StickerButton";
import StickerCard from "@/components/ui/StickerCard";
import { routing } from "@/i18n/routing";
import { heroBadges, howSteps, projects, siteLinks, toolbox, toolboxMore } from "@/lib/site";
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
  const [header, contact, hero, toolboxT, how, projectsT] = await Promise.all([
    getTranslations("Header"),
    getTranslations("Contact"),
    getTranslations("Hero"),
    getTranslations("Toolbox"),
    getTranslations("HowIWork"),
    getTranslations("Projects"),
  ]);


  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-6 py-10">
      <h1 className="font-display text-4xl font-extrabold">Styleguide</h1>

      <Section id="controls" title="Controls">
        <ThemeToggle />
        <SoundToggle />
        <LocaleSwitcher />
      </Section>

      <Section id="buttons" title="Buttons">
        <div data-testid="buttons-nav" className="flex flex-wrap gap-3">
          <StickerButton href="#work">{header("nav.work")}</StickerButton>
          <StickerButton href="#stack">{header("nav.stack")}</StickerButton>
          <StickerButton href="#how">{header("nav.how")}</StickerButton>
          <StickerButton href={siteLinks.cv} color="sun">
            {header("nav.cv")}
          </StickerButton>
        </div>
        <div data-testid="buttons-contact" className="flex flex-wrap gap-3">
          <StickerButton href={siteLinks.email} size="md" color="sun">
            {contact("email")}
          </StickerButton>
          <StickerButton href={siteLinks.linkedin} size="md">
            {contact("linkedin")}
          </StickerButton>
          <StickerButton href={siteLinks.youtube} size="md">
            {contact("youtube")}
          </StickerButton>
        </div>
      </Section>

      <Section id="badges" title="Badges">
        <div data-testid="badges-pill" className="flex flex-wrap gap-2.5">
          {heroBadges.map(({ key, color }) => (
            <Badge key={key} variant="pill" color={color}>
              {hero(`badges.${key}`)}
            </Badge>
          ))}
        </div>
        <div data-testid="badges-tag" className="flex flex-wrap gap-3">
          {toolbox.map(({ name, color, tilt }) => (
            <Badge key={name} color={color} tiltDeg={tilt}>
              {name}
            </Badge>
          ))}
          <Badge color={toolboxMore.color} tiltDeg={toolboxMore.tilt}>
            {toolboxT("more")}
          </Badge>
        </div>
      </Section>

      <Section id="cards" title="Sticker card (base)">
        <StickerCard as="article" color="mint" tiltDeg={-1.5} liftOnHover className="w-72">
          <p data-testid="card-card">{how("steps.plan.text")}</p>
        </StickerCard>
        <StickerCard className="w-72" shape="panel">
          <p data-testid="card-panel">{how("description")}</p>
        </StickerCard>
        <StickerCard as="figure" shape="avatar" tiltDeg={-3} className="w-48">
          <p data-testid="card-avatar">{hero("avatarCaption")}</p>
        </StickerCard>
      </Section>

      <Section id="avatar-card" title="Avatar card">
        <AvatarCard alt={hero("avatarAlt")} caption={hero("avatarCaption")} />
      </Section>

      <Section id="project-cards" title="Project cards">
        {/* same grid as the design's "Stuff I shipped" section */}
        <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(420px,1fr))] gap-8">
          {projects.map(({ key, color, tilt }) => (
            <ProjectCard
              key={key}
              title={projectsT(`items.${key}.title`)}
              subtitle={projectsT(`items.${key}.subtitle`)}
              description={projectsT(`items.${key}.description`)}
              outcome={projectsT(`items.${key}.outcome`)}
              color={color}
              tiltDeg={tilt}
            />
          ))}
        </div>
      </Section>

      <Section id="step-cards" title="Step cards (inside the panel)">
        <StickerCard shape="panel" className="w-full">
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
            {howSteps.map((step) => (
              <StepCard key={step} title={how(`steps.${step}.title`)} text={how(`steps.${step}.text`)} />
            ))}
          </ol>
        </StickerCard>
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
