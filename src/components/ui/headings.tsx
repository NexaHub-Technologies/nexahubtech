import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

/* The label above a heading. Its rule takes the arm's cue colour: the
   Studio's on Studio pages and the Academy's on Academy pages. Pass `arm`
   when a label names the other arm, e.g. an Academy pointer on a Studio page. */
export type Arm = "studio" | "academy";

export function Eyebrow({ children, arm }: { children: ReactNode; arm?: Arm }) {
	return (
		<span className={arm ? `eyebrow is-${arm}` : "eyebrow"}>{children}</span>
	);
}

/* A section's heading block: label, heading, optional intro. `size="md"` is
   the smaller heading used inside a page's body, beneath its main sections. */
export function SectionHead({
	eyebrow,
	arm,
	title,
	intro,
	size = "lg",
	className,
}: {
	eyebrow?: ReactNode;
	arm?: Arm;
	title: ReactNode;
	intro?: ReactNode;
	size?: "lg" | "md";
	className?: string;
}) {
	return (
		<div className={cn("max-w-[42rem]", className)}>
			{eyebrow ? <Eyebrow arm={arm}>{eyebrow}</Eyebrow> : null}
			{size === "lg" ? (
				<h2 className="h2 mt-3">{title}</h2>
			) : (
				<h2 className="shout shout-md mt-4">{title}</h2>
			)}
			{intro ? <p className="lead mt-4">{intro}</p> : null}
		</div>
	);
}

/* The title block every inner page opens with. `children` sits under the
   intro, in the same column: the page's actions, or an on-this-page nav. */
export function PageHead({
	eyebrow,
	title,
	intro,
	children,
}: {
	eyebrow?: ReactNode;
	title: ReactNode;
	intro?: ReactNode;
	children?: ReactNode;
}) {
	return (
		<section className="wrap page-head">
			<div className="max-w-[46rem]">
				{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
				<h1 className="h1 mt-3">{title}</h1>
				{intro ? (
					<p className="lead mt-6 text-[1.1rem] max-w-[38rem]">{intro}</p>
				) : null}
				{children}
			</div>
		</section>
	);
}
