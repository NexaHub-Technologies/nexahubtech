/* What the company says about itself, as data rather than JSX. The about page
   renders these, and so do the machine-readable copies of the site — the schema
   knowledge graph and the markdown mirrors under public/ — which is the only way
   those copies can be guaranteed to say the same thing as the page. */

/* The definition of the company, said once. NexaHubTech is the software
   company: it builds software for clients under its own name, and runs
   NexaHubTech Academy. It is said without the "two arms" framing, which read
   as internal structure rather than something a visitor needs. Commercially the company is
   "NexaHubTech" — the legal name, NexaHubTech Limited, belongs on contracts,
   invoices and the RC number, not in marketing copy. */
export const DEFINITION =
	"NexaHubTech is a Nigerian software company. We design, build, and maintain software for businesses, and run NexaHubTech Academy to teach practical tech skills virtually and in-house — training some of the talent that goes on to build with us.";

/* the same thing in one breath, for bios, pitches and share text */
export const ONE_LINER =
	"NexaHubTech is a software company: its studio builds software for businesses, and NexaHubTech Academy trains the people who build it.";

/* the studio — what the company does for clients */
export const STUDIO_SUMMARY =
	"The NexaHubTech studio designs, builds and maintains production software for businesses and founders — scoped carefully, built properly, and supported long after launch.";

/* the Academy, said once so every page that mentions it agrees */
export const ACADEMY_SUMMARY =
	"Through NexaHubTech Academy, we teach software development, data, office productivity, and video in live, instructor-led courses — virtual or in-house, starting any day.";

/* how the two arms relate: separate work, one standard */
export const THESIS =
	"What we build for clients shapes what we teach at NexaHubTech Academy. Real engineering problems from our client work feed directly into our lessons, and our strongest learners go on to join our team. The approach never changes: understand the problem first, then build.";

/* The vision, mission and values, in the site's own plain voice. The company
   profile words them as corporate boilerplate ("a global leading technology
   ecosystem", "cutting-edge solutions"); these say the same things the way
   the rest of the site talks, and are candid that world class is the aim,
   not yet the fact. */
export const VISION =
	"We are driven to engineer and build software businesses depend on, and whose Academy turns out people teams want to hire. We are a growing small team, but that is the standard we work to every day.";

export const MISSION =
	"We build software that solves real problems for businesses, and teach practical tech skills through NexaHubTech Academy to anyone ready to learn — at honest prices, with work we are happy to put our name to.";

/* the company's six core values, from the company profile */
export const VALUES = [
	{
		t: "Innovation",
		d: "We try new tools and ideas, and keep the ones that make the work better for the people using it.",
	},
	{
		t: "Integrity",
		d: "We say what things cost, what we can and can’t do, and we own our mistakes.",
	},
	{
		t: "Excellence",
		d: "We aim for the standard of the best teams anywhere. Where we fall short, we say so and fix it.",
	},
	{
		t: "Collaboration",
		d: "Good work comes from working closely with our clients and with each other, not from handing things over a wall.",
	},
	{
		t: "Client focus",
		d: "We judge our work by whether it helps the client or the learner, not by how it looks in our portfolio.",
	},
	{
		t: "Adaptability",
		d: "Technology and businesses change. We keep learning, and change our plans when the facts change.",
	},
];

/* the firms we work alongside, shown on the About page */
export interface Partner {
	name: string;
	/* the kind of partnership, as a short label */
	kind: string;
	d: string;
	href: string;
	/* the address as shown, without the scheme */
	site: string;
}

export const PARTNERS: Partner[] = [
	{
		name: "Coresys Technologies",
		kind: "Technology Partner",
		d: "Builds enterprise software and core systems for organisations across Nigeria, and advises them on modernising how they work.",
		href: "https://coresystech.ng/",
		site: "coresystech.ng",
	},
	{
		name: "Gateway Computers",
		kind: "Hardware & Systems",
		d: "Computers and IT equipment, business systems set-up, and equipment for learning centres, with support after it is installed.",
		href: "https://gateway-computers.com/",
		site: "gateway-computers.com",
	},
];
