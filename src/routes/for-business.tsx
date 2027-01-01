import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBanner } from "../components/ui/cta";
import { Eyebrow, PageHead, SectionHead } from "../components/ui/headings";
import { Arrow, ExternalLink } from "../components/ui/links";
import { CheckList } from "../components/ui/lists";
import { BUSINESS_OFFERS, BUSINESS_STEPS } from "../lib/business";
import { CONTACT, whatsappLink } from "../lib/contact";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

export const Route = createFileRoute("/for-business")({
	component: ForBusinessPage,
	head: () => pageMeta(PAGES.forBusiness),
});

const proposalLink = (offer: string) =>
	whatsappLink(
		`Hello NexaHubTech! I would like a proposal for: ${offer}. We are…`,
	);

function ForBusinessPage() {
	return (
		<>
			<PageHead
				eyebrow="For organisations"
				title={
					<>
						Train your team, <span className="hot-text">properly</span>.
					</>
				}
				intro="Staff who lose hours to Word and Excel. Candidates who have never sat a computer-based exam. A team that needs to learn to build. We teach them where it suits you — at your office, in-house at our learning centre, or in a live virtual class."
			/>

			<section className="wrap py-10 grid gap-6">
				{BUSINESS_OFFERS.map((o) => (
					<article key={o.id} className="card p-8 md:p-10">
						<div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
							<div>
								<Eyebrow>{o.for}</Eyebrow>
								<h2 className="shout shout-md mt-4">{o.t}</h2>
								<p className="lead mt-4">{o.d}</p>
								<CheckList items={o.points} className="mt-5" />
							</div>
							<div className="card panel-learn p-7">
								<span className="display figure-hot text-[2rem]">
									{o.price}
								</span>
								<p className="text-[0.88rem] text-mute mt-1">{o.unit}</p>
								<div className="mt-6 flex flex-col gap-3">
									<ExternalLink
										href={proposalLink(o.t)}
										className="btn btn-primary"
									>
										Ask for a proposal
									</ExternalLink>
									{o.link ? (
										<a href={o.link.to} className="view-link justify-center">
											{o.link.label} <Arrow />
										</a>
									) : null}
								</div>
							</div>
						</div>
					</article>
				))}
			</section>

			<section className="wrap py-14">
				<SectionHead
					eyebrow="How it works"
					title="Three steps, in writing."
					size="md"
					className="mb-9"
				/>
				<div className="grid md:grid-cols-3 gap-5">
					{BUSINESS_STEPS.map((s) => (
						<div key={s.n} className="step-card">
							<span className="step-num">{s.n}</span>
							<h3 className="display text-[1.35rem] mt-2">{s.t}</h3>
							<p className="lead mt-2 text-[0.95rem]">{s.d}</p>
						</div>
					))}
				</div>
			</section>

			<CtaBanner
				eyebrow="Need software, not training?"
				title="NexaHubTech builds it for you."
				lead="NexaHubTech’s software studio builds production software for businesses — designed before it is built, and maintained after."
			>
				<Link to="/services" className="btn btn-teal">
					See Our Services
				</Link>
				<a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
					{CONTACT.email}
				</a>
			</CtaBanner>
		</>
	);
}
