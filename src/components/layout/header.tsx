import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useMenuLock } from "../../hooks/use-menu-lock";
import { usePathname } from "../../hooks/use-pathname";
import { ACADEMY_NAV, NAV } from "../../lib/navigation";
import { inAcademy } from "../../lib/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

/* The site's chrome: one header and one footer for the whole site. The
   Academy is a section of the site, reached from the main navigation; on its
   pages a second row lists the Academy's own pages. */

export function Header() {
	const [open, setOpen] = useState(false);
	const academy = inAcademy(usePathname());
	/* inside the Academy the header's action is enrolling; everywhere else it is
	   starting a project */
	const cta = academy
		? ({ to: "/enrol", label: "Enrol" } as const)
		: ({ to: "/contact", label: "Start a project" } as const);
	const close = () => setOpen(false);

	useMenuLock(open, setOpen);

	return (
		<header className="site-header" id="site-header" data-menu-open={open}>
			<div className="wrap flex items-center justify-between gap-4 h-[68px]">
				<Link
					to="/"
					className="flex items-center shrink-0"
					aria-label="NexaHubTech home"
					onClick={close}
				>
					<Logo height={26} />
				</Link>

				<nav className="hidden lg:flex items-center gap-1" aria-label="Main">
					{NAV.map((n) => (
						<Link
							key={n.to}
							to={n.to}
							className={`nav-link${"section" in n && academy ? " is-active" : ""}`}
							activeProps={{ className: "nav-link is-active" }}
						>
							{n.label}
						</Link>
					))}
				</nav>

				<div className="hidden lg:flex items-center gap-3">
					<ThemeToggle />
					<Link to={cta.to} className="btn btn-primary whitespace-nowrap">
						{cta.label}
					</Link>
				</div>

				<div className="flex items-center gap-2 lg:hidden">
					<ThemeToggle />
					<MenuButton open={open} onToggle={() => setOpen((v) => !v)} />
				</div>
			</div>

			{academy ? <AcademyBar /> : null}

			<div className="mobile-menu lg:hidden" id="mobile-menu" hidden={!open}>
				<nav className="wrap flex flex-col py-3" aria-label="Main">
					{NAV.map((n) => (
						<Link
							key={n.to}
							to={n.to}
							className="mobile-link"
							activeProps={{ className: "mobile-link is-active" }}
							onClick={close}
						>
							{n.label}
						</Link>
					))}
					<Link to={cta.to} className="btn btn-primary mt-4" onClick={close}>
						{cta.label}
					</Link>
				</nav>
			</div>
		</header>
	);
}

/* the three-bar button that opens the phone menu; styled into a cross when open */
function MenuButton({
	open,
	onToggle,
}: {
	open: boolean;
	onToggle: () => void;
}) {
	return (
		<button
			type="button"
			className="menu-btn"
			aria-label={open ? "Close menu" : "Open menu"}
			aria-expanded={open}
			aria-controls="mobile-menu"
			data-open={open}
			onClick={onToggle}
		>
			<span />
			<span />
			<span />
		</button>
	);
}

/* The Academy's second row. It scrolls sideways on a phone rather than
   wrapping, so it never takes more than one line. */
function AcademyBar() {
	return (
		<div className="academy-bar">
			<nav
				className="wrap flex items-center gap-1 overflow-x-auto"
				aria-label="NexaHubTech Academy"
			>
				<span className="academy-bar-name">Academy</span>
				{ACADEMY_NAV.map((n) => (
					<Link
						key={n.to}
						to={n.to}
						className="sub-link"
						activeProps={{ className: "sub-link is-active" }}
						activeOptions={{ exact: "exact" in n && n.exact }}
					>
						{n.label}
					</Link>
				))}
			</nav>
		</div>
	);
}
