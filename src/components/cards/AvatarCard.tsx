import Image from "next/image";
import StickerCard from "@/components/ui/StickerCard";
import { avatar } from "@/lib/site";

export type AvatarCardProps = {
  alt: string;
  /** handwritten caption under the picture, e.g. "that's me!" */
  caption: string;
};

/** Hero "polaroid": the avatar on a tilted white sticker with a caption. */
export default function AvatarCard({ alt, caption }: AvatarCardProps) {
  return (
    <StickerCard as="figure" shape="avatar" tiltDeg={-3} className="w-fit">
      {/* above the fold, so load it right away (Next 16: `loading="eager"` replaces `priority`) */}
      <Image src={avatar.src} alt={alt} width={avatar.size} height={avatar.size} loading="eager" className="block" />
      <figcaption className="mt-3 text-center font-display text-xl font-bold">{caption}</figcaption>
    </StickerCard>
  );
}
