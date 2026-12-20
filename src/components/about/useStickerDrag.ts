"use client";

import { type Dispatch, type SetStateAction, useRef, useState } from "react";
import type { Timer, Timers } from "@/hooks/useTimers";
import { ARROW_STEP_PX, type Board, clampCenter, DRAG_START_PX, LONG_PRESS_MS, type Placed, randomTilt } from "./layout";

type Options = {
  /** stickers can only be moved on the desktop board, with the pack open */
  enabled: boolean;
  board: Board;
  placed: Placed[];
  setPlaced: Dispatch<SetStateAction<Placed[]>>;
  timers: Timers;
  /** a press held still for LONG_PRESS_MS: flips the sticker instead of dragging it */
  onLongPress: (i: number) => void;
};

/**
 * Desktop sticker moves: pointer drag (with long-press as a flip) and arrow-key nudges.
 * A dragged sticker comes to the front and gets a new random tilt when dropped.
 */
export function useStickerDrag({ enabled, board, placed, setPlaced, timers, onLongPress }: Options) {
  const [dragging, setDragging] = useState<number | null>(null);
  const zTop = useRef(40);
  const drag = useRef<{
    i: number;
    startX: number;
    startY: number;
    fromX: number;
    fromY: number;
    moved: boolean;
    pressTimer: Timer;
  } | null>(null);

  const update = (i: number, patch: Partial<Placed>) =>
    setPlaced((all) => all.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  const bringToFront = (i: number) => {
    zTop.current += 1;
    update(i, { z: zTop.current });
  };

  /** Moves a sticker's center to (xPx, yPx) on the board, kept inside it. */
  const moveTo = (i: number, xPx: number, yPx: number) => {
    const { x, y } = clampCenter(xPx, yPx, board.w, board.h);
    update(i, { x: x / board.w, y: y / board.h });
  };

  function onPointerDown(e: React.PointerEvent<HTMLElement>, i: number) {
    if (!enabled || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = placed[i];
    drag.current = {
      i,
      startX: e.clientX,
      startY: e.clientY,
      fromX: p.x * board.w,
      fromY: p.y * board.h,
      moved: false,
      pressTimer: timers.later(() => {
        onLongPress(i);
        drag.current = null; // a long-press is a flip, not a drag
      }, LONG_PRESS_MS),
    };
  }

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_START_PX) return;
      d.moved = true;
      timers.cancel(d.pressTimer);
      setDragging(d.i);
      bringToFront(d.i);
    }
    moveTo(d.i, d.fromX + dx, d.fromY + dy);
  }

  function onPointerEnd() {
    const d = drag.current;
    if (!d) return;
    timers.cancel(d.pressTimer);
    if (d.moved) update(d.i, { tilt: randomTilt() });
    drag.current = null;
    setDragging(null);
  }

  /** Moves a sticker one step with an arrow key. Returns false if the key isn't an arrow or moving is off. */
  function nudge(i: number, key: string) {
    const step = ARROWS[key];
    if (!enabled || !step) return false;
    const p = placed[i];
    moveTo(i, p.x * board.w + step[0] * ARROW_STEP_PX, p.y * board.h + step[1] * ARROW_STEP_PX);
    return true;
  }

  return {
    /** index of the sticker being dragged, or null */
    dragging,
    nudge,
    handlers: (i: number) => ({
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => onPointerDown(e, i),
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
    }),
  };
}

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
