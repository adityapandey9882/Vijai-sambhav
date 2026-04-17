"use client";

import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";

type UseLongPressActivationOptions = {
  enabled: boolean;
  durationMs?: number;
};

const INTERACTIVE_TARGET_SELECTOR =
  "button, a, input, textarea, select, [data-admin-menu-root='true']";

export function useLongPressActivation({
  enabled,
  durationMs = 3000,
}: UseLongPressActivationOptions) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  function clearTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => clearTimer, []);

  function bind(itemId: string) {
    if (!enabled) {
      return {};
    }

    return {
      onPointerDown(event: ReactPointerEvent<HTMLElement>) {
        const target = event.target as HTMLElement | null;
        if (target?.closest(INTERACTIVE_TARGET_SELECTOR)) {
          return;
        }

        clearTimer();
        timerRef.current = window.setTimeout(() => {
          setActiveId(itemId);
        }, durationMs);
      },
      onPointerUp() {
        clearTimer();
      },
      onPointerLeave() {
        clearTimer();
      },
      onPointerCancel() {
        clearTimer();
      },
    };
  }

  return {
    activeId,
    setActiveId,
    bind,
  };
}
