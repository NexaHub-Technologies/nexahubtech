import { Link } from "@tanstack/react-router";
import { CONTACT, SOCIALS, TAGLINE } from "../../lib/contact";
import { FOOTER_COLUMNS } from "../../lib/navigation";
import { ExternalLink } from "../ui/links";
import { Logo } from "./logo";
import { SocialIcon } from "./social-icons";

export function Footer() {
	return (
		<footer className="footer">
			<div className="wrap py-14 grid gap-10 md:grid-cols-[1.3fr_repeat(3,1fr)]">
				<div>
					<Link to="/" className="inline-flex" aria-label="NexaHubTech home">
						<Logo height={24} />
					</Link>
					<p className="text-[0.92rem] text-ink-soft mt-4 max-w-[18rem]">
						An Abuja-based software company building digital products for
						businesses and training tech talent.
					</p>
					<p className="text-[0.85rem] text-mute mt-4">{CONTACT.address}</p>
					<p className="text-[0.85rem] text-mute mt-1">
						<a href={`mailto:${CONTACT.email}`} className="hover:underline">
							{CONTACT.email}
						</a>{" "}
						·{" "}
						<a href={`tel:${CONTACT.phone}`} className="hover:underline">
							{CONTACT.phoneDisplay}
						</a>
					</p>
					<div className="flex gap-2 mt-5">
						{SOCIALS.map((s) => (
							<ExternalLink
								key={s.id}
								href={s.href}
								className="social-btn"
								aria-label={`NexaHubTech on ${s.label}`}
							>
								<SocialIcon id={s.id} />
							</ExternalLink>
						))}
					</div>
				</div>
				{FOOTER_COLUMNS.map((col) => (
					<nav key={col.t} aria-label={col.t}>
						<h2 className="footer-heading">{col.t}</h2>
						<ul className="mt-3 grid gap-2">
							{col.links.map((l) => (
								<li key={`${l.to}${"hash" in l ? l.hash : ""}`}>
									<Link
										to={l.to}
										hash={"hash" in l ? l.hash : undefined}
										className="footer-link"
									>
										{l.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				))}
			</div>
			<div className="wrap py-6 border-t border-[var(--line)] flex flex-col sm:flex-row gap-2 justify-between text-[0.82rem] text-mute">
				<span>
					© 2026 NexaHubTech Limited · RC {CONTACT.rc} ·{" "}
					<Link to="/privacy" className="hover:underline">
						Privacy Policy
					</Link>{" "}
					·{" "}
					<Link to="/terms" className="hover:underline">
						Terms of Service
					</Link>
				</span>
				<span>
					We Build: {TAGLINE.build} · We Teach: {TAGLINE.learn}
				</span>
			</div>
		</footer>
	);
}
