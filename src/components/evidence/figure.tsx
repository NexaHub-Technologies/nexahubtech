/* Slots for evidence — photos, screenshots, logos, portraits.

   Every slot is a <Figure>. Give it a `src` and it shows the real image; leave
   `src` out and it draws a labelled placeholder of the same shape, so the page
   keeps its layout while the real material is being gathered. The label says
   what belongs there, so whoever fills the slot knows what to shoot or export.

   To fill a slot: put the file under public/images/ and set `src` in
   src/lib/evidence.ts (or on the <Figure> itself). Nothing else changes. */

import { Placeholder } from "./placeholder";

export type FigureKind =
	| "photo"
	| "screenshot"
	| "phone"
	| "portrait"
	| "logo"
	| "graphic";

export interface FigureSpec {
	/* path under public/, e.g. "/images/centre/room.jpg". Absent = placeholder. */
	src?: string;
	/* what the image shows, for screen readers — and the placeholder's label */
	alt: string;
	kind: FigureKind;
	/* width / height, e.g. "4 / 3" */
	ratio?: string;
}

const DEFAULT_RATIO: Record<FigureKind, string> = {
	photo: "4 / 3",
	screenshot: "16 / 10",
	phone: "9 / 19",
	portrait: "4 / 5",
	logo: "3 / 1",
	graphic: "4 / 3",
};

export function Figure({
	src,
	alt,
	kind,
	ratio,
	className = "",
	caption,
}: FigureSpec & { className?: string; caption?: string }) {
	const r = ratio ?? DEFAULT_RATIO[kind];
	return (
		<figure className={`figure figure-${kind} ${className}`}>
			<div className="figure-frame" style={{ aspectRatio: r }}>
				{src ? (
					<img src={src} alt={alt} loading="lazy" className="figure-img" />
				) : (
					<Placeholder kind={kind} label={alt} />
				)}
			</div>
			{caption ? (
				<figcaption className="figure-caption">{caption}</figcaption>
			) : null}
		</figure>
	);
}
