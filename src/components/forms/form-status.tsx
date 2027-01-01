import type { ReactNode } from "react";
import { ExternalLink } from "../ui/links";

/* What a form turns into once it has been submitted: a confirmation, or —
   when our inbox could not be reached — the same message ready to send from
   the visitor's own mail app or WhatsApp. */

function StatusPanel({
	icon,
	title,
	children,
}: {
	icon: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="card panel-learn p-8 text-center">
			<div
				className="w-14 h-14 rounded-2xl grid place-items-center mx-auto"
				style={{ background: "var(--marigold)", color: "#ffffff" }}
				aria-hidden="true"
			>
				<span className="text-2xl">{icon}</span>
			</div>
			<h3 className="display text-[1.5rem] mt-4">{title}</h3>
			{children}
		</div>
	);
}

/* `children` is the confirmation; `actions` are the buttons under it */
export function SentPanel({
	title,
	children,
	actions,
}: {
	title: string;
	children: ReactNode;
	actions: ReactNode;
}) {
	return (
		<StatusPanel icon="✓" title={title}>
			<p className="lead mt-2 max-w-[30rem] mx-auto">{children}</p>
			<div className="mt-6 flex flex-wrap gap-3 justify-center">{actions}</div>
		</StatusPanel>
	);
}

/* `children` says what went wrong and that nothing was lost */
export function HandoffPanel({
	handoff,
	children,
	onBack,
}: {
	handoff: { mailto: string; whatsapp: string };
	children: ReactNode;
	onBack: () => void;
}) {
	return (
		<StatusPanel icon="✉" title="Couldn't send that automatically.">
			<p className="lead mt-2 max-w-[30rem] mx-auto">{children}</p>
			<div className="mt-6 flex flex-wrap gap-3 justify-center">
				<a href={handoff.mailto} className="btn btn-primary">
					Open in mail app
				</a>
				<ExternalLink href={handoff.whatsapp} className="btn btn-teal">
					Send on WhatsApp
				</ExternalLink>
			</div>
			<button type="button" className="btn btn-ghost mt-4" onClick={onBack}>
				Back to the form
			</button>
		</StatusPanel>
	);
}
