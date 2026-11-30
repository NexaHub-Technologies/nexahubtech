import { createLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, Ref } from "react";
import { cn } from "../../lib/utils";

/* the arrow after a "see more" link — decoration, so hidden from screen
   readers. Use it on its own where the link is a whole card. */
export function Arrow() {
	return <i aria-hidden="true">→</i>;
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
	ref?: Ref<HTMLAnchorElement>;
};

function ViewLinkAnchor({ className, children, ...rest }: AnchorProps) {
	return (
		<a {...rest} className={cn("view-link", className)}>
			{children} <Arrow />
		</a>
	);
}

/* The site's quiet "see more" link: text, then an arrow. A router Link, so
   it takes `to`, `params`, `hash` and `search` exactly as Link does. */
export const ViewLink = createLink(ViewLinkAnchor);

/* a link to another site, opened in a new tab */
export function ExternalLink({ children, ...rest }: AnchorProps) {
	return (
		<a target="_blank" rel="noreferrer" {...rest}>
			{children}
		</a>
	);
}
