import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useDelivery } from "../../hooks/use-delivery";
import { CBT_FROM_PRICE, isCbtSlug } from "../../lib/cbt";
import { CONTACT } from "../../lib/contact";
import { COURSES, getCourseBySlug, priceLabel } from "../../lib/courses";
import {
	composeEnrolment,
	EMPLOYMENT,
	EMPTY_ENROLMENT,
	type Enrolment,
	type EnrolmentDraft,
	GENDERS,
	missingAnswer,
	REFERRALS,
	TRAINING_MODES,
	YES_NO,
} from "../../lib/enrolment";
import { sendEnrolment } from "../../lib/send-enrolment";
import { ExternalLink } from "../ui/links";
import { ChoiceGroup, FormSection, TextArea, TextField } from "./fields";
import { HandoffPanel, SentPanel } from "./form-status";

/* The application form, in the sections of the school's paper registration
   form. The course is held by the page rather than the form, because the
   summary beside the form shows it too. */
export function EnrolForm({
	course,
	setCourse,
}: {
	course: string;
	setCourse: (slug: string) => void;
}) {
	/* the answers as typed. Its own `course` stays empty: the course is the
	   page's, from the props, and joins the answers on submit */
	const [answers, setAnswers] = useState<EnrolmentDraft>(EMPTY_ENROLMENT);
	const [error, setError] = useState("");
	const delivery = useDelivery(
		(data: Enrolment) => sendEnrolment({ data }),
		composeEnrolment,
	);

	if (delivery.status === "sent") {
		const courseName = isCbtSlug(course)
			? "CBT Training"
			: (getCourseBySlug(course)?.t ?? course);
		return (
			<SentPanel
				title="Application sent."
				actions={
					<>
						<ExternalLink href={CONTACT.whatsapp} className="btn btn-teal">
							Message on WhatsApp
						</ExternalLink>
						<Link to="/courses" className="btn btn-ghost">
							Back to courses
						</Link>
					</>
				}
			>
				Thanks, {answers.fullName.split(" ")[0]} — your application for{" "}
				<strong>{courseName}</strong> has landed in our inbox. We'll reply to{" "}
				<strong>{answers.email}</strong> with your start date and session times.
				Submitting doesn't guarantee a place; we may reach out first for a short
				screening chat.
			</SentPanel>
		);
	}

	if (delivery.handoff) {
		return (
			<HandoffPanel handoff={delivery.handoff} onBack={delivery.dismissHandoff}>
				Something went wrong on our side, so nothing was lost — your full
				application is ready to send from your own mail app or WhatsApp instead.
			</HandoffPanel>
		);
	}

	function update<K extends keyof EnrolmentDraft>(
		key: K,
		value: EnrolmentDraft[K],
	) {
		setAnswers((a) => ({ ...a, [key]: value }));
	}

	/* a choice also clears the error as soon as the missing answer is given,
	   so the message never sits there contradicting the form */
	function choose<K extends keyof EnrolmentDraft>(key: K) {
		return (value: EnrolmentDraft[K]) => {
			setError("");
			update(key, value);
		};
	}

	return (
		<form
			className="card p-7 md:p-8"
			onSubmit={(e) => {
				e.preventDefault();
				const draft = { ...answers, course };
				const gap = missingAnswer(draft);
				if (gap) {
					setError(gap);
					return;
				}
				setError("");
				/* missingAnswer has checked every choice is made */
				delivery.submit(draft as Enrolment);
			}}
		>
			<FormSection
				title="Personal information"
				note="How we identify you and reach you about your application."
			/>

			<TextField
				id="fullName"
				label="Full name"
				required
				maxLength={120}
				autoComplete="name"
				value={answers.fullName}
				onChange={(e) => update("fullName", e.target.value)}
			/>

			<div className="grid sm:grid-cols-2 gap-x-5">
				<TextField
					id="email"
					label="Email"
					type="email"
					required
					autoComplete="email"
					value={answers.email}
					onChange={(e) => update("email", e.target.value)}
				/>
				<TextField
					id="phone"
					label="Phone (WhatsApp preferred)"
					type="tel"
					required
					maxLength={40}
					autoComplete="tel"
					placeholder="0913 451 3173"
					value={answers.phone}
					onChange={(e) => update("phone", e.target.value)}
				/>
			</div>

			<ChoiceGroup
				name="gender"
				label="Gender"
				options={GENDERS}
				value={answers.gender}
				onChange={choose("gender")}
			/>
			<ChoiceGroup
				name="employment"
				label="Employment status"
				options={EMPLOYMENT}
				value={answers.employment}
				onChange={choose("employment")}
			/>

			<FormSection
				title="Course selection"
				note="The track and format that match your goals and availability."
			/>

			<label className="field" htmlFor="course">
				<span>Course you're applying for</span>
				<select
					id="course"
					name="course"
					className="select"
					required
					value={course}
					onChange={(e) => setCourse(e.target.value)}
				>
					<option value="" disabled>
						Choose a course or programme…
					</option>
					<optgroup label="Exam preparation">
						<option value="cbt-training">
							CBT Training (WAEC & JAMB) — From {CBT_FROM_PRICE} · 1 session – 4
							Weeks
						</option>
					</optgroup>
					<optgroup label="Software & Tech Tracks">
						{COURSES.map((c) => (
							<option key={c.slug} value={c.slug}>
								{c.t}
								{c.d ? ` — ${c.d}` : ""} · {priceLabel(c)} · {c.duration}
							</option>
						))}
					</optgroup>
				</select>
			</label>

			<ChoiceGroup
				name="mode"
				label="Training mode"
				options={TRAINING_MODES}
				value={answers.mode}
				onChange={choose("mode")}
			/>

			<FormSection
				title="Technical background"
				note="Where you're starting from, and whether you have the tools to take part."
			/>

			<ChoiceGroup
				name="experience"
				label="Do you have prior experience in tech?"
				options={YES_NO}
				value={answers.experience}
				onChange={choose("experience")}
			/>

			{answers.experience === "Yes" && (
				<TextArea
					id="experienceDetail"
					label="Briefly describe your experience"
					maxLength={2000}
					value={answers.experienceDetail}
					onChange={(e) => update("experienceDetail", e.target.value)}
					placeholder="What have you built or studied so far?"
				/>
			)}

			<ChoiceGroup
				name="laptop"
				label="Do you own a laptop suitable for training?"
				options={YES_NO}
				value={answers.laptop}
				onChange={choose("laptop")}
			/>

			<FormSection
				title="Motivation & commitment"
				note="How you found us, and how much time you can give each week."
			/>

			<ChoiceGroup
				name="heardFrom"
				label="How did you hear about NexaHubTech?"
				options={REFERRALS}
				value={answers.heardFrom}
				onChange={choose("heardFrom")}
			/>
			<ChoiceGroup
				name="commit"
				label="Can you give the hours a week this course asks for?"
				options={YES_NO}
				value={answers.commit}
				onChange={choose("commit")}
			/>

			<FormSection
				title="Anything else"
				note="Optional — anything you'd like us to know before we review this."
			/>

			<TextArea
				id="comments"
				label="Additional comments"
				maxLength={2000}
				value={answers.comments}
				onChange={(e) => update("comments", e.target.value)}
				placeholder="Optional"
			/>

			<FormSection
				title="Agreement"
				note="One last check before your application goes over."
			/>

			<label className="check" htmlFor="accurate">
				<input
					id="accurate"
					name="accurate"
					type="checkbox"
					required
					checked={answers.accurate}
					onChange={(e) => update("accurate", e.target.checked)}
				/>
				<span>I confirm that all the information I've given is accurate.</span>
			</label>

			<label className="check" htmlFor="updates">
				<input
					id="updates"
					name="updates"
					type="checkbox"
					checked={answers.updates}
					onChange={(e) => update("updates", e.target.checked)}
				/>
				<span>
					Send me session reminders and payment updates by email and SMS.
				</span>
			</label>

			{error && (
				<p className="form-error" role="alert">
					{error}
				</p>
			)}

			<button
				type="submit"
				className="btn btn-primary w-full mt-6"
				disabled={delivery.status === "sending"}
			>
				{delivery.status === "sending" ? "Sending…" : "Submit application"}
			</button>
			<p className="text-[0.82rem] text-mute mt-3 text-center">
				Goes straight to our inbox. Submitting doesn't guarantee a place — we
				may contact you for a short screening chat first.
			</p>
		</form>
	);
}
