import { CBT_FROM_PRICE, isCbtSlug } from "./cbt";
import { CONTACT } from "./contact";
import { feeSummary, getCourseBySlug } from "./courses";

/* The enrolment form mirrors the sections of the school's registration form —
   personal details, course choice, technical background, commitment, and the
   agreement — so an application that arrives from the site is directly
   comparable to the ones collected before this page existed.

   Every option list is exported, because the form renders from it and the
   server validates against it. One list, so the two cannot drift. */

export const GENDERS = ["Male", "Female"] as const;
export const EMPLOYMENT = [
	"Student",
	"Employed",
	"Self-employed",
	"Unemployed",
] as const;
export const TRAINING_MODES = [
	"In-house",
	"Virtual",
	"Hybrid (both in-house and virtual)",
] as const;
export const REFERRALS = [
	"Social media",
	"Friend or referral",
	"Search engine",
	"Other",
] as const;
export const YES_NO = ["Yes", "No"] as const;

export type Gender = (typeof GENDERS)[number];
export type Employment = (typeof EMPLOYMENT)[number];
export type TrainingMode = (typeof TRAINING_MODES)[number];
export type Referral = (typeof REFERRALS)[number];
export type YesNo = (typeof YES_NO)[number];

export interface Enrolment {
	/* course slug — the page prefills it from the course the visitor came from */
	course: string;
	fullName: string;
	email: string;
	phone: string;
	gender: Gender;
	employment: Employment;
	mode: TrainingMode;
	experience: YesNo;
	experienceDetail: string;
	laptop: YesNo;
	heardFrom: Referral;
	commit: YesNo;
	comments: string;
	accurate: boolean;
	/* agreed to session and payment messages by email and SMS (optional) */
	updates: boolean;
}

/* the form while it is being filled in: a choice not yet made is "" */
export type EnrolmentDraft = {
	[K in keyof Enrolment]: Enrolment[K] extends string
		? Enrolment[K] | ""
		: Enrolment[K];
};

export const EMPTY_ENROLMENT: EnrolmentDraft = {
	course: "",
	fullName: "",
	email: "",
	phone: "",
	gender: "",
	employment: "",
	mode: "",
	experience: "",
	experienceDetail: "",
	laptop: "",
	heardFrom: "",
	commit: "",
	comments: "",
	accurate: false,
	updates: false,
};

/* The pill choices are radios in a fieldset, which the browser won't enforce
   as a group, so required-ness is checked here. Returns the message for the
   first unanswered question, or null once the draft is complete — at which
   point it is an Enrolment. The text fields and the agreement box are left to
   the browser's own `required`. */
export function missingAnswer(d: EnrolmentDraft): string | null {
	if (!d.course) return "Choose the course you're applying for.";
	if (!d.gender) return "Choose a gender option.";
	if (!d.employment) return "Choose your employment status.";
	if (!d.mode) return "Choose a training mode.";
	if (!d.experience) return "Tell us whether you have prior tech experience.";
	if (!d.laptop) return "Tell us whether you have a suitable laptop.";
	if (!d.heardFrom) return "Tell us how you heard about us.";
	if (!d.commit) return "Tell us whether you can give the hours a week.";
	return null;
}

export function isOneOf<T extends readonly string[]>(
	list: T,
	v: unknown,
): v is T[number] {
	return typeof v === "string" && (list as readonly string[]).includes(v);
}

/* an emailed application is a document, not a paragraph: labelled fields grouped
   into the same sections the form shows. Both the HTML mail and the plain-text
   fallback render from this one shape. */
export interface DocField {
	label: string;
	value: string;
	/* full-width row — for free text that would be squeezed in a two-up grid */
	wide?: boolean;
}

export interface DocSection {
	title: string;
	fields: DocField[];
}

export interface EmailDocument {
	eyebrow: string;
	heading: string;
	intro: string;
	/* the at-a-glance band under the heading */
	highlight: DocField[];
	sections: DocSection[];
	footNote: string;
}

export function courseLabel(slug: string): string {
	if (isCbtSlug(slug)) {
		return "CBT Training (WAEC & JAMB)";
	}
	const course = getCourseBySlug(slug);
	if (!course) return slug;
	return course.d ? `${course.t} (${course.d})` : course.t;
}

