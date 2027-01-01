import { createFileRoute, Link } from "@tanstack/react-router";
import { FeaturedWork } from "../../components/sections/studio";
import { Eyebrow, PageHead } from "../../components/ui/headings";
import { Arrow } from "../../components/ui/links";
import { PAGES } from "../../lib/pages";
import { pageMeta } from "../../lib/seo";
import { SERVICES } from "../../lib/services";

export const Route = createFileRoute("/services/")({
	component: ServicesIndex,
	head: () => pageMeta(PAGES.services),
});

function ServicesIndex() {
	return (
		<>
			<PageHead
				eyebrow="Our Services"
				title={
					<>
						Software, built{" "}
						<span style={{ color: "var(--build-ink)" }}>properly</span>.
					</>
				}
				intro="We take on the full range of client work — from a first product to the systems and support that keep it running."
			>
				<p className="mt-4 text-[0.95rem] text-mute">
					Select a service to see what it covers in detail.
				</p>
			</PageHead>

			<section className="wrap py-14">
				<div className="grid md:grid-cols-2 gap-5">
					{SERVICES.map((s) => (
						<Link
							key={s.slug}
							to="/services/$slug"
							params={{ slug: s.slug }}
							className="card card-lift panel-studio p-8 flex flex-col"
						>
							<h2 className="display text-[1.6rem]">{s.t}</h2>
							<p className="lead mt-3 text-[0.97rem] flex-1">{s.tagline}</p>
							<p className="text-[0.85rem] text-mute font-semibold mt-5 pt-4 border-t border-[var(--line-soft)]">
								{s.items.length} services
							</p>
							<span className="view-link mt-3">
								View services <Arrow />
							</span>
						</Link>
					))}
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
					<Link
						to="/approach"
						className="card card-lift panel-studio p-8 flex flex-col"
					>
						<Eyebrow>Before we build</Eyebrow>
						<h2 className="display text-[1.6rem] mt-3">Design comes first.</h2>
						<p className="lead mt-3 text-[0.97rem] flex-1">
							Every project starts by settling what should be built and why,
							written down and agreed with you, before implementation begins.
						</p>
						<span className="view-link is-build mt-5">
							See how we work <Arrow />
						</span>
					</Link>
					<Link
						to="/academy"
						className="card card-lift panel-learn p-8 flex flex-col"
					>
						<Eyebrow arm="academy">Want to learn?</Eyebrow>
						<h2 className="display text-[1.6rem] mt-3">
							Learn tech, live and hands-on.
						</h2>
						<p className="lead mt-3 text-[0.97rem] flex-1">
							We offer courses in software development, data, office
							productivity, and video. Join virtually or in-house, whenever
							you’re ready.
						</p>
						<span className="view-link mt-5">
							Visit our Academy <Arrow />
						</span>
					</Link>

					<div className="card p-8 flex flex-col">
						<Eyebrow>Not sure which you need?</Eyebrow>
						<h2 className="display text-[1.6rem] mt-3">Tell us the problem.</h2>
						<p className="lead mt-3 text-[0.97rem] flex-1">
							Describe what you're trying to solve and we'll tell you honestly
							what it would take — including when the answer is "less than you
							think".
						</p>
						<Link to="/contact" className="btn btn-teal mt-6 self-start">
							Start a project
						</Link>
					</div>
				</div>
			</section>
			<FeaturedWork />
		</>
	);
}
