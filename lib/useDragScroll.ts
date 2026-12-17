"use client";

import { useRef, type RefObject } from "react";

/**
 * Lets a user click-and-drag (mouse) to horizontally scroll a container that already scrolls via
 * touch/trackpad through native `overflow-x-auto`. Attach the returned handlers to the scroll
 * container; they only kick in for mouse pointers, so touch scrolling is untouched.
 *
 * Pass an existing ref (e.g. one already used as a GSAP ScrollTrigger target) to reuse it instead
 * of creating a new one.
 */
export function useDragScroll<T extends HTMLElement>(existingRef?: RefObject<T | null>) {
  const ownRef = useRef<T>(null);
  const ref = existingRef ?? ownRef;
  const state = useRef({ dragging: false, moved: false, startX: 0, startScroll: 0 });

  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    state.current = { dragging: true, moved: false, startX: e.clientX, startScroll: ref.current.scrollLeft };
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!state.current.dragging || !ref.current) return;
    const delta = e.clientX - state.current.startX;
    if (Math.abs(delta) > 4) state.current.moved = true;
    ref.current.scrollLeft = state.current.startScroll - delta;
  }

  function endDrag() {
    state.current.dragging = false;
  }

  // Suppress the click that follows a real drag (so dragging a card doesn't also "click" it).
  function onClickCapture(e: React.MouseEvent) {
    if (state.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      state.current.moved = false;
    }
  }

  return {
    ref,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerLeave: endDrag,
      onClickCapture,
      style: { cursor: "grab" } as const,
    },
  };
}
