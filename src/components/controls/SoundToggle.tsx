"use client";

import { useTranslations } from "next-intl";
import { SpeakerOffIcon, SpeakerOnIcon } from "@/components/icons";
import { useSound } from "@/components/providers/SoundProvider";
import StickerButton from "@/components/ui/StickerButton";

// Small speaker button to turn sounds on/off
export default function SoundToggle({ className }: { className?: string }) {
  const t = useTranslations("SoundToggle");
  const { muted, toggle } = useSound();

  return (
    <StickerButton
      size="icon"
      onClick={toggle}
      aria-label={muted ? t("turnOn") : t("turnOff")}
      aria-pressed={!muted}
      className={className}
    >
      {muted ? (
        <SpeakerOffIcon />
      ) : (
        <SpeakerOnIcon />
      )}
    </StickerButton>
  );
}
