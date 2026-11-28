import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { PartnerCard } from "../components/about/partner-card";
import { SessionTimes } from "../components/courses/session-times";
import { PersonCard } from "../components/evidence/cards";
import { Figure } from "../components/evidence/figure";
import { ClosingCTA } from "../components/ui/cta";
import { Eyebrow, PageHead, SectionHead } from "../components/ui/headings";
import { Arrow, ExternalLink, ViewLink } from "../components/ui/links";
import { StepList } from "../components/ui/lists";
import { CBT_DETAILS } from "../lib/cbt";
import {
	ACADEMY_SUMMARY,
	DEFINITION,
	MISSION,
	PARTNERS,
	STUDIO_SUMMARY,
	THESIS,
	VALUES,
	VISION,
} from "../lib/company";
import { CONTACT, whatsappLink } from "../lib/contact";
import { ACADEMY_PHOTOS, OFFICE_PHOTO, TEAM } from "../lib/evidence";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";
import { PRINCIPLES, SESSION } from "../lib/teaching";

/* One About page for the whole company: who we are, the two arms, the people,
   how we work and teach, what we believe, and where to find us. The Academy's
   old About page and the /teaching, /centre and /timetable addresses redirect
   to anchors here (#teaching, #visit). */
export const Route = createFileRoute("/about")({
	component: About,
	head: () => pageMeta(PAGES.about),
});

/* the sections below, in order, for the nav under the page's title */
const ON_THIS_PAGE = [
	{ id: "team", label: "Team" },
	{ id: "teaching", label: "How we teach" },
	{ id: "values", label: "What we believe" },
	{ id: "partners", label: "Partners" },
	{ id: "profile", label: "Company profile" },
	{ id: "visit", label: "Visit us" },
];

const PROFILE_PDF = "/nexahubtech-company-profile.pdf";

const VISIT_LINK = whatsappLink(
	"Hello NexaHubTech! I would like to visit the office and learning centre. When is a good time?",
);

const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
	`NexaHubTech, ${CONTACT.address}`,
)}`;

function About() {
	return (
		<>
			<PageHead
				eyebrow="About NexaHubTech"
				title="A software company, built properly."
				intro={DEFINITION}
			>
				<nav
					className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold"
					aria-label="On this page"
				>
					{ON_THIS_PAGE.map((s) => (
						<a key={s.id} href={`#${s.id}`} className="view-link">
							{s.label}
						</a>
					))}
				</nav>
			</PageHead>

			<section className="wrap pb-4">
				<Figure {...OFFICE_PHOTO} />
			</section>

			<TheTwoArms />
			<Team />
			<Teaching />
			<Values />

			{/* partners and collaborators */}
			<section id="partners" className="wrap section scroll-mt-24">
				<SectionHead
					eyebrow="Partners"
					title="The firms we work with."
					intro="Two established firms we work alongside: one for software and systems, one for computers and equipment."
				/>
				<div className="grid md:grid-cols-2 gap-6 mt-10">
					{PARTNERS.map((p) => (
						<PartnerCard key={p.name} partner={p} />
					))}
				</div>
			</section>

			<CompanyProfile />
			<Visit />

			<ClosingCTA
				title="Work with us, or learn with us."
				lead="Have a product in mind? Tell us the problem. Want to learn? Find your course and start any day."
				primary={{ to: "/contact", label: "Start a project" }}
				secondary={{ to: "/courses", label: "Find a course" }}
			/>
		</>
	);
}

function TheTwoArms() {
	return (
		<section className="wrap section">
			<div className="grid md:grid-cols-2 gap-6">
				<div className="card p-8">
					<Eyebrow>The studio</Eyebrow>
					<h2 className="h3 text-[1.45rem] mt-3">Software for businesses.</h2>
					<p className="lead mt-3">{STUDIO_SUMMARY}</p>
					<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
						<ViewLink to="/services">Services</ViewLink>
						<ViewLink to="/work">Our work</ViewLink>
					</div>
				</div>
				<div className="card p-8">
					<Eyebrow arm="academy">NexaHubTech Academy</Eyebrow>
					<h2 className="h3 text-[1.45rem] mt-3">
						Live courses in tech skills.
					</h2>
					<p className="lead mt-3">{ACADEMY_SUMMARY}</p>
					<div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
						<ViewLink to="/academy">The Academy</ViewLink>
						<ViewLink to="/courses">Courses</ViewLink>
					</div>
				</div>
			</div>
			<p className="lead mt-8 max-w-[46rem]">{THESIS}</p>
		</section>
	);
}

function Team() {
	const founders = TEAM.filter((p) => p.founder);
	const team = TEAM.filter((p) => !p.founder);
	return (
		<section id="team" className="band scroll-mt-24">
			<div className="wrap section">
				<SectionHead
					eyebrow="The team"
					title="The people behind NexaHubTech."
					intro="A small team that designs and builds the software, and teaches the courses."
					className="mb-10"
				/>
				<h3 className="kicker mb-5">Founders</h3>
				<div className="grid grid-cols-2 gap-5 sm:gap-8 max-w-[46rem]">
					{founders.map((p) => (
						<PersonCard key={p.role} p={p} />
					))}
				</div>
				<h3 className="kicker mt-14 mb-5">Instructors and team</h3>
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
					{team.map((p) => (
						<PersonCard key={p.role} p={p} />
					))}
				</div>
			</div>
		</section>
	);
}

