import { cx } from "@/lib/cx";

export type PageSectionProps = {
  as?: "section" | "header" | "footer" | "div";
  id?: string;
  /** set "ltr" to keep a block's layout the same in Arabic (e.g. the header) */
  dir?: "ltr" | "rtl";
  className?: string;
  children: React.ReactNode;
};

/** Page-width block from the design: centered, 1120px max, 24px side padding.
 *  Every header, section and footer uses it; vertical spacing comes from `className`. */
export default function PageSection({ as: Tag = "section", id, dir, className, children }: PageSectionProps) {
  return (
    <Tag id={id} dir={dir} className={cx("mx-auto w-full max-w-[1120px] scroll-mt-6 px-6", className)}>
      {children}
    </Tag>
  );
}
