import { Link } from "@tanstack/react-router";
import {
	ACADEMY_PHOTOS,
	CLIENT_LOGOS,
	CLIENT_TESTIMONIALS,
	FEATURED_WORK,
} from "../../lib/evidence";
import { SERVICES } from "../../lib/services";
import { WORK } from "../../lib/work";
import { CaseStudyCard, LogoRow, Quote } from "../evidence/cards";
import { Figure } from "../evidence/figure";
import { SectionHead } from "../ui/headings";
import { Arrow, ViewLink } from "../ui/links";
import { StepList } from "../ui/lists";

/* The sections of the company's front page, at /. Calm by design — a
   headline, the evidence, and a way to act. Every image is a slot that shows
   a labelled placeholder until real material is added in src/lib/evidence.ts.
   The opening itself is in studio-hero.tsx. */

/* the logos of organisations we have built for */
export function ClientLogos() {
	return (
		<section className="wrap pb-10">
			<p className="kicker mb-4 text-center">Organisations we have built for</p>
			<LogoRow logos={CLIENT_LOGOS} />
		</section>
	);
}

export function FeaturedWork() {
	const featured = FEATURED_WORK.map((slug) =>
		WORK.find((w) => w.slug === slug),
	).filter((w) => w !== undefined);
	return (
		<section className="wrap section">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
				<SectionHead
					eyebrow="Selected work"
					title="What we have built."
					intro="Each project is written up as the problem it had to solve and the decisions that shaped it."
				/>
				<ViewLink to="/work" className="shrink-0">
					All work
				</ViewLink>
			</div>
			<div className="grid md:grid-cols-2 gap-6">
				{featured.map((w) => (
					<CaseStudyCard key={w.slug} work={w} />
				))}
			</div>
		</section>
	);
}

export function Services() {
	return (
		<section className="band">
			<div className="wrap section">
				<SectionHead
					eyebrow="What we do"
					title="From a first product to long-term support."
					intro="We take on the full range of client work — the product, the systems around it, and the support that keeps it running."
					className="mb-10"
				/>
				<div className="grid md:grid-cols-2 gap-6">
					{SERVICES.map((s) => (
						<Link
							key={s.slug}
							to="/services/$slug"
							params={{ slug: s.slug }}
							className="card p-7 flex flex-col"
						>
							<h3 className="h3 text-[1.35rem]">{s.t}</h3>
							<p className="lead mt-2 text-[0.97rem]">{s.tagline}</p>
							<ul className="mt-5 grid gap-1.5 flex-1">
								{s.items.slice(0, 4).map((i) => (
									<li key={i.t} className="text-[0.93rem] text-ink-soft">
										· {i.t}
									</li>
								))}
							</ul>
							<span className="view-link mt-6">
								{s.items.length} services <Arrow />
							</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}

const STUDIO_PROCESS = [
	{
		t: "Understand",
		d: "We start with the problem, not the feature list. You will know what we are building and why before we write a line.",
	},
	{
		t: "Design",
		d: "Structure, data and edge cases worked out up front — because the expensive mistakes are the ones you build well.",
	},
	{
		t: "Build and keep",
		d: "Shipped in working increments, then maintained. Updates, fixes, and someone to call when it breaks.",
	},
];

export function StudioProcess() {
	return (
		<section className="wrap section">
			<div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
				<div>
					<SectionHead
						eyebrow="How we work"
						title="Understand first, then build."
						intro="Most software goes wrong before it is written. A disciplined process keeps scope, budget and quality under control."
					/>
					<ViewLink to="/approach" className="mt-6">
						The full process
					</ViewLink>
				</div>
				<StepList steps={STUDIO_PROCESS} />
			</div>
		</section>
	);
}

export function ClientQuotes() {
	return (
		<section className="wrap section pt-0">
			<SectionHead
				eyebrow="In their words"
				title="What clients say."
				className="mb-8"
			/>
			<div className="grid md:grid-cols-2 gap-6">
				{CLIENT_TESTIMONIALS.map((t, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed slots
					<Quote key={i} t={t} />
				))}
			</div>
		</section>
	);
}

/* the company's front page points to its Academy once — enough to find it */
export function AcademyPointer() {
	return (
		<section className="band band-plum">
			<div className="wrap section grid lg:grid-cols-2 gap-10 items-center">
				<Figure {...ACADEMY_PHOTOS.hero} />
				<div>
					<SectionHead
						eyebrow="NexaHubTech Academy"
						arm="academy"
						title="We also teach what we practise."
						intro={`Our Academy runs live courses in computers, coding, data and video — virtual, or in-house at our centre in Kubwa.`}
					/>
					<div className="mt-7 flex flex-wrap gap-3">
						<Link to="/academy" className="btn btn-ghost">
							Visit the Academy
						</Link>
						<ViewLink to="/courses" className="self-center">
							See the courses
						</ViewLink>
					</div>
				</div>
			</div>
		</section>
	);
}
