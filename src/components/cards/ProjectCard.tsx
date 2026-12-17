import StickerCard from "@/components/ui/StickerCard";
import type { StickerColor } from "@/lib/sticker";

export type ProjectCardProps = {
  title: string;
  subtitle: string;
  description: string;
  /** short handwritten result line, e.g. "shipped in ~3 weeks" */
  outcome: string;
  color: StickerColor;
  /** rotation in degrees */
  tiltDeg: number;
};

/** "Stuff I shipped" card: a tilted color sticker that straightens on hover. */
export default function ProjectCard({ title, subtitle, description, outcome, color, tiltDeg }: ProjectCardProps) {
  return (
    <StickerCard as="article" color={color} tiltDeg={tiltDeg} liftOnHover>
      <h3 className="font-display text-[26px] font-bold">{title}</h3>
      <p className="mt-1.5 mb-4 font-semibold">{subtitle}</p>
      <p className="mb-2.5 leading-[1.55]">{description}</p>
      <p className="font-display text-lg font-bold">{outcome}</p>
    </StickerCard>
  );
}
