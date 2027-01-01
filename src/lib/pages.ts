import { APPROACH } from "./approach";
import { BUSINESS_OFFERS } from "./business";
import { CBT_FROM_PRICE } from "./cbt";
import { CONTACT } from "./contact";
import {
	COURSE_COUNT_WORD_CAP,
	COURSES,
	type Course,
	deliveryPhrase,
	formatNaira,
	lowestFee,
	priceLabel,
} from "./courses";
import { SERVICES, type ServiceLine } from "./services";

/* Every page the site serves, described once. A route's <head>, the sitemap, the
   schema knowledge graph, llms.txt and the markdown mirrors all read from here,
   so a page cannot be retitled in one of them and left behind in the others.

   Every route renders on the server (a test forbids ssr: false), but the
   discovery files — sitemap, llms.txt, schema graph, markdown mirrors — are
   built from this registry rather than from the rendered pages. What is
   declared here is therefore much of what a search engine or an AI agent reads
   about a page, which is why it is data and not strings scattered across
   routes. */

export interface Page {
	path: string;
	/* the short name — used for breadcrumbs and as the link text in llms.txt */
	name: string;
	title: string;
	description: string;
	/* per-route share card from public/og/, generated from `card` by
	   scripts/generate-og-images.ts */
	image: string;
	card: Card;
	/* the schema.org WebPage subtype that says what kind of page this is */
	kind: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
	/* reachable but kept out of search results and every discovery file */
	noindex?: boolean;
}

/* What the share card says. The headline and accent are the page's own <h1>, so
   a shared link previews with the words the visitor then lands on; counts and
   prices are read from the content modules so the card cannot go stale. */
export interface Card {
	eyebrow: string;
	headline: string;
	/* the highlighted second half of the headline, if the page has one */
	accent?: string;
	sub: string;
}

/* the cheapest course, read from the price list so the share card cannot go stale */
const cheapestCourse = formatNaira(Math.min(...COURSES.map(lowestFee)));

export const PAGES = {
	home: {
		path: "/",
		name: "Home",
		title: "NexaHubTech — Software Development Company in Abuja, Nigeria",
		description:
			"NexaHubTech designs, builds and maintains software for businesses and founders, from Abuja, Nigeria.",
		image: "/og/home.jpg",
		card: {
			eyebrow: "Software development company",
			headline: "Software, built",
			accent: "properly.",
			sub: `${SERVICES.map((s) => s.t).join(" · ")} · ${CONTACT.website}`,
		},
		kind: "WebPage",
	},
	academy: {
		path: "/academy",
		name: "NexaHubTech Academy",
		title: "NexaHubTech Academy — Live Tech Courses, Virtual or In-House",
		description:
			"Live tech courses, virtual or in-house in Kubwa, Abuja: software, data, office and video. Start any day.",
		image: "/og/academy.jpg",
		card: {
			eyebrow: "Live, instructor-led courses",
			headline: "Learn tech,",
			accent: "the right way.",
			sub: `Virtual or in-house · courses from ${cheapestCourse} · ${CONTACT.website}/academy`,
		},
		kind: "WebPage",
	},
	courses: {
		path: "/courses",
		name: "Courses",
		title: "Courses — NexaHubTech Academy",
		description:
			"Every NexaHubTech Academy course, from computer basics to React, data and video. Virtual or in-house.",
		image: "/og/courses.jpg",
		card: {
			eyebrow: "Our courses",
			headline: "Find your",
			accent: "course.",
			sub: `${COURSE_COUNT_WORD_CAP} courses · virtual or in-house · start any day`,
		},
		kind: "CollectionPage",
	},
	cbt: {
		path: "/cbt",
		name: "WAEC & JAMB CBT Training",
		title: "WAEC & JAMB CBT Training in Kubwa, Abuja — NexaHubTech Academy",
		description:
			"WAEC and JAMB CBT Training in Kubwa, Abuja: timed mock exams and past questions before the real day.",
		image: "/og/cbt.jpg",
		card: {
			eyebrow: "WAEC & JAMB CBT Training",
			headline: "Walk into your CBT exam",
			accent: "already at ease.",
			sub: `Phase 2, F01 Building Materials Market, Kubwa · mock exams from ${CBT_FROM_PRICE}`,
		},
		kind: "FAQPage",
	},
	pricing: {
		path: "/pricing",
		name: "Pricing",
		title: "Pricing — NexaHubTech Academy",
		description:
			"One fee for the whole course, virtual or in-house, paid in full or in parts. Plus CBT Training and group rates.",
		image: "/og/pricing.jpg",
		card: {
			eyebrow: "Pricing",
			headline: "Simple pricing,",
			accent: "no surprises.",
			sub: `Courses from ${cheapestCourse} · pay in full or in instalments`,
		},
		kind: "WebPage",
	},
	forBusiness: {
		path: "/for-business",
		name: "Organisations",
		title: "Training for Organisations — NexaHubTech Academy",
		description:
			"Train your staff or students: Microsoft Office at your office, CBT Training for schools, or a group course.",
		image: "/og/for-business.jpg",
		card: {
			eyebrow: "For organisations",
			headline: "Train your team,",
			accent: "properly.",
			sub: BUSINESS_OFFERS.map((o) => o.t).join(" · "),
		},
		kind: "WebPage",
	},
	enrol: {
		path: "/enrol",
		name: "Enrol",
		title: "Enrol — NexaHubTech Academy",
		description:
			"Apply for a NexaHubTech Academy course: in-house, virtual or hybrid. We’ll agree your start date and times.",
		image: "/og/enrol.jpg",
		card: {
			eyebrow: "Enrolment",
			headline: "Apply for a",
			accent: "place.",
			sub: "Pick a course · tell us about you · start any time",
		},
		kind: "WebPage",
	},
	services: {
		path: "/services",
		name: "Services",
		title: "Services — NexaHubTech",
		description:
			"Custom software, websites, mobile apps and APIs, plus strategy, automation, cloud and support after launch.",
		image: "/og/services.jpg",
		card: {
			eyebrow: "Our Services",
			headline: "Software, built",
			accent: "properly.",
			sub: SERVICES.map((s) => s.t).join(" · "),
		},
		kind: "CollectionPage",
	},
	approach: {
		path: "/approach",
		name: "Our Approach",
		title: "Our Approach — NexaHubTech",
		description:
			"How NexaHubTech works: we agree what should be built, and why, before any of it is written.",
		image: "/og/approach.jpg",
		card: {
			eyebrow: "How we work",
			headline: "We settle what should be built",
			accent: "before we build it.",
			sub: APPROACH.map((p) => p.t).join(" → "),
		},
		kind: "WebPage",
	},
	about: {
		path: "/about",
		name: "About",
		title: "About — NexaHubTech",
		description:
			"A software studio and NexaHubTech Academy, in Kubwa, Abuja. Meet the team and see how we work.",
		image: "/og/about.jpg",
		card: {
			eyebrow: "Who we are",
			headline: "A software company,",
			accent: "built properly.",
			sub: "A software studio · and an Academy",
		},
		kind: "AboutPage",
	},
	contact: {
		path: "/contact",
		name: "Contact",
		title: "Contact — NexaHubTech",
		description:
			"Start a software project with the studio, or ask NexaHubTech Academy about a course.",
		image: "/og/contact.jpg",
		card: {
			eyebrow: "Two ways in",
			headline: "Let’s talk.",
			sub: `${CONTACT.email} · ${CONTACT.phoneDisplay}`,
		},
		kind: "ContactPage",
	},
	privacy: {
		path: "/privacy",
		name: "Privacy Policy",
		title: "Privacy Policy — NexaHubTech",
		description:
			"What personal data NexaHubTech collects, why, who we share it with, and your rights under the NDPA.",
		image: "/og/privacy.jpg",
		card: {
			eyebrow: "Legal",
			headline: "Privacy Policy",
			sub: "What we collect · why · your rights",
		},
		kind: "WebPage",
	},
	terms: {
		path: "/terms",
		name: "Terms of Service",
		title: "Terms of Service — NexaHubTech",
		description:
			"The terms for applying to NexaHubTech Academy, taking live classes and using the student portal.",
		image: "/og/terms.jpg",
		card: {
			eyebrow: "Legal",
			headline: "Terms of Service",
			sub: "Enrolment · fees · classes · your account",
		},
		kind: "WebPage",
	},
	work: {
		path: "/work",
		name: "Our Work",
		title: "Our Work — NexaHubTech",
		description:
			"Case studies: a cooperative society platform, and Sign Me Out, a shared canvas for the sign-out day.",
		image: "/og/work.jpg",
		card: {
			eyebrow: "Our work",
			headline: "What we’ve",
			accent: "built.",
			sub: "A cooperative society platform · a shared signing canvas",
		},
		kind: "WebPage",
		/* /work is reachable by URL while it is hidden */
		noindex: true,
	},
} satisfies Record<string, Page>;

