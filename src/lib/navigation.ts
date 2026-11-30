/* The site's navigation, in one place: the header's main row, the Academy's
   second row, and the footer's columns. Which routes make up the Academy's
   section is decided in site.ts. */

/* the main navigation — the same on every page */
export const NAV = [
	{ to: "/services", label: "Services" },
	{ to: "/work", label: "Work" },
	{ to: "/approach", label: "Approach" },
	{ to: "/academy", label: "Academy", section: true },
	{ to: "/about", label: "About" },
	{ to: "/contact", label: "Contact" },
] as const satisfies readonly {
	to: string;
	label: string;
	/* the Academy link stays active across the whole section */
	section?: boolean;
}[];

/* the Academy's own pages, shown as a second row inside the section */
export const ACADEMY_NAV = [
	{ to: "/academy", label: "Overview", exact: true },
	{ to: "/courses", label: "Courses" },
	{ to: "/pricing", label: "Pricing" },
	{ to: "/cbt", label: "CBT Training" },
	{ to: "/for-business", label: "Organisations" },
] as const satisfies readonly { to: string; label: string; exact?: boolean }[];

export const FOOTER_COLUMNS = [
	{
		t: "Studio",
		links: [
			{ to: "/services", label: "Services" },
			{ to: "/work", label: "Work" },
			{ to: "/approach", label: "How we work" },
			{ to: "/contact", label: "Start a project" },
		],
	},
	{
		t: "Academy",
		links: [
			{ to: "/academy", label: "Overview" },
			{ to: "/courses", label: "Courses" },
			{ to: "/pricing", label: "Pricing" },
			{ to: "/cbt", label: "CBT Training" },
			{ to: "/for-business", label: "Organisations" },
			{ to: "/enrol", label: "Enrol" },
		],
	},
	{
		t: "Company",
		links: [
			{ to: "/about", label: "About" },
			{ to: "/about", hash: "team", label: "Team" },
			{ to: "/contact", label: "Contact" },
		],
	},
] as const;
