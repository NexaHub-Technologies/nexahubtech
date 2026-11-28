import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Eyebrow } from "./headings";

type Action = { to: string; label: string };

/* the dark closing band most pages end on: a heading, a line, and the way to act */
export function ClosingCTA({
	title,
	lead,
	primary,
	secondary,
}: {
	title: string;
	lead: string;
	primary: Action;
	secondary?: Action;
}) {
	return (
		<section className="wrap section">
			<div className="cta-stage p-8 md:p-12 flex flex-col md:flex-row gap-8 md:items-center justify-between">
				<div className="max-w-[36rem]">
					<h2 className="h2">{title}</h2>
					<p className="lead mt-3">{lead}</p>
				</div>
				<div className="flex flex-wrap gap-3 shrink-0">
					<Link to={primary.to} className="btn btn-primary">
						{primary.label}
					</Link>
					{secondary ? (
						<Link to={secondary.to} className="btn btn-ghost">
							{secondary.label}
						</Link>
					) : null}
				</div>
			</div>
		</section>
	);
}

/* A lighter banner for the next step: the pitch on the left, the actions
   (children) on the right. `tone="learn"` tints it for the Academy. */
export function CtaBanner({
	eyebrow,
	title,
	lead,
	tone,
	children,
}: {
	eyebrow?: string;
	title: ReactNode;
	lead: ReactNode;
	tone?: "learn";
	children: ReactNode;
}) {
	return (
		<section className="wrap py-14">
			<div
				className={`card${tone === "learn" ? " panel-learn" : ""} p-8 md:p-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between`}
			>
				<div className="max-w-[36rem]">
					{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
					<h2 className={`display text-[1.6rem]${eyebrow ? " mt-3" : ""}`}>
						{title}
					</h2>
					<p className="lead text-[0.97rem] mt-2">{lead}</p>
				</div>
				<div className="flex flex-wrap gap-3 shrink-0">{children}</div>
			</div>
		</section>
	);
}
