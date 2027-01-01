import { cn } from "../../lib/utils";

/* A list of points, each behind a tick in the accent tint. `tone` picks the
   tick's colour: "learn" for the Academy, "build" for the studio. */
export function CheckList({
	items,
	tone = "learn",
	className,
	itemClassName,
}: {
	items: readonly string[];
	tone?: "learn" | "build";
	className?: string;
	itemClassName?: string;
}) {
	return (
		<ul className={className}>
			{items.map((item) => (
				<li key={item} className={cn("feat", itemClassName)}>
					<span className={`mk mk-${tone}`} aria-hidden="true">
						✓
					</span>
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

/* A quiet numbered list of steps, each a short heading and a line under it.
   `size="sm"` is for steps nested under a section's own sub-heading. */
export function StepList({
	steps,
	size = "md",
	label,
	className,
}: {
	steps: readonly { t: string; d: string }[];
	size?: "md" | "sm";
	/* names the list for screen readers, when nothing on the page does */
	label?: string;
	className?: string;
}) {
	return (
		<ol className={cn("steps", className)} aria-label={label}>
			{steps.map((s) => (
				<li key={s.t}>
					{size === "md" ? (
						<h3 className="h3">{s.t}</h3>
					) : (
						<h4 className="font-bold text-ink">{s.t}</h4>
					)}
					<p
						className={`lead mt-1 ${size === "md" ? "text-[0.97rem]" : "text-[0.95rem]"}`}
					>
						{s.d}
					</p>
				</li>
			))}
		</ol>
	);
}
