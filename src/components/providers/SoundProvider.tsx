"use client";

// Pop sound for Mariam's portfolio: "original pop" (press + release).
// Generated with the Web Audio API, so no sound files are needed.
//
// Usage:
//   - <SoundProvider> wraps the app in app/[locale]/layout.tsx
//   - On any button or link: const pop = usePop(); <button {...pop}>Download CV</button>
//     (low pop when pressed, higher pop when released, like a real button)
//   - <SoundToggle /> (components/controls) turns sounds on/off

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const VOLUME = 0.3; // keep it quiet: 0.2–0.35 feels right
const STORAGE_KEY = "mariam-sound";

type SoundKind = "press" | "release";
type SoundCtx = { muted: boolean; toggle: () => void; play: (kind: SoundKind) => void };
const Ctx = createContext<SoundCtx | null>(null);

type WindowWithWebkit = Window & { webkitAudioContext?: typeof AudioContext };

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(false);
  const audio = useRef<{ ctx: AudioContext; out: GainNode } | null>(null);

  // remember the visitor's choice (localStorage only exists in the browser)
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage after hydration
      if (localStorage.getItem(STORAGE_KEY) === "off") setMuted(true);
    } catch {}
  }, []);

  const toggle = useCallback(() => {
    setMuted((m) => {
      try {
        localStorage.setItem(STORAGE_KEY, m ? "on" : "off");
      } catch {}
      return !m;
    });
  }, []);

  const play = useCallback(
    (kind: SoundKind) => {
      if (muted || typeof window === "undefined") return;
      // the audio context can only start after a user gesture, so create it lazily
      if (!audio.current) {
        const AC = window.AudioContext || (window as WindowWithWebkit).webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        const out = ctx.createGain();
        out.gain.value = VOLUME;
        out.connect(ctx.destination);
        audio.current = { ctx, out };
      }
      const { ctx, out } = audio.current;
      if (ctx.state === "suspended") ctx.resume();

      // press: 520 -> 160 Hz over 80 ms; release: 820 -> 300 Hz over 70 ms
      const [f0, f1, dur, peak] = kind === "press" ? [520, 160, 0.08, 0.9] : [820, 300, 0.07, 0.6];
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    },
    [muted],
  );

  return <Ctx.Provider value={{ muted, toggle, play }}>{children}</Ctx.Provider>;
}

export function useSound() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Wrap your app in <SoundProvider>");
  return ctx;
}

// Spread onto any button or link: <button {...usePop()}>...</button>
export function usePop() {
  const { play } = useSound();
  return {
    onPointerDown: () => play("press"),
    onPointerUp: () => play("release"),
  };
}
