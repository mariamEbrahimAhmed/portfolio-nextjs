// The Claude Code terminal: an animated SVG (public/images/claude-terminal.svg, English only)
// that types the session and loops by itself, and stops with reduced motion.
// Screen readers get the same lines as text, in the page's language.

type Props = {
  /** the session, one line per entry (markup: <c> <p> <ok> <hl>), read out to screen readers */
  lines: string[];
  /** accessible name of the terminal */
  label: string;
};

// Bump the version whenever the SVG changes, so browsers don't keep showing a cached old copy
const TERMINAL_SVG = "/images/claude-terminal.svg?v=2";

const plain = (markup: string) => markup.replace(/<\/?(c|p|ok|hl)>/g, "");

export default function AiTerminal({ lines, label }: Props) {
  return (
    <figure>
      {/* A plain <img>, not next/image, so the SVG's own animation keeps running */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={TERMINAL_SVG} alt="" aria-hidden="true" className="block h-auto w-full" />
      <figcaption className="sr-only">
        {label}
        <ol>
          {lines.map((line, i) => (
            <li key={i}>{plain(line)}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
