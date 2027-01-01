import { Link } from "@tanstack/react-router";
import { type Course, priceLabel } from "../../lib/courses";
import { Arrow } from "../ui/links";
import { CourseIcon } from "./course-icon";

/* a course in a list: what it is, how long, where its price starts */
export function CourseCard({ course }: { course: Course }) {
	return (
		<Link
			to="/courses/$slug"
			params={{ slug: course.slug }}
			className="card card-lift p-6 flex flex-col"
		>
			<CourseIcon slug={course.slug} className="w-12 h-12" />
			<h3 className="display text-[1.2rem] mt-4">{course.t}</h3>
			<p className="lead mt-2 text-[0.93rem] flex-1">{course.tagline}</p>
			<div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-[var(--line-soft)]">
				<span className="text-[0.85rem] text-mute font-semibold">
					{course.duration} · {priceLabel(course)}
				</span>
				<span className="view-link" aria-hidden="true">
					<Arrow />
				</span>
			</div>
		</Link>
	);
}
