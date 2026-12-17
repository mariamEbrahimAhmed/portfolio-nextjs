export type StepCardProps = {
  /** e.g. "1. Plan" */
  title: string;
  text: string;
};

/** One step of "How I work with AI": a dashed note inside the white panel.
 *  Renders an <li>, so place it inside an <ol>. */
export default function StepCard({ title, text }: StepCardProps) {
  return (
    <li className="rounded-step border-2 border-dashed border-sticker-ink p-[18px] leading-normal">
      <strong className="block font-display text-xl font-bold">{title}</strong>
      {text}
    </li>
  );
}