export function coursePage(course: Course): Page {
	return {
		path: `/courses/${course.slug}`,
		name: course.t,
		title: `${course.t} — NexaHubTech Academy`,
		description: course.tagline,
		image: `/og/course-${course.slug}.jpg`,
		card: {
			eyebrow: course.d ? `Course · ${course.d}` : "Course",
			headline: course.t,
			sub: `${priceLabel(course)} · ${course.duration} · ${deliveryPhrase(course)}`,
		},
		kind: "WebPage",
	};
}

export function servicePage(service: ServiceLine): Page {
	return {
		path: `/services/${service.slug}`,
		name: service.t,
		title: `${service.t} — NexaHubTech`,
		description: service.tagline,
		image: `/og/service-${service.slug}.jpg`,
		card: {
			eyebrow: "Services",
			headline: service.t,
			sub: `${service.items.length} services · NexaHubTech`,
		},
		kind: "WebPage",
	};
}

/* every page that should be found, in the order the sitemap and llms.txt list them */
export const INDEXABLE_PAGES: Page[] = [
	...[
		PAGES.home,
		PAGES.academy,
		PAGES.courses,
		PAGES.cbt,
		PAGES.pricing,
		PAGES.forBusiness,
		PAGES.enrol,
		PAGES.services,
		PAGES.approach,
		PAGES.about,
		PAGES.contact,
	],
	...COURSES.map(coursePage),
	...SERVICES.map(servicePage),
	PAGES.privacy,
	PAGES.terms,
];

export function findPage(path: string): Page | undefined {
	return INDEXABLE_PAGES.find((p) => p.path === path);
}

/* the markdown mirror of a page: /courses/pc-basics → /courses/pc-basics.md. This
   is the convention llms.txt describes for offering a page's text without its
   markup. The homepage has no segment to hang a suffix on, so it gets /home.md —
   never public/index.*: Vercel serves any index file as the directory index, and
   an index.md there replaced the live homepage with its own markdown. */
export const HOME_MARKDOWN = "/home.md";

export function markdownPath(path: string): string {
	return path === "/" ? HOME_MARKDOWN : `${path}.md`;
}
