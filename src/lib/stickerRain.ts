import { cssVar, prefersReducedMotion, stickerPalette } from "./palette";

const COUNT = 35;
const DURATION_MS = 5000;
const FADE_MS = 800; // the last part of DURATION_MS
const SHADOW = 3; // px, like shadow-sticker-sm
const OUTLINE = 2; // px ink outline

type Shape = "star" | "heart" | "circle";
type Sticker = {
  shape: Shape;
  color: string;
  size: number;
  x: number;
  y: number;
  speed: number; // px per second
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  spin: number; // radians per second
};

let running = false;

/** Full-screen rain of palette stickers (stars, hearts, circles) for ~5s, then fades out.
 *  Does nothing while a rain is already running or when the user prefers reduced motion. */
export function stickerRain(): Promise<void> {
  if (running || prefersReducedMotion()) return Promise.resolve();
  running = true;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "90" });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;

  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const colors = stickerPalette();
  const ink = cssVar("--sticker-ink");
  const shapes: Shape[] = ["star", "heart", "circle"];
  const w = window.innerWidth;
  const h = window.innerHeight;
  const rand = (min: number, max: number) => min + Math.random() * (max - min);

  const stickers: Sticker[] = Array.from({ length: COUNT }, (_, i) => ({
    shape: shapes[i % shapes.length],
    color: colors[i % colors.length],
    size: rand(22, 40),
    x: rand(0, w),
    y: rand(-h * 0.9, -40), // start above the screen, staggered
    speed: rand(h * 0.28, h * 0.45),
    swayAmp: rand(10, 30),
    swayFreq: rand(1, 2.2),
    phase: rand(0, Math.PI * 2),
    rotation: rand(0, Math.PI * 2),
    spin: rand(-2, 2),
  }));

  return new Promise((resolve) => {
    const start = performance.now();
    let last = start;

    const frame = (now: number) => {
      const elapsed = now - start;
      const dt = (now - last) / 1000;
      last = now;

      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = Math.min(1, (DURATION_MS - elapsed) / FADE_MS);

      for (const s of stickers) {
        s.y += s.speed * dt;
        s.rotation += s.spin * dt;
        const x = s.x + Math.sin(elapsed / 1000 * s.swayFreq * Math.PI * 2 + s.phase) * s.swayAmp;
        drawSticker(ctx, s, x, ink);
      }

      if (elapsed < DURATION_MS) {
        requestAnimationFrame(frame);
      } else {
        window.removeEventListener("resize", resize);
        canvas.remove();
        running = false;
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
}

function drawSticker(ctx: CanvasRenderingContext2D, s: Sticker, x: number, ink: string) {
  ctx.save();
  ctx.translate(x, s.y);
  ctx.rotate(s.rotation);

  // Hard offset shadow in ink, then the sticker with its ink outline on top
  ctx.save();
  ctx.translate(SHADOW, SHADOW);
  tracePath(ctx, s.shape, s.size);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.restore();

  tracePath(ctx, s.shape, s.size);
  ctx.fillStyle = s.color;
  ctx.fill();
  ctx.lineWidth = OUTLINE;
  ctx.lineJoin = "round";
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.restore();
}

/** Traces a shape of width ~`size`, centered on 0,0. */
function tracePath(ctx: CanvasRenderingContext2D, shape: Shape, size: number) {
  const r = size / 2;
  ctx.beginPath();
  if (shape === "circle") {
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
  } else if (shape === "star") {
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? r : r * 0.45;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    ctx.closePath();
  } else {
    // heart: two curves meeting at the bottom point
    ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(-r * 1.2, 0, -r * 0.6, -r * 0.95, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.6, -r * 0.95, r * 1.2, 0, 0, r * 0.85);
    ctx.closePath();
  }
}