/* how we work and how we teach */
function Teaching() {
	return (
		<section id="teaching" className="wrap section scroll-mt-24">
			<div className="grid lg:grid-cols-2 gap-12">
				<div>
					<SectionHead
						eyebrow="How we work"
						title="Understand first, then build."
						intro="Every studio project starts with the problem, not the feature list: scope, data and edge cases are agreed in writing before a line of code is written. Then we ship in working increments and stay for what comes after."
					/>
					<ViewLink to="/approach" className="mt-6">
						The full process
					</ViewLink>
				</div>
				<div>
					<SectionHead
						eyebrow="How we teach"
						arm="academy"
						title="The idea before the syntax."
						intro="Most people are taught the syntax and never given the idea, so they can rebuild the project they were shown and nothing else. We teach the reason first. It feels slower for a fortnight, then it compounds."
					/>
				</div>
			</div>

			<div className="grid md:grid-cols-2 gap-6 mt-12">
				{PRINCIPLES.map((p) => (
					<div key={p.n} className="card p-6">
						<span className="step-badge">{p.n}</span>
						<h3 className="h3 mt-4">{p.t}</h3>
						<p className="lead mt-2 text-[0.95rem]">{p.d}</p>
					</div>
				))}
			</div>

			<div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 mt-14 items-start">
				<div>
					<h3 className="h3 text-[1.35rem]">Every session, in three parts.</h3>
					<StepList steps={SESSION} size="sm" className="mt-6" />
					<p className="muted-note mt-6">
						A course's stated length is a pace, not a deadline: give it more
						hours and you finish sooner.
					</p>
				</div>
				<Figure {...ACADEMY_PHOTOS.instructor} />
			</div>
		</section>
	);
}

/* vision, mission, values */
function Values() {
	return (
		<section id="values" className="band scroll-mt-24">
			<div className="wrap section">
				<div className="grid md:grid-cols-2 gap-6">
					<div>
						<Eyebrow>Vision</Eyebrow>
						<p className="lead mt-3 text-[1.02rem]">{VISION}</p>
					</div>
					<div>
						<Eyebrow>Mission</Eyebrow>
						<p className="lead mt-3 text-[1.02rem]">{MISSION}</p>
					</div>
				</div>
				<h2 className="h2 mt-14">Our values.</h2>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 mt-8">
					{VALUES.map((v) => (
						<div key={v.t} className="rule pt-4">
							<h3 className="font-bold text-ink">{v.t}</h3>
							<p className="text-[0.95rem] text-ink-soft mt-1">{v.d}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function CompanyProfile() {
	return (
		<section id="profile" className="band scroll-mt-24">
			<div className="wrap section">
				<div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
					<div>
						<Eyebrow>Company profile</Eyebrow>
						<h2 className="h2 mt-3">Download our company profile.</h2>
						<p className="lead mt-4 text-[1.02rem] max-w-[38rem]">
							Everything on this page in one PDF: what the studio builds, what
							the Academy teaches, how the company is set up and how we work
							with clients. Handy to forward to a colleague or attach to a
							proposal.
						</p>
						<div className="mt-7 flex flex-wrap items-center gap-4">
							<ExternalLink
								href={PROFILE_PDF}
								download="NexaHubTech-Company-Profile.pdf"
								className="btn btn-primary"
							>
								<Download className="w-4 h-4" aria-hidden="true" />
								Download company profile (PDF)
							</ExternalLink>
							<span className="text-[0.88rem] text-mute font-medium">PDF</span>
						</div>
					</div>

					<div className="card p-6 border-dashed flex items-center gap-5">
						<div className="w-14 h-14 rounded-xl bg-[var(--accent-tint)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
							<FileText className="w-7 h-7" aria-hidden="true" />
						</div>
						<div>
							<h3 className="font-bold text-ink">NexaHubTech Profile</h3>
							<p className="text-[0.85rem] text-mute mt-0.5">
								What we build, what we teach and how we work
							</p>
							<ExternalLink
								href={PROFILE_PDF}
								className="view-link text-[0.88rem] mt-2 inline-flex"
							>
								Open PDF in new tab <Arrow />
							</ExternalLink>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/* where to find us */
function Visit() {
	return (
		<section id="visit" className="wrap section scroll-mt-24">
			<div className="grid lg:grid-cols-2 gap-10 items-start">
				<div>
					<SectionHead
						eyebrow="Visit us"
						title="Our office and learning centre."
						intro={`One address for both: the studio works from here, and in-house Academy classes meet here. You are welcome to visit before you enrol or start a project.`}
					/>
					<dl className="mt-7 grid gap-3 text-[0.97rem]">
						<div>
							<dt className="kicker">Address</dt>
							<dd className="text-ink mt-1">{CONTACT.address}</dd>
						</div>
						<div>
							<dt className="kicker">Open</dt>
							<dd className="text-ink mt-1">{CBT_DETAILS.hours}</dd>
						</div>
					</dl>
					<div className="mt-7 flex flex-wrap gap-3">
						<ExternalLink href={VISIT_LINK} className="btn btn-primary">
							Arrange a visit
						</ExternalLink>
						<ExternalLink href={MAPS_LINK} className="btn btn-ghost">
							Open in Maps
						</ExternalLink>
					</div>

					<div className="mt-10">
						<h3 className="font-bold text-ink">Academy session times</h3>
						<p className="muted-note mt-1">
							West Africa Time. Virtual and in-house. We agree your session when
							you enrol.
						</p>
						<SessionTimes />
					</div>
				</div>
				<Figure {...ACADEMY_PHOTOS.room} />
			</div>
		</section>
	);
}
