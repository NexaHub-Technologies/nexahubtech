import { createFileRoute, Link } from "@tanstack/react-router";
import { CourseIcon, TrackIcon } from "../components/courses/course-icon";
import { CtaBanner } from "../components/ui/cta";
import { PageHead } from "../components/ui/headings";
import { ViewLink } from "../components/ui/links";
import { CBT_FROM_PRICE } from "../lib/cbt";
import {
	COURSES,
	type Course,
	coursesIn,
	DELIVERY_LABEL,
	deliveriesOf,
	type Fee,
	formatNaira,
	TRACKS,
} from "../lib/courses";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

export const Route = createFileRoute("/pricing")({
	component: PricingPage,
	head: () => pageMeta(PAGES.pricing),
});

/* Pricing, made scannable: three rules said once, then one number per cell.
   Instalment amounts live on each course page, beside the price they split —
   repeating them here doubled every figure on the page. */

/* a "—" cell needs a footnote only while some course is taught one way. It
   once named PC Basics, which was merged into Computer Essentials, and every
   course is now offered both ways, so the note is read from the data rather
   than written by hand. */
const ONE_WAY = COURSES.filter((c) => deliveriesOf(c).length < 2);

const RULES = [
	{
		t: "One price, the whole course",
		d: "Sessions, materials, exercises, model answers and feedback. Nothing is sold to you halfway through.",
	},
	{
		t: "Pay in full, or in parts",
		d: "Pay before your first session, or split the fee into equal parts across the course for a little more in total. Each course page shows the exact parts.",
	},
	{
		t: "Same class, your choice of space",
		d: "Virtual or in-house, the teaching is identical. In-house just adds a workspace — and a computer, if needed — at our Kubwa centre.",
	},
];

function Price({ fee }: { fee: Fee | undefined }) {
	if (!fee) return <td className="is-none">—</td>;
	return (
		<td>
			<span className="display text-[1.02rem]">{formatNaira(fee.upfront)}</span>
		</td>
	);
}

function Row({ c }: { c: Course }) {
	return (
		<tr>
			<th scope="row">
				<Link
					to="/courses/$slug"
					params={{ slug: c.slug }}
					className="inline-flex items-center gap-2.5 hover:underline"
				>
					<CourseIcon slug={c.slug} className="w-7 h-7 shrink-0" />
					{c.t}
				</Link>
			</th>
			<td>{c.duration}</td>
			<Price fee={c.fees.online} />
			<Price fee={c.fees.inhouse} />
		</tr>
	);
}

function PricingPage() {
	return (
		<>
			<PageHead
				eyebrow="Pricing"
				title={
					<>
						Simple pricing, <span className="hot-text">no surprises</span>.
					</>
				}
				intro="Every course, both ways it can be taken. Prices are in naira and cover the whole course."
			/>

			<section className="wrap py-6">
				<div className="grid md:grid-cols-3 gap-4">
					{RULES.map((r, i) => (
						<div key={r.t} className="card p-6">
							<span className="step-badge badge-learn">{i + 1}</span>
							<h2 className="display text-[1.1rem] mt-3">{r.t}</h2>
							<p className="lead mt-2 text-[0.92rem]">{r.d}</p>
						</div>
					))}
				</div>
			</section>

			<section className="wrap py-8 grid gap-6">
				{TRACKS.map((t) => (
					<div key={t.id} className="fee-table-wrap">
						<table className="fee-table">
							<caption>
								<span className="inline-flex items-center gap-3">
									<TrackIcon track={t.id} className="w-9 h-9" />
									{t.t}
								</span>
							</caption>
							<colgroup>
								<col style={{ width: "46%" }} />
								<col style={{ width: "18%" }} />
								<col style={{ width: "18%" }} />
								<col style={{ width: "18%" }} />
							</colgroup>
							<thead>
								<tr>
									<th scope="col">Course</th>
									<th scope="col">Length</th>
									<th scope="col">{DELIVERY_LABEL.online}</th>
									<th scope="col">{DELIVERY_LABEL.inhouse}</th>
								</tr>
							</thead>
							<tbody>
								{coursesIn(t.id).map((c) => (
									<Row key={c.slug} c={c} />
								))}
							</tbody>
						</table>
					</div>
				))}
				{ONE_WAY.length > 0 ? (
					<p className="text-[0.9rem] text-mute">
						— means the course is taught one way only:{" "}
						{ONE_WAY.map((c) => c.t).join(", ")}.
					</p>
				) : null}
			</section>

			<section className="wrap py-8 grid md:grid-cols-2 gap-5">
				<div className="card panel-learn p-8">
					<h2 className="display text-[1.3rem]">CBT Training</h2>
					<p className="lead mt-2 text-[0.95rem]">
						WAEC and JAMB practice on exam-style software, in-house. From{" "}
						{CBT_FROM_PRICE} for a single timed mock.
					</p>
					<ViewLink to="/cbt" className="mt-5">
						See CBT Training
					</ViewLink>
				</div>
				<div className="card p-8">
					<h2 className="display text-[1.3rem]">Organisations</h2>
					<p className="lead mt-2 text-[0.95rem]">
						Training a team, a school or a church media unit? We quote per
						group, at our centre or at yours.
					</p>
					<ViewLink to="/for-business" className="mt-5">
						Organisations
					</ViewLink>
				</div>
			</section>

			<CtaBanner
				eyebrow="Next"
				title="Found your course?"
				lead="Start any day. We agree your session and payment plan when you enrol."
				tone="learn"
			>
				<Link
					to="/enrol"
					search={{ course: undefined }}
					className="btn btn-primary"
				>
					Enrol
				</Link>
				<Link to="/courses" className="btn btn-ghost">
					See the courses
				</Link>
			</CtaBanner>
		</>
	);
}
