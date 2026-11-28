import { Link } from "@tanstack/react-router";
import { coursesIn, formatNaira, lowestFee, TRACKS } from "../../lib/courses";
import {
	ACADEMY_PHOTOS,
	LEARNER_TESTIMONIALS,
	LEARNER_WORK,
} from "../../lib/evidence";
import { TrackIcon } from "../courses/course-icon";
import { Quote, TextSlot } from "../evidence/cards";
import { Figure } from "../evidence/figure";
import { Eyebrow, SectionHead } from "../ui/headings";
import { ViewLink } from "../ui/links";
import { StepList } from "../ui/lists";
import { Hero } from "./hero";

/* The sections of the Academy's front page, at /academy: choose a track, see
   how it works and where you would learn, see what learners have made, and go.
   Every image is a slot that shows a labelled placeholder until real material
   is added in src/lib/evidence.ts. */

export function AcademyHero() {
	return (
		<Hero
			eyebrow="NexaHubTech Academy"
			title="Learn tech, the right way."
			lead="Practical courses in computers, coding, data and video — taught live by people who build real software every day. Virtual or in-house, and you can start any day."
			primary={{ to: "/courses", label: "Explore courses" }}
			secondary={{ to: "/enrol", label: "Enrol" }}
			figure={<Figure {...ACADEMY_PHOTOS.hero} />}
			note="The training arm of NexaHubTech · virtual, and in-house in Kubwa, Abuja."
		/>
	);
}

const FACTS = [
	{
		t: "Live and instructor-led",
		d: "Every session is taught by a person, not a video.",
	},
	{
		t: "Virtual or in-house",
		d: "Same instructor, same materials, either way.",
	},
	{ t: "Start any day", d: "No intakes to wait for. Pay in full or in parts." },
];

export function AcademyFacts() {
	return (
		<section className="wrap pb-6">
			<div className="grid sm:grid-cols-3 gap-6 rule pt-8">
				{FACTS.map((f) => (
					<div key={f.t}>
						<h3 className="font-bold text-ink">{f.t}</h3>
						<p className="text-[0.92rem] text-mute mt-1">{f.d}</p>
					</div>
				))}
			</div>
		</section>
	);
}

/* every track, each with where its prices start */
export function Tracks() {
	return (
		<section className="wrap section">
			<SectionHead
				eyebrow="Choose a track"
				title="Wherever you are, there is a next step."
				className="mb-10"
			/>
			<div className="grid md:grid-cols-3 gap-6">
				{TRACKS.map((t) => {
					const courses = coursesIn(t.id);
					const from = formatNaira(Math.min(...courses.map(lowestFee)));
					return (
						<Link
							key={t.id}
							to="/courses"
							hash={t.id}
							className="card card-lift p-7 flex flex-col"
						>
							<TrackIcon track={t.id} className="w-14 h-14" />
							<span className="kicker mt-5">{t.who}</span>
							<h3 className="h3 text-[1.35rem] mt-2">{t.t}</h3>
							<p className="lead mt-2 text-[0.95rem] flex-1">{t.d}</p>
							<p className="mt-5 pt-4 rule text-[0.92rem] font-semibold text-ink">
								{courses.length} courses · from {from}
							</p>
						</Link>
					);
				})}
			</div>
		</section>
	);
}

const HOW_IT_WORKS = [
	{
		t: "Choose a course",
		d: "Every course page says who it is for, what you need before day one, and what each module covers.",
	},
	{
		t: "Pick how you learn",
		d: `A live virtual class from anywhere, or in-house at our centre in Kubwa. One price per course, payable in parts.`,
	},
	{
		t: "Start any day",
		d: "Enrol, and we agree your start date and weekly session with you.",
	},
];

export function HowItWorks() {
	return (
		<section className="band">
			<div className="wrap section grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
				<SectionHead
					eyebrow="How it works"
					title="Three steps to your first session."
				/>
				<StepList steps={HOW_IT_WORKS} />
			</div>
		</section>
	);
}

export function InsideTheCentre() {
	return (
		<section className="wrap section">
			<SectionHead
				eyebrow="Where you learn"
				title="A small room, and a live virtual class."
				intro={`In-house, you learn at our centre in Kubwa, with a machine if you need one. Virtual, you join the same live session from wherever you are.`}
				className="mb-10"
			/>
			<div className="grid md:grid-cols-3 gap-6">
				<Figure {...ACADEMY_PHOTOS.room} caption="The learning centre" />
				<Figure
					{...ACADEMY_PHOTOS.instructor}
					caption="Working through an exercise"
				/>
				<Figure
					{...ACADEMY_PHOTOS.online}
					ratio="4 / 3"
					caption="Learning virtual"
				/>
			</div>
			<ViewLink to="/about" hash="visit" className="mt-8">
				Visit the centre
			</ViewLink>
		</section>
	);
}

export function LearnerWork() {
	return (
		<section className="band">
			<div className="wrap section">
				<SectionHead
					eyebrow="Learner work"
					title="What our learners have built."
					intro="Every course ends with something real — a site, a dashboard, an edit — made by the learner, not copied from a tutorial."
					className="mb-10"
				/>
				<div className="grid md:grid-cols-3 gap-6">
					{LEARNER_WORK.map((w, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed slots
						<article key={i}>
							<Figure {...w.image} ratio="16 / 10" />
							<h3 className="font-bold text-ink mt-3">
								{w.title ?? <TextSlot>Project title</TextSlot>}
							</h3>
							<p className="text-[0.88rem] text-mute mt-0.5">
								{w.by && w.course ? (
									`${w.by} · ${w.course}`
								) : (
									<TextSlot>Learner · course</TextSlot>
								)}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export function LearnerQuotes() {
	return (
		<section className="wrap section">
			<SectionHead
				eyebrow="In their words"
				title="What learners say."
				className="mb-8"
			/>
			<div className="grid md:grid-cols-3 gap-6">
				{LEARNER_TESTIMONIALS.map((t, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed slots
					<Quote key={i} t={t} who="learner" />
				))}
			</div>
		</section>
	);
}

/* the Academy's link back to the studio — why the teaching is credible */
export function StudioProof() {
	return (
		<section className="wrap section pt-0">
			<div className="grid md:grid-cols-2 gap-6">
				<div className="card panel-learn p-8">
					<Eyebrow>Taught by builders</Eyebrow>
					<h3 className="h3 text-[1.35rem] mt-3">
						The people who teach also build.
					</h3>
					<p className="lead mt-3 text-[0.97rem]">
						Every lesson is shaped by the software we ship for clients — and our
						strongest learners get to join us on real projects.
					</p>
					<ViewLink to="/work" className="mt-5">
						Explore our work
					</ViewLink>
				</div>
				<div className="card panel-learn p-8">
					<Eyebrow>Also at the Academy</Eyebrow>
					<h3 className="h3 text-[1.35rem] mt-3">
						CBT Training, and training for organisations.
					</h3>
					<p className="lead mt-3 text-[0.97rem]">
						WAEC and JAMB practice on exam-style software, and training for
						teams, schools and church media units at our centre or yours.
					</p>
					<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
						<ViewLink to="/cbt">CBT Training</ViewLink>
						<ViewLink to="/for-business">Organisations</ViewLink>
					</div>
				</div>
			</div>
		</section>
	);
}
