// "Stuff I shipped" cards, in deck order. Text: messages Work.items.<key> (title, subtitle, text, tags).
// color: the card's background, a CSS variable from work.module.css.
// image: a file in public/work/ (shown without a box; the SVGs draw their own frames).
export type WorkProject = {
  /** the card's text in messages (Work.items.<key>) */
  key: "careteam" | "integrations" | "deepLinks" | "videoConsults" | "notifications" | "medicalPod" | "supportChat" | "courses";
  color: string;
  image: string;
};

export const workProjects: WorkProject[] = [
  { key: "careteam", color: "var(--work-careteam)", image: "/work/careteam.svg" },
  { key: "integrations", color: "var(--work-integrations)", image: "/work/integrations.svg" },
  { key: "deepLinks", color: "var(--work-deep-links)", image: "/work/deep-links.svg" },
  { key: "videoConsults", color: "var(--work-video-consults)", image: "/work/video-consults.svg" },
  { key: "notifications", color: "var(--work-notifications)", image: "/work/notifications.svg" },
  { key: "medicalPod", color: "var(--work-medical-pod)", image: "/work/medical-pod.svg" },
  { key: "supportChat", color: "var(--work-support-chat)", image: "/work/support-chat.svg" },
  { key: "courses", color: "var(--work-courses)", image: "/work/courses.svg" },
];

// Stacked-deck look by depth (0 = top card): each card 10px lower and a little rotated
export const deckRotations = [0, 3, -3, 5]; // cards deeper than this sit behind the last one
export const DECK_OFFSET_PX = 10;
