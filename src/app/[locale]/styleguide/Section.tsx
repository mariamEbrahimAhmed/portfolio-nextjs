// Dev-only styleguide block: one per component, with a test id to find it easily.
// Section titles are developer labels, not user-facing copy, so they aren't translated.
export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section data-testid={`sg-${id}`} className="flex flex-col gap-4">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="flex flex-wrap items-start gap-6">{children}</div>
    </section>
  );
}
