import { type RefObject, useEffect, useRef } from "react";
import { followPointerGlow, fullBleedOrigin } from "../lib/pointer-glow";

/* React bindings for lib/pointer-glow.ts, which does the work. */

/* The studio hero's mark: a brighter copy of the mark sits on top, shown only
   in a soft circle around the mouse, so the glow drifts after the pointer and
   lights the lines it passes. The hero (the mark's parent) carries the moving
   halo; the mark carries the brighter lines. */
export function useMarkGlow(): RefObject<HTMLDivElement | null> {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const mark = ref.current;
		const hero = mark?.parentElement;
		if (!mark || !hero) return;
		return followPointerGlow({
			area: hero,
			layers: [{ el: hero }, { el: mark }],
		});
	}, []);
	return ref;
}

/* The Academy's pages carry its doodle pattern behind their opening section,
   with a soft glow that follows the mouse across it. Attach the ref to the
   element whose first child is the opening section — the page's <main>. */
export function useOpeningGlow(
	enabled: boolean,
): RefObject<HTMLElement | null> {
	const ref = useRef<HTMLElement>(null);
	useEffect(() => {
		const main = ref.current;
		if (!enabled || !main) return;
		/* the opening section is looked up on every move rather than once:
		   after a click through to another page it is a different element,
		   and the new page may not have rendered yet when this runs */
		const opening = () => {
			const el = main.firstElementChild;
			return el instanceof HTMLElement ? el : null;
		};
		return followPointerGlow({
			area: main,
			layers: [{ el: opening, origin: fullBleedOrigin }],
			// the pattern only covers the opening, edge to edge
			isInside: (_x, y) => {
				const box = opening()?.getBoundingClientRect();
				return !!box && y >= box.top && y <= box.bottom;
			},
		});
	}, [enabled]);
	return ref;
}
