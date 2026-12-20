"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import StickerButton from "@/components/ui/StickerButton";
import { popConfetti } from "@/lib/confetti";
import { siteLinks } from "@/lib/site";

const COPIED_MS = 1500;

/** Copies the email address, shows "Copied!" for 1.5s, then pops confetti. */
export default function CopyEmailButton() {
  const t = useTranslations("Contact");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(button: HTMLButtonElement) {
    try {
      await navigator.clipboard.writeText(siteLinks.email);
    } catch {
      // Clipboard blocked (old browser, insecure page): open the mail app instead
      window.location.href = `mailto:${siteLinks.email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
    void popConfetti(button);
  }

  return (
    <StickerButton size="md" color="butter" onClick={(e) => void copy(e.currentTarget)}>
      {/* aria-live so screen readers announce "Copied!" */}
      <span aria-live="polite">{copied ? t("copied") : t("email")}</span>
    </StickerButton>
  );
}