export function enrolmentDocument(e: Enrolment): EmailDocument {
	const isCbt = isCbtSlug(e.course);
	const course = getCourseBySlug(e.course);
	/* every way the course is sold, with instalments — staff confirm which one
	   when they agree the start date */
	const courseFee = course
		? feeSummary(course)
		: isCbt
			? `From ${CBT_FROM_PRICE}`
			: "—";
	const courseDuration =
		course?.duration ?? (isCbt ? "1 session – 4 Weeks" : "—");
	const courseName = isCbt ? "CBT Training" : (course?.t ?? e.course);

	const background: DocField[] = [
		{ label: "Prior tech experience", value: e.experience },
	];
	if (e.experience === "Yes" && e.experienceDetail) {
		background.push({
			label: "Experience described",
			value: e.experienceDetail,
			wide: true,
		});
	}
	background.push({ label: "Suitable laptop", value: e.laptop });

	const sections: DocSection[] = [
		{
			title: "Personal information",
			fields: [
				{ label: "Full name", value: e.fullName },
				{ label: "Email", value: e.email },
				{ label: "Phone (WhatsApp)", value: e.phone },
				{ label: "Gender", value: e.gender },
				{ label: "Employment status", value: e.employment },
			],
		},
		{
			title: "Course selection",
			fields: [
				{ label: "Applying for", value: courseLabel(e.course) },
				{ label: "Training mode", value: e.mode },
				{ label: "Course fee", value: courseFee },
				{ label: "Duration", value: courseDuration },
			],
		},
		{ title: "Technical background", fields: background },
		{
			title: "Motivation & commitment",
			fields: [
				{ label: "Heard about us via", value: e.heardFrom },
				{ label: "Can give the hours a week", value: e.commit },
			],
		},
		{
			title: "Agreement",
			fields: [
				{
					label: "Information is accurate",
					value: e.accurate ? "Confirmed" : "Not confirmed",
				},
				{
					label: "Session and payment updates",
					value: e.updates ? "Yes, by email and SMS" : "No",
				},
			],
		},
	];

	if (e.comments) {
		sections.push({
			title: "Additional comments",
			fields: [{ label: "From the applicant", value: e.comments, wide: true }],
		});
	}

	return {
		eyebrow: "Enrolment application",
		heading: e.fullName,
		intro: `${e.fullName} has applied for ${courseLabel(e.course)} via ${CONTACT.website}. Reply to this email to reach them directly.`,
		highlight: [
			{ label: "Course", value: courseName },
			{ label: "Fee", value: courseFee },
			{ label: "Duration", value: courseDuration },
			{ label: "Mode", value: e.mode },
		],
		sections,
		footNote:
			"Sent from the enrolment form. Nothing has been confirmed to the applicant beyond receipt.",
	};
}

export interface ComposedEnrolment {
	subject: string;
	body: string;
	mailto: string;
	whatsapp: string;
}

/* the plain-text twin of the HTML mail — also the body handed to the visitor's
   own mail app or WhatsApp when delivery fails, so an application is never lost */
export function composeEnrolment(e: Enrolment): ComposedEnrolment {
	const doc = enrolmentDocument(e);
	const subject = `Enrolment — ${courseLabel(e.course)} — ${e.fullName}`;

	const body = [
		doc.intro,
		"",
		...doc.sections.flatMap((s) => [
			s.title.toUpperCase(),
			...s.fields.map((f) => `${f.label}: ${f.value}`),
			"",
		]),
	]
		.join("\n")
		.trimEnd();

	return {
		subject,
		body,
		mailto: `mailto:${CONTACT.email}?subject=${encodeURIComponent(
			subject,
		)}&body=${encodeURIComponent(body)}`,
		whatsapp: `${CONTACT.whatsapp}?text=${encodeURIComponent(
			`${subject}\n\n${body}`,
		)}`,
	};
}

/* An application as the staff console stores it (public.applications in
   nexahub-dash), so the review screen there shows exactly what was sent. */
export interface ApplicationRow {
	course_slug: string;
	full_name: string;
	email: string;
	phone: string;
	gender: string;
	employment: string;
	mode: string;
	has_experience: boolean;
	experience_detail: string;
	has_laptop: boolean;
	heard_from: string;
	can_commit: boolean;
	comments: string;
	notify_consent: boolean;
}

export function toApplicationRow(e: Enrolment): ApplicationRow {
	return {
		course_slug: e.course,
		full_name: e.fullName,
		email: e.email.toLowerCase(),
		phone: e.phone,
		gender: e.gender,
		employment: e.employment,
		mode: e.mode,
		has_experience: e.experience === "Yes",
		experience_detail: e.experience === "Yes" ? e.experienceDetail : "",
		has_laptop: e.laptop === "Yes",
		heard_from: e.heardFrom,
		can_commit: e.commit === "Yes",
		comments: e.comments,
		notify_consent: e.updates,
	};
}
