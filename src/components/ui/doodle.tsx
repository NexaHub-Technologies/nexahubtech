import { DOODLES, type DoodleName } from "../../lib/doodles";

/* The NexaHubTech code doodles — the same outlined drawings as the Academy's
   background pattern — drawn in the current colour. They follow light and
   dark mode through the accent tokens. */

/* the bare drawing, for anywhere an outline icon is wanted */
export function Doodle({
	name,
	className = "w-8 h-8",
}: {
	name: DoodleName;
	className?: string;
}) {
	const p = DOODLES[name];
	return (
		<svg
			viewBox="0 0 128 128"
			className={className}
			aria-hidden="true"
			focusable="false"
		>
			<path
				transform={p.transform}
				d={p.d}
				fill="none"
				stroke="currentColor"
				strokeWidth={p.strokeWidth}
				strokeLinejoin="round"
			/>
		</svg>
	);
}

/* a doodle on a soft tinted square, in the accent colour */
export function DoodleTile({
	name,
	className = "w-14 h-14",
}: {
	name: DoodleName;
	className?: string;
}) {
	return (
		<span className={`doodle-tile ${className}`} aria-hidden="true">
			<Doodle name={name} className="doodle-tile-art" />
		</span>
	);
}
