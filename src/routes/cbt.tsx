import { createFileRoute, Link } from "@tanstack/react-router";
import { PracticeQuestions } from "../components/cbt/practice-questions";
import { Eyebrow, SectionHead } from "../components/ui/headings";
import { ExternalLink } from "../components/ui/links";
import { CheckList } from "../components/ui/lists";
import {
	CBT_BUNDLE_PACKAGE,
	CBT_DETAILS,
	CBT_FAQS,
	CBT_FEATURED,
	CBT_GROUP_PACKAGE,
	CBT_PILLARS,
	type CbtPackage,
} from "../lib/cbt";
import { whatsappLink } from "../lib/contact";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

export const Route = createFileRoute("/cbt")({
	component: CbtPage,
	head: () => pageMeta(PAGES.cbt),
});

const WHATSAPP_ENQUIRY = whatsappLink(
	"Hello NexaHubTech! I want to ask about CBT Training for WAEC and JAMB.",
);

function Key({ children }: { children: string }) {
	return <kbd className="font-mono">{children}</kbd>;
}

function CbtPage() {
	return (
		<>
			<section className="wrap page-head">
				<div className="max-w-[46rem]">
					<Eyebrow>JAMB & WAEC · Kubwa centre</Eyebrow>
					<h1 className="display mt-6 text-[2.6rem] sm:text-[3.5rem]">
						Walk into your CBT exam{" "}
						<span className="hot-text">already at ease</span>.
					</h1>
					<p className="lead mt-6 text-[1.1rem] max-w-[38rem]">
						Knowing your subjects is half of it. The other half is the computer:
						the keys, the clock and the screen. We help you practise both, on
						real desktops, until exam day feels familiar.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Link
							to="/enrol"
							search={{ course: "cbt-training" }}
							className="btn btn-primary"
						>
							Register for CBT Training
						</Link>
						<ExternalLink href={WHATSAPP_ENQUIRY} className="btn btn-ghost">
							Ask on WhatsApp
						</ExternalLink>
					</div>
				</div>
			</section>

			<section id="practice" className="wrap py-14">
				<div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-start">
					<div>
						<SectionHead
							eyebrow="Try a few questions"
							title="Answer with the keyboard."
							size="md"
						/>
						<p className="lead mt-4">
							In the JAMB exam you can answer every question without a mouse.
							Press <Key>A</Key>–<Key>D</Key> to choose, <Key>N</Key> and{" "}
							<Key>P</Key> to move between questions.
						</p>
						<p className="lead mt-3">
							In the real exam, <Key>S</Key> submits and <Key>R</Key> takes you
							back if you pressed it by mistake. We practise all of these until
							you don't have to think about them.
						</p>
					</div>
					<div>
						<PracticeQuestions />
					</div>
				</div>
			</section>

			<section className="wrap py-14">
				<SectionHead
					eyebrow="What we practise"
					title="From first click to final mock."
					size="md"
					className="mb-10"
				/>
				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{CBT_PILLARS.map((p) => (
						<div key={p.n} className="card p-6">
							<span className="step-badge badge-learn">{p.n}</span>
							<h3 className="display text-[1.2rem] mt-4">{p.title}</h3>
							<p className="lead mt-2 text-[0.93rem]">{p.description}</p>
						</div>
					))}
				</div>
			</section>

			<section className="wrap py-14">
				<SectionHead
					eyebrow="Packages"
					title="Pick what fits your timeline."
					size="md"
					className="mb-10"
				/>
				<div className="grid md:grid-cols-3 gap-5">
					{CBT_FEATURED.map((pkg) => (
						<PackageCard key={pkg.id} pkg={pkg} />
					))}
				</div>
				{/* the two variations, a line each — not two more cards to compare */}
				<div className="mt-6 grid gap-2 text-[0.93rem]">
					<p>
						<span className="font-semibold">{CBT_BUNDLE_PACKAGE.name}:</span>{" "}
						<span className="text-mute">
							{CBT_BUNDLE_PACKAGE.price} · {CBT_BUNDLE_PACKAGE.duration}
						</span>
					</p>
					<p>
						<span className="font-semibold">{CBT_GROUP_PACKAGE.name}:</span>{" "}
						<span className="text-mute">
							{CBT_GROUP_PACKAGE.price} · {CBT_GROUP_PACKAGE.duration}.{" "}
						</span>
						<Link to="/for-business" className="underline font-semibold">
							Arrange for a group
						</Link>
					</p>
				</div>
			</section>

			<section className="wrap py-14">
				<div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-12 items-start">
					<div>
						<SectionHead
							eyebrow="Questions"
							title="Before you register."
							size="md"
							intro={
								<>
									Anything else, ask us on{" "}
									<ExternalLink href={WHATSAPP_ENQUIRY} className="underline">
										WhatsApp
									</ExternalLink>
									.
								</>
							}
						/>
					</div>
					<div className="grid gap-3">
						{CBT_FAQS.map((faq) => (
							<details key={faq.question} className="approach-detail">
								<summary>{faq.question}</summary>
								<div>
									<p className="lead text-[0.95rem]">{faq.answer}</p>
								</div>
							</details>
						))}
					</div>
				</div>
			</section>

			<section className="wrap py-16">
				<div className="card panel-learn p-9 md:p-12 text-center max-w-[46rem] mx-auto">
					<Eyebrow>Come and see the lab</Eyebrow>
					<h2 className="shout shout-md mt-3">
						Start with a free placement test.
					</h2>
					<p className="lead mt-4 max-w-[34rem] mx-auto">
						Visit us at {CBT_DETAILS.location}. We are open {CBT_DETAILS.hours}.
						Bring a parent if you like.
					</p>
					<div className="mt-8 flex flex-wrap gap-3 justify-center">
						<Link
							to="/enrol"
							search={{ course: "cbt-training" }}
							className="btn btn-primary"
						>
							Register for CBT Training
						</Link>
						<ExternalLink href={WHATSAPP_ENQUIRY} className="btn btn-teal">
							Chat on WhatsApp
						</ExternalLink>
					</div>
				</div>
			</section>
		</>
	);
}

/* one of the featured packages; the badged one is the recommended choice */
function PackageCard({ pkg }: { pkg: CbtPackage }) {
	return (
		<div
			className={`card card-lift p-6 flex flex-col ${pkg.badge ? "panel-learn" : ""}`}
		>
			<div className="flex items-center justify-between gap-2">
				<h3 className="display text-[1.2rem]">{pkg.name}</h3>
				{pkg.badge && <span className="tag">{pkg.badge}</span>}
			</div>
			<p className="text-[0.85rem] text-mute mt-1">{pkg.idealFor}</p>
			<p className="mt-4">
				<span className="display figure-hot text-[1.5rem]">{pkg.price}</span>
				<span className="block text-[0.84rem] text-mute">{pkg.duration}</span>
			</p>
			<CheckList
				items={pkg.features}
				className="mt-5 space-y-2 flex-1"
				itemClassName="!text-[0.88rem] !gap-2"
			/>
			<Link
				to="/enrol"
				search={{ course: "cbt-training" }}
				className={`btn ${pkg.badge ? "btn-primary" : "btn-ghost"} w-full mt-6 !py-2 text-[0.88rem]`}
			>
				Choose this
			</Link>
		</div>
	);
}
