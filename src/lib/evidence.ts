/* The evidence the site is built around, in one place.

   Every photo, screenshot, logo, quote and result the site shows is listed here.
   An entry with no `src` (or no `quote`, no `name`, no `result`) renders as a
   labelled placeholder, so the layout is finished and only the material is
   missing. Filling a slot is a one-line change in this file:

     1. Put the image under public/images/ (JPG or WebP, about 1600px wide for
        photos and screenshots; SVG or PNG for logos).
     2. Set `src` on its entry below, and correct `alt` if needed.

   Rules worth keeping:
   - Only real material. A stock photo of strangers, a mocked-up screenshot or an
     invented quote is worse than the placeholder — it is the one thing a careful
     client can catch you out on.
   - Name a client, or show their logo, only with their written permission.
   - Photograph learners only with their consent (a parent's, for under-18s). */

import type { FigureSpec } from "../components/evidence/figure";

/* ── the studio ─────────────────────────────────────────────────── */

/* logos of organisations we have built for (with permission) */
export const CLIENT_LOGOS: FigureSpec[] = [
	{ kind: "logo", alt: "Client logo" },
	{ kind: "logo", alt: "Client logo" },
	{ kind: "logo", alt: "Client logo" },
	{ kind: "logo", alt: "Client logo" },
];

/* What each case study on /work (and the front page) shows. Keyed by the slug
   in lib/work.ts. `result` is one measurable outcome, in the client's terms —
   "members onboarded in the first month", "loan approvals now take a day" —
   and is left empty until there is a real number to put in it. */
export interface CaseStudyMedia {
	cover: FigureSpec;
	phone?: FigureSpec;
	result?: string;
}

export const CASE_STUDY_MEDIA: Record<string, CaseStudyMedia> = {
	/* DOMICOOP's cover is its public landing page (domicoop.org), not the admin
	   dashboard, which holds members' names and money. Sign Me Out's is a real
	   signing space supplied by the team, with the signer's name and the
	   space's link blurred. The phone shots are the public websites. */
	domicop: {
		cover: {
			src: "/images/work/domicoop-landing.jpg",
			kind: "screenshot",
			ratio: "2 / 1",
			alt: "DOMICOOP's website: the Dominion Co-operative home page, with its member passbook of contributions, loans and dividends",
		},
		phone: {
			src: "/images/work/domicoop-phone.jpg",
			kind: "phone",
			alt: "DOMICOOP's website on a phone",
		},
	},
	"sign-me-out": {
		cover: {
			src: "/images/work/sign-me-out-board.jpg",
			kind: "screenshot",
			ratio: "2 / 1",
			alt: "A Sign Me Out signing space: signatures and messages drawn on one shared canvas",
		},
		phone: {
			src: "/images/work/sign-me-out-phone.jpg",
			kind: "phone",
			alt: "Sign Me Out’s sample signing board, on a phone",
		},
	},
};

/* which case studies the front page features, in order */
export const FEATURED_WORK = ["domicop", "sign-me-out"];

/* What clients say. Fill one in only with the client's words and permission to
   quote them; an empty entry shows a placeholder card. */
export interface Testimonial {
	quote?: string;
	name?: string;
	role?: string;
	org?: string;
	photo?: FigureSpec;
}

export const CLIENT_TESTIMONIALS: Testimonial[] = [{}, {}];

/* ── the Academy ────────────────────────────────────────────────── */

export const ACADEMY_PHOTOS = {
	hero: {
		src: "/images/academy/centre-room.jpg",
		kind: "photo",
		alt: "The learning centre in Kubwa: white desks, purple chairs, a whiteboard and a desktop computer by the window",
		ratio: "4 / 3",
	},
	room: {
		src: "/images/academy/centre-room.jpg",
		kind: "photo",
		alt: "The learning centre in Kubwa: white desks, purple chairs, a whiteboard and a desktop computer by the window",
		ratio: "4 / 3",
	},
	instructor: {
		src: "/images/academy/centre-session.jpg",
		kind: "photo",
		alt: "A session at the centre: HTML and CSS for a row of cards on the whiteboard, built on a laptop",
		ratio: "4 / 3",
	},
	outside: {
		src: "/images/academy/centre-outside.jpg",
		kind: "photo",
		alt: "The centre's front window in Kubwa, with NexaHubTech posters behind the gate",
		ratio: "4 / 3",
	},
	online: {
		src: "/images/academy/virtual-class.jpg",
		kind: "screenshot",
		alt: "A live virtual class on Google Meet: a learner shares the shop website they are building, with its HTML open beside it",
		ratio: "4 / 3",
	},
} satisfies Record<string, FigureSpec>;

/* what learners have built — a project, a site, an edit — with permission */
export interface LearnerWork {
	image: FigureSpec;
	title?: string;
	by?: string;
	course?: string;
}

export const LEARNER_WORK: LearnerWork[] = [
	{ image: { kind: "screenshot", alt: "A learner's website project" } },
	{ image: { kind: "screenshot", alt: "A learner's data dashboard" } },
	{ image: { kind: "photo", alt: "A still from a learner's edited video" } },
];

export const LEARNER_TESTIMONIALS: Testimonial[] = [{}, {}, {}];

/* ── the company ────────────────────────────────────────────────── */

/* The people. Founders first. `bio` is two sentences in plain words: what they
   do here and what they did before. */
export interface Person {
	name?: string;
	role: string;
	bio?: string;
	photo: FigureSpec;
	founder?: boolean;
}

export const TEAM: Person[] = [
	{
		name: "Divine O. Agbo",
		role: "Co-founder & Chief Executive Officer",
		founder: true,
		photo: { kind: "portrait", alt: "Portrait of Divine O. Agbo" },
	},
	{
		name: "Michael Onuoha",
		role: "Co-founder & Chief Technology Officer, Lead Technical Architect",
		founder: true,
		photo: { kind: "portrait", alt: "Portrait of Michael Onuoha" },
	},
	{
		role: "Instructor — Software & data",
		photo: {
			kind: "portrait",
			alt: "Portrait of the software & data instructor",
		},
	},
	{
		role: "Instructor — Video",
		photo: { kind: "portrait", alt: "Portrait of the video instructor" },
	},
	{
		role: "Instructor — Digital skills",
		photo: {
			kind: "portrait",
			alt: "Portrait of the digital skills instructor",
		},
	},
];

/* the office and learning centre, for About and Contact */
export const OFFICE_PHOTO: FigureSpec = {
	src: "/images/academy/centre-outside.jpg",
	kind: "photo",
	alt: "The NexaHubTech office and learning centre in Kubwa, from outside",
	ratio: "21 / 9",
};
