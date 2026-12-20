import type { ComponentType } from "react";
import {
  ChatIcon,
  CompassIcon,
  GraduationCapIcon,
  type IconProps,
  LayersIcon,
  PenIcon,
  PhoneIcon,
  ShuffleIcon,
} from "@/components/icons";
import type { StickerColor } from "@/lib/sticker";

// "A bit about me" sticker pack. Title and proof text: messages Traits.items.<key>.
// spot: where the sticker lands on the desktop board, as the sticker's center in % of the board
// (kept clear of the pack in the middle; clamped inside the board).
export type Trait = {
  key: "alone" | "designs" | "endToEnd" | "stores" | "ambiguity" | "flexible" | "learning";
  icon: ComponentType<IconProps>;
  color: StickerColor;
  spot: { x: number; y: number };
};

export const traits: Trait[] = [
  { key: "alone", icon: CompassIcon, color: "mint", spot: { x: 13, y: 19 } },
  { key: "designs", icon: PenIcon, color: "pink", spot: { x: 50, y: 13 } },
  { key: "endToEnd", icon: LayersIcon, color: "sky", spot: { x: 87, y: 19 } },
  { key: "stores", icon: PhoneIcon, color: "butter", spot: { x: 26, y: 52 } },
  { key: "ambiguity", icon: ChatIcon, color: "mint", spot: { x: 74, y: 52 } },
  { key: "flexible", icon: ShuffleIcon, color: "butter", spot: { x: 13, y: 84 } },
  { key: "learning", icon: GraduationCapIcon, color: "sky", spot: { x: 87, y: 84 } },
];
