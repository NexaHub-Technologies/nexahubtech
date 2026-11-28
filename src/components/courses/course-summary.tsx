import { CBT_FROM_PRICE, isCbtSlug } from "../../lib/cbt";
import { CONTACT } from "../../lib/contact";
import { getCourseBySlug } from "../../lib/courses";
import { Eyebrow } from "../ui/headings";
import { ViewLink } from "../ui/links";
import { FeeLines } from "./fees";

/* Beside the enrol form: what the visitor is applying for, with its fees,
   length and a way back to the full outline. CBT Training is not a course in
   courses.ts, so it has a summary of its own. */
export function CourseSummary({ slug }: { slug: string }) {
	if (isCbtSlug(slug)) {
		return (
			<div className="card panel-learn p-7">
				<Eyebrow>You're registering for</Eyebrow>
				<h2 className="display text-[1.4rem] mt-3">CBT Training</h2>
				<p className="lead mt-2 text-[0.95rem]">
					Practice for the WAEC and JAMB computer-based exams: the keyboard,
					pacing, past questions and full-length timed mock exams in our Kubwa
					lab.
				</p>
				<div className="flex items-center justify-between mt-5 pt-4 border-t border-[var(--line-soft)]">
					<span className="display text-[1.15rem]">From {CBT_FROM_PRICE}</span>
					<span className="text-[0.85rem] text-mute font-semibold">
						1 session – 4 Weeks · In-house
					</span>
				</div>
				<p className="text-[0.85rem] text-mute mt-4">
					{CONTACT.address} · Dedicated workstations · Power backed up
				</p>
				<ViewLink to="/cbt" className="mt-3">
					See full CBT details
				</ViewLink>
			</div>
		);
	}

	const course = getCourseBySlug(slug);
	if (!course) {
		return (
			<div className="card p-7">
				<Eyebrow>No course chosen yet</Eyebrow>
				<p className="lead mt-3 text-[0.97rem]">
					Pick a track in the form and its fee, length and outline will appear
					here.
				</p>
				<ViewLink to="/courses" className="mt-4">
					Browse the courses
				</ViewLink>
			</div>
		);
	}

	return (
		<div className="card panel-learn p-7">
			<Eyebrow>You're applying for</Eyebrow>
			<h2 className="display text-[1.4rem] mt-3">{course.t}</h2>
			<p className="lead mt-2 text-[0.95rem]">{course.tagline}</p>
			<div className="mt-5 pt-4 border-t border-[var(--line-soft)]">
				<FeeLines course={course} />
			</div>
			<p className="text-[0.85rem] text-mute mt-4">
				{course.duration} · {course.modules.length} modules ·{" "}
				{course.admission === "rolling" ? "start any day" : "opens on request"}
			</p>
			<ViewLink
				to="/courses/$slug"
				params={{ slug: course.slug }}
				className="mt-3"
			>
				See the full outline
			</ViewLink>
		</div>
	);
}
