import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Figure } from "../components/evidence/figure";
import { ContactForm } from "../components/forms/contact-form";
import { Eyebrow, PageHead } from "../components/ui/headings";
import { ExternalLink } from "../components/ui/links";
import { CONTACT, SOCIALS } from "../lib/contact";
import { COURSE_COUNT_WORD } from "../lib/courses";
import { OFFICE_PHOTO } from "../lib/evidence";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

export const Route = createFileRoute("/contact")({
	component: Contact,
	head: () => pageMeta(PAGES.contact),
});

function Contact() {
	return (
		<>
			<PageHead
				eyebrow="Two ways in"
				title="Let’s talk."
				intro="Whether you want to learn to build or need something built, you’re in the right place. Tell us a little about what you’re after."
			/>

			<section className="wrap py-12">
				<div className="grid lg:grid-cols-[1fr_0.85fr] gap-6 items-start">
					<ContactForm />

					<div className="grid gap-5">
						<div className="card panel-learn p-7">
							<Eyebrow arm="academy">NexaHubTech Academy</Eyebrow>
							<p className="lead mt-3">
								Ask about any of the {COURSE_COUNT_WORD} courses, when you could
								start, or whether a track is right for where you’re starting
								from.
							</p>
						</div>
						<div className="card panel-studio p-7">
							<Eyebrow>The studio · for businesses</Eyebrow>
							<p className="lead mt-3">
								Tell us about the product you need. We’ll help you scope it,
								design it well, and build it right.
							</p>
						</div>
						<div className="card p-7">
							<Eyebrow>Reach us directly</Eyebrow>
							<div className="mt-3">
								<ContactDetail icon="✉" href={`mailto:${CONTACT.email}`}>
									{CONTACT.email}
								</ContactDetail>
								<ContactDetail icon="◎" href={CONTACT.whatsapp} external>
									{CONTACT.phoneDisplay}{" "}
									<span className="text-mute">· WhatsApp</span>
								</ContactDetail>
								<ContactDetail icon="⬡" href={CONTACT.websiteHref} external>
									{CONTACT.website}
								</ContactDetail>
								<ContactDetail icon="⌂">{CONTACT.address}</ContactDetail>
								<ContactDetail icon="☆" last>
									{SOCIALS.map((s, i) => (
										<span key={s.id}>
											{i > 0 && <span className="text-mute"> · </span>}
											<ExternalLink href={s.href} className="hover:underline">
												{s.label}
											</ExternalLink>
										</span>
									))}
								</ContactDetail>
							</div>
						</div>
						<Figure {...OFFICE_PHOTO} ratio="16 / 10" />
					</div>
				</div>
			</section>
		</>
	);
}

/* one row of the "reach us directly" card: a link when there is somewhere to
   go, plain text when there is not */
function ContactDetail({
	icon,
	href,
	external,
	last,
	children,
}: {
	icon: string;
	href?: string;
	external?: boolean;
	/* the last row drops its divider */
	last?: boolean;
	children: ReactNode;
}) {
	const body = (
		<>
			<span className="ic" aria-hidden="true">
				{icon}
			</span>
			<span>{children}</span>
		</>
	);
	const style = last ? { borderBottom: "none" } : undefined;
	if (!href) {
		return (
			<div className="contact-detail" style={style}>
				{body}
			</div>
		);
	}
	return external ? (
		<ExternalLink className="contact-detail" href={href} style={style}>
			{body}
		</ExternalLink>
	) : (
		<a className="contact-detail" href={href} style={style}>
			{body}
		</a>
	);
}
