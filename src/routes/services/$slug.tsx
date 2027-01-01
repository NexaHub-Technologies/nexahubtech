import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHead, SectionHead } from "../../components/ui/headings";
import { NotFound } from "../../components/ui/not-found";
import { servicePage } from "../../lib/pages";
import { pageMeta } from "../../lib/seo";
import { getServiceBySlug, SERVICES } from "../../lib/services";

export const Route = createFileRoute("/services/$slug")({
	component: ServiceDetail,
	head: ({ params }) => {
		const service = getServiceBySlug(params.slug);
		return pageMeta(
			service
				? servicePage(service)
				: {
						title: "Service not found — NexaHubTech",
						description: "",
						path: `/services/${params.slug}`,
						noindex: true,
					},
		);
	},
});

function ServiceDetail() {
	const { slug } = Route.useParams();
	const service = getServiceBySlug(slug);

	if (!service) {
		return (
			<NotFound
				title="Service not found"
				body="The service you're looking for doesn't exist."
			>
				<Link to="/services" className="btn btn-primary mt-6">
					View all services
				</Link>
			</NotFound>
		);
	}

	const currentIndex = SERVICES.findIndex((s) => s.slug === slug);
	const prev = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
	const next =
		currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

	return (
		<>
			<PageHead
				eyebrow="Our Services"
				title={service.t}
				intro={service.tagline}
			>
				<div className="mt-8 flex flex-wrap gap-3">
					<Link to="/contact" className="btn btn-teal">
						Start a project
					</Link>
					<Link to="/services" className="btn btn-ghost">
						All services
					</Link>
				</div>
			</PageHead>

			{/* what it covers */}
			<section className="wrap py-14">
				<SectionHead
					eyebrow="What it covers"
					title="The work, specifically."
					intro={service.d}
					size="md"
					className="mb-9"
				/>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{service.items.map((item, i) => (
						<div key={item.t} className="step-card">
							<span className="step-badge badge-build">
								{String(i + 1).padStart(2, "0")}
							</span>
							<h3 className="display text-[1.2rem] mt-4">{item.t}</h3>
							<p className="lead mt-2 text-[0.95rem]">{item.d}</p>
						</div>
					))}
				</div>
			</section>

			{/* how we work */}
			<section className="wrap py-14">
				<div className="grid md:grid-cols-[1.1fr_0.9fr] gap-6 items-center">
					<div>
						<SectionHead
							eyebrow="How we work"
							title="Understand first, then build."
							size="md"
						/>
						<p className="lead mt-4 max-w-[34rem]">
							We treat every project as a problem worth understanding before
							it's a thing worth building. You'll know what we're building and
							why before we write the first line.
						</p>
					</div>
					<div className="card panel-studio p-8">
						<h3 className="display text-[1.3rem]">Ready to talk?</h3>
						<p className="lead mt-2">
							Tell us what you're trying to solve and we'll come back with an
							honest scope.
						</p>
						<Link to="/contact" className="btn btn-teal mt-5">
							Start a project
						</Link>
					</div>
				</div>
			</section>

			{/* navigation between services */}
			<section className="wrap py-14">
				<div className="grid sm:grid-cols-2 gap-5">
					{prev ? (
						<Link
							to="/services/$slug"
							params={{ slug: prev.slug }}
							className="card card-lift p-7"
						>
							<span className="text-[0.8rem] text-mute font-semibold uppercase tracking-wider">
								← Previous
							</span>
							<h3 className="display text-[1.2rem] mt-2">{prev.t}</h3>
							<p className="lead mt-1 text-[0.9rem]">{prev.tagline}</p>
						</Link>
					) : (
						<div />
					)}
					{next ? (
						<Link
							to="/services/$slug"
							params={{ slug: next.slug }}
							className="card card-lift p-7 text-right"
						>
							<span className="text-[0.8rem] text-mute font-semibold uppercase tracking-wider">
								Next →
							</span>
							<h3 className="display text-[1.2rem] mt-2">{next.t}</h3>
							<p className="lead mt-1 text-[0.9rem]">{next.tagline}</p>
						</Link>
					) : (
						<div />
					)}
				</div>
			</section>
		</>
	);
}
