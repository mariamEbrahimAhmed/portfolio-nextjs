import { CertificateIcon } from "@/components/icons";
import StickerButton from "@/components/ui/StickerButton";
import { certifications } from "./data";
import { tilt, tiltClass } from "@/lib/sticker";

/** Anthropic certification stickers, each linking to its verify page (opens in a new tab). */
export default function Certifications({ label }: { label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-3">
      {certifications.map((cert) => (
        <li key={cert.url}>
          <StickerButton href={cert.url} size="pill" color={cert.color} className={tiltClass} style={tilt(cert.tilt)}>
            <CertificateIcon size={16} />
            {cert.name}
          </StickerButton>
        </li>
      ))}
    </ul>
  );
}
