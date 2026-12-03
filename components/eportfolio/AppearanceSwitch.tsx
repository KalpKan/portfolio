"use client";

import { useSyncExternalStore } from "react";
import {
  APPEARANCES,
  APPEARANCE_LABELS,
  DEFAULT_APPEARANCE,
  readAppearance,
  setAppearanceWithCrossfade,
  subscribeAppearance,
} from "@/lib/appearance";

/**
 * Light / Dark / Auto for the ePortfolio. It is the same choice as the
 * desk's KalpOS ▸ Appearance (lib/appearance.ts, localStorage
 * kalpos:appearance), so a visitor's pick follows them between the two.
 */
export default function AppearanceSwitch() {
  const current = useSyncExternalStore(subscribeAppearance, readAppearance, () => DEFAULT_APPEARANCE);
  return (
    <div className="ep-appearance" role="radiogroup" aria-label="Appearance">
      {APPEARANCES.map((a) => (
        <button
          key={a}
          type="button"
          role="radio"
          aria-checked={current === a}
          className="ep-appearance-opt"
          onClick={() => setAppearanceWithCrossfade(a)}
        >
          {APPEARANCE_LABELS[a]}
        </button>
      ))}
    </div>
  );
}
