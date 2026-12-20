import { cx } from "@/lib/cx";

// Section title sizes from the design
const sizes = {
  lg: "text-[44px]", // "Stuff I shipped", "My toolbox"
  md: "text-[42px]", // "Say hi!"
  sm: "text-[38px]", // "How I work with AI" (inside the panel)
} as const;

export type HeadingProps = {
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

/** Section title (<h2>): handwritten display font, extra bold. */
export default function Heading({ size = "lg", className, children }: HeadingProps) {
  return <h2 className={cx("font-display font-extrabold", sizes[size], className)}>{children}</h2>;
}
