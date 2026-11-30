import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CONTACT, MOTTO, TAGLINE } from "../lib/contact";
import { ARM_HOME, ARM_LABEL, ARM_NAME, type SiteMode } from "../lib/mode";
import { useMode } from "./mode";

export { CONTACT, MOTTO };

/* shared site chrome + small hooks, used by the root layout and pages */

/* The mark and the name. On the Academy's pages the name gains its division —
   "NexaHubTech Academy" — so a visitor always knows which business they are in. */
export function Logo({
	height = 26,
	wordmark = "1.12rem",
	arm = "build",
}: {
	height?: number;
	wordmark?: string;
	arm?: SiteMode;
}) {
	return (
		<span className="flex items-center gap-2.5">
			<img
				src="/logo-main.svg"
				alt=""
				height={height}
				style={{ height, width: "auto" }}
				className="site-logo"
			/>
			<span className="display site-wordmark" style={{ fontSize: wordmark }}>
				NexaHubTech
				{arm === "learn" ? (
					<span className="site-subbrand">Academy</span>
				) : null}
			</span>
		</span>
	);
}

export const NAV = [
	{ to: "/", label: "Home", side: "build", exact: true },
	{ to: "/services", label: "Services", side: "build" },
	/* /work is deliberately absent while client naming is unconfirmed — the route
	   still exists and still claims the build arm, so restoring it is this line:
	   { to: "/work", label: "Work", side: "build" }, */
	{ to: "/approach", label: "Approach", side: "build" },
	{ to: "/about", label: "About", side: "build" },
	/* Organisations lives in the footer and on the pages that need it */
	{ to: "/academy", label: "Home", side: "learn", exact: true },
	{ to: "/courses", label: "Courses", side: "learn" },
	{ to: "/fees", label: "Pricing", side: "learn" },
	{ to: "/cbt", label: "CBT prep", side: "learn" },
	{ to: "/academy/about", label: "About", side: "learn" },
	{ to: "/contact", label: "Contact" },
] as const satisfies readonly {
	to: string;
	label: string;
	side?: SiteMode;
	/* a home link is only active on its own page, not on every page below it */
	exact?: boolean;
}[];

/* the Academy's other pages — in the footer, without crowding the header */
export const LEARN_MORE = [
	{ to: "/for-business", label: "Organisations" },
] as const;

/* each side shows only its own routes. The other side's pages stay reachable by URL —
   landing on one flips the mode, so the visitor never hits a nav that disowns the page
   they are on. */
export function navFor(mode: SiteMode) {
	return NAV.filter((n) => !("side" in n) || n.side === mode);
}

/* the header's primary action follows the arm you are in */
export const CTA_BY_MODE = {
	learn: { to: "/enrol", label: "Enrol" },
	build: { to: "/contact", label: "Start a project" },
} as const;

/* the switch between NexaHubTech's two arms. The studio comes first — it
   carries the company's name — and each side lands on its own front page. */
export function ModeSwitch({ className = "" }: { className?: string }) {
	const { mode, setMode } = useMode();
	return (
		<fieldset className={`mode-switch ${className}`}>
			<legend className="sr-only">
				Switch between the NexaHubTech studio and NexaHubTech Academy
			</legend>
			{(["build", "learn"] as const).map((m) => (
				<button
					key={m}
					type="button"
					data-on={mode === m}
					aria-pressed={mode === m}
					title={ARM_NAME[m]}
					onClick={() => setMode(m)}
				>
					{ARM_LABEL[m]}
				</button>
			))}
		</fieldset>
	);
}

function XIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			width="15"
			height="15"
			fill="currentColor"
			aria-hidden="true"
		>
			<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
		</svg>
	);
}

function InstagramIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			aria-hidden="true"
		>
			<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
			<circle cx="12" cy="12" r="4.2" />
			<circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
		</svg>
	);
}

function TikTokIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			width="15"
			height="15"
			fill="currentColor"
			aria-hidden="true"
		>
			<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
		</svg>
	);
}

export const SOCIALS = [
	{ label: "X", href: "https://x.com/nexahubtech", icon: XIcon },
	{
		label: "Instagram",
		href: "https://www.instagram.com/nexahubtech",
		icon: InstagramIcon,
	},
	{
		label: "TikTok",
		href: "https://www.tiktok.com/@nexahubtech",
		icon: TikTokIcon,
	},
] as const;

export function Header() {
	const [open, setOpen] = useState(false);
	const { mode } = useMode();
	const cta = CTA_BY_MODE[mode];
	const nav = navFor(mode);

	useEffect(() => {
		document.documentElement.classList.add("js");
		const header = document.getElementById("site-header");
		const onScroll = () =>
			header?.classList.toggle("scrolled", window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	/* while the mobile menu is open: lock scroll, close on Escape or on
	   resize up to the desktop breakpoint */
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		const onResize = () => {
			if (window.innerWidth >= 1024) setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		window.addEventListener("resize", onResize);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			window.removeEventListener("resize", onResize);
			document.body.style.overflow = "";
		};
	}, [open]);

	return (
		<header className="site-header" id="site-header" data-menu-open={open}>
			<div className="wrap nav-island flex items-center justify-between gap-3 h-[64px]">
				<Link
					to={ARM_HOME[mode]}
					className="flex items-center shrink-0"
					aria-label={`${ARM_NAME[mode]} home`}
					onClick={() => setOpen(false)}
				>
					<Logo height={26} arm={mode} />
				</Link>

				<nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
					{nav.map((n) => {
						const side = "side" in n && n.side === mode ? " is-side" : "";
						return (
							<Link
								key={n.to}
								to={n.to}
								className={`nav-link${side}`}
								activeProps={{ className: `nav-link is-active${side}` }}
								activeOptions={{ exact: "exact" in n && n.exact }}
							>
								{n.label}
							</Link>
						);
					})}
				</nav>

				<div className="hidden lg:flex items-center gap-3">
					<ModeSwitch />
					{/* below xl the header needs the room; the menu and every page
					    still carry the call to action */}
					<span className="hidden xl:block">
						<Link to={cta.to} className="btn btn-blast whitespace-nowrap">
							{cta.label}
						</Link>
					</span>
				</div>

				<div className="flex items-center gap-2 lg:hidden">
					<ModeSwitch className="is-compact" />
					<button
						type="button"
						className="menu-btn"
						aria-label={open ? "Close menu" : "Open menu"}
						aria-expanded={open}
						aria-controls="mobile-menu"
						data-open={open}
						onClick={() => setOpen((v) => !v)}
					>
						<span />
						<span />
						<span />
					</button>
				</div>
			</div>

			<div className="mobile-menu lg:hidden" id="mobile-menu" hidden={!open}>
				<nav className="wrap flex flex-col py-3">
					{nav.map((n) => {
						const side = "side" in n && n.side === mode ? " is-side" : "";
						return (
							<Link
								key={n.to}
								to={n.to}
								className={`mobile-link${side}`}
								activeProps={{ className: `mobile-link is-active${side}` }}
								activeOptions={{ exact: "exact" in n && n.exact }}
								onClick={() => setOpen(false)}
							>
								{n.label}
							</Link>
						);
					})}
					<Link
						to={cta.to}
						className="btn btn-blast mt-4"
						onClick={() => setOpen(false)}
					>
						{cta.label}
					</Link>
				</nav>
			</div>
		</header>
	);
}

export function Footer() {
	const { mode } = useMode();
	const nav = navFor(mode);
	return (
		<footer className="footer mt-10">
			<div className="wrap py-12 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
				<div>
					<Link
						to={ARM_HOME[mode]}
						className="flex items-center"
						aria-label={`${ARM_NAME[mode]} home`}
					>
						<Logo height={24} arm={mode} />
					</Link>
					{mode === "learn" ? (
						<p className="text-[0.85rem] text-mute mt-2">
							The training arm of{" "}
							<Link to="/" className="underline">
								NexaHubTech
							</Link>
						</p>
					) : null}
					<p className="text-[0.9rem] text-mute mt-2">{TAGLINE[mode]}</p>
					<p className="text-[0.85rem] text-mute mt-3">{CONTACT.address}</p>
					<a
						className="text-[0.85rem] text-mute hover:underline"
						href={CONTACT.websiteHref}
					>
						{CONTACT.website}
					</a>
				</div>
				<nav className="flex flex-wrap items-center gap-6">
					{nav.map((n) => (
						<Link key={n.to} to={n.to} className="nav-link">
							{n.label}
						</Link>
					))}
					{mode === "learn"
						? LEARN_MORE.map((n) => (
								<Link key={n.to} to={n.to} className="nav-link">
									{n.label}
								</Link>
							))
						: null}
				</nav>
				<div className="flex flex-col items-start md:items-end gap-3">
					<div className="flex gap-2.5">
						{SOCIALS.map((s) => (
							<a
								key={s.label}
								href={s.href}
								target="_blank"
								rel="noreferrer"
								className="social-btn"
								aria-label={`NexaHubTech on ${s.label}`}
							>
								<s.icon />
							</a>
						))}
					</div>
					<p className="text-[0.85rem] text-mute">© 2026 NexaHubTech</p>
					<p className="text-[0.78rem] text-mute">RC {CONTACT.rc}</p>
					<p className="text-[0.78rem] text-mute">
						<Link to="/privacy" className="hover:underline">
							Privacy Policy
						</Link>{" "}
						·{" "}
						<Link to="/terms" className="hover:underline">
							Terms of Service
						</Link>
					</p>
					<Link
						to={mode === "build" ? ARM_HOME.learn : ARM_HOME.build}
						className="cross-link"
					>
						{mode === "build"
							? "Looking to learn? Visit NexaHubTech Academy"
							: "Need software built? Visit NexaHubTech"}
						<i aria-hidden="true"> →</i>
					</Link>
				</div>
			</div>
			{/* the name, as big as the page allows: a sign-off, not content */}
			<div className="wrap footer-word" aria-hidden="true">
				NexaHubTech
			</div>
		</footer>
	);
}

/* reveal-on-scroll — call once per page; re-runs on client navigation */
export function useReveal() {
	useEffect(() => {
		document.documentElement.classList.add("js");
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) {
						e.target.classList.add("in-view");
						io.unobserve(e.target);
					}
				}
			},
			/* threshold MUST stay 0. A fractional threshold is a proportion of the
			   *element*, so anything taller than viewport ÷ threshold can never reach
			   it: it stays at opacity 0 for ever and the section renders blank. At
			   0.12 that ceiling is about eight screens — an 8068px article needed
			   968px visible in a 656px window and never revealed. The rootMargin
			   already supplies the "don't fire too early" behaviour, and unlike a
			   fractional threshold it does not depend on how tall the element is. */
			{ rootMargin: "0px 0px -10% 0px", threshold: 0 },
		);

		const observe = () => {
			for (const el of document.querySelectorAll(".reveal:not(.in-view)")) {
				io.observe(el);
			}
		};

		observe();

		const mo = new MutationObserver(observe);
		mo.observe(document.body, { childList: true, subtree: true });

		return () => {
			mo.disconnect();
			io.disconnect();
		};
	}, []);
}

/* small shared building blocks */

export function Eyebrow({
	children,
	variant = "learn",
}: {
	children: React.ReactNode;
	variant?: "learn" | "build" | "plain";
}) {
	const cls =
		variant === "build"
			? "eyebrow is-build"
			: variant === "plain"
				? "eyebrow is-plain"
				: "eyebrow";
	return <span className={cls}>{children}</span>;
}
