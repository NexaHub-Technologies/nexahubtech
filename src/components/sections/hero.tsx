import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Eyebrow } from "../ui/headings";

type Action = { to: string; label: string };

/* a front page's opening: the pitch and its two actions on one side, a
   figure on the other */
export function Hero({
	eyebrow,
	title,
	lead,
	primary,
	secondary,
	figure,
	note,
}: {
	eyebrow: string;
	title: ReactNode;
	lead: string;
	primary: Action;
	secondary: Action;
	figure: ReactNode;
	note?: string;
}) {
	return (
		<section className="wrap pt-12 pb-14 md:pt-16 md:pb-20">
			<div className="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-center">
				<div>
					<Eyebrow>{eyebrow}</Eyebrow>
					<h1 className="h1 mt-4">{title}</h1>
					<p className="lead mt-5 text-[1.12rem] max-w-[34rem]">{lead}</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Link to={primary.to} className="btn btn-primary">
							{primary.label}
						</Link>
						<Link to={secondary.to} className="btn btn-ghost">
							{secondary.label}
						</Link>
					</div>
					{note ? <p className="muted-note mt-6">{note}</p> : null}
				</div>
				<div>{figure}</div>
			</div>
		</section>
	);
}
