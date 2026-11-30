import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CourseSummary } from "../components/courses/course-summary";
import { EnrolForm } from "../components/forms/enrol-form";
import { Eyebrow, PageHead } from "../components/ui/headings";
import { ViewLink } from "../components/ui/links";
import { isCbtSlug } from "../lib/cbt";
import { getCourseBySlug } from "../lib/courses";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

export const Route = createFileRoute("/enrol")({
	component: Enrol,
	/* ?course=<slug> is how a course page hands its course over. An unknown or
	   missing slug is not an error — the form just starts on no course chosen. */
	validateSearch: (search: Record<string, unknown>) => ({
		course: typeof search.course === "string" ? search.course : undefined,
	}),
	head: () => pageMeta(PAGES.enrol),
});

const NEXT_STEPS = [
	"Your application lands in our inbox straight away.",
	"We reply by email — usually within a day — to agree your start date and session times.",
	"A short chat if we need it, then you're onboarded.",
];

/* prefilled from the course page the visitor clicked "Enrol" on; an unknown
   slug falls through to an empty select rather than a wrong course */
function initialCourse(fromUrl: string | undefined): string {
	if (!fromUrl) return "";
	if (isCbtSlug(fromUrl)) return "cbt-training";
	return getCourseBySlug(fromUrl) ? fromUrl : "";
}

function Enrol() {
	const { course: fromUrl } = Route.useSearch();
	const [course, setCourse] = useState(() => initialCourse(fromUrl));
	const chosen = getCourseBySlug(course);
	const isCbt = isCbtSlug(course);

	return (
		<>
			<PageHead
				eyebrow={isCbt ? "CBT Registration" : "Enrolment"}
				title={
					isCbt ? (
						<>
							Register for <span className="hot-text">CBT Training</span>.
						</>
					) : chosen ? (
						<>
							Enrol in <span className="hot-text">{chosen.t}</span>.
						</>
					) : (
						<>
							Apply for a <span className="hot-text">place</span>.
						</>
					)
				}
				intro="Tell us a little about you and where you're starting from. It takes a couple of minutes, and it helps us point you at the right track and agree a start date."
			/>

			<section className="wrap py-12">
				<div className="grid lg:grid-cols-[1fr_0.7fr] gap-6 items-start">
					<EnrolForm course={course} setCourse={setCourse} />

					<div className="grid gap-5">
						<CourseSummary slug={course} />
						<div className="card p-7">
							<Eyebrow>What happens next</Eyebrow>
							<ol className="mt-3 grid gap-3">
								{NEXT_STEPS.map((step, i) => (
									<li key={step} className="feat">
										<span className="mk mk-learn">{i + 1}</span>
										<span>{step}</span>
									</li>
								))}
							</ol>
						</div>
						<div className="card p-7">
							<Eyebrow>Rather just ask a question?</Eyebrow>
							<p className="lead mt-3 text-[0.97rem]">
								If you're not sure which track fits, tell us where you're
								starting from and we'll point you at the right one.
							</p>
							<ViewLink to="/contact" className="mt-4">
								Contact us instead
							</ViewLink>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
