import type { ReactNode } from "react";

/* what a detail page shows for a slug that matches nothing; `children` is
   the way back, usually a link to the listing */
export function NotFound({
	title,
	body,
	children,
}: {
	title: string;
	body: string;
	children: ReactNode;
}) {
	return (
		<section className="wrap page-head">
			<h1 className="display text-[2.6rem]">{title}</h1>
			<p className="lead mt-4">{body}</p>
			{children}
		</section>
	);
}
