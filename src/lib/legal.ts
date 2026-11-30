import { CONTACT } from "./contact";

/* The Privacy Policy and the Terms of Service, as data.

   Both pages are the links on the Google Cloud OAuth consent screen for the
   "NexaHubTech Classes" app, so the privacy policy must meet Google's API
   Services User Data Policy, and both must meet Nigeria's Data Protection Act
   2023. Every claim here describes something the website, the staff console or
   the student portal actually does: change the practice first, then the words.

   The route renders this and the markdown mirror prints it, so the two cannot
   disagree. Text uses three bits of inline markdown, which both understand:
   [words](href) for a link (https:, mailto:, tel:, a site path or a #section),
   **bold** and `code`. legal.test.ts checks every link and the Limited Use
   sentence. */

/* shown as "Last updated" on both pages: change it whenever the words change */
export const LEGAL_UPDATED = "2026-11-30";

export function legalDate(iso = LEGAL_UPDATED): string {
	return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
}

export type LegalBlock = { p: string } | { ul: string[] };

export interface LegalSection {
	id: string;
	t: string;
	blocks: LegalBlock[];
}

/* how long a student's record is kept after their last course ends */
export const RETENTION_YEARS = 5;

/* the Google API scope the class-host connection asks for — the only one */
export const MEET_SCOPE =
	"https://www.googleapis.com/auth/meetings.space.created";

/* Google requires this sentence word for word (the Limited Use disclosure) */
export const LIMITED_USE =
	"NexaHubTech's use and transfer of information received from Google APIs to any other app will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.";

const EMAIL = `[${CONTACT.email}](mailto:${CONTACT.email})`;
const PHONE = `[${CONTACT.phoneDisplay}](tel:${CONTACT.phone})`;
const COMPANY = `NexaHubTech Limited (RC ${CONTACT.rc})`;
const ADDRESS = `${CONTACT.address}, Nigeria`;
const GOOGLE_PRIVACY =
	"[Google's Privacy Policy](https://policies.google.com/privacy)";
const GOOGLE_TERMS =
	"[Google's Terms of Service](https://policies.google.com/terms)";

export const PRIVACY: LegalSection[] = [
	{
		id: "who-we-are",
		t: "Who we are",
		blocks: [
			{
				p: `This policy explains what personal data NexaHubTech collects, why, and what you can ask us to do with it. NexaHubTech is ${COMPANY}, a Nigerian company that builds software and runs NexaHubTech Academy, which teaches tech skills in live classes, online and in person at our centre in Kubwa, Abuja.`,
			},
			{
				p: `We decide how your data is used, so under Nigeria's Data Protection Act 2023 (NDPA) we are its data controller. You can reach us at ${EMAIL} or ${PHONE}, or write to us at ${ADDRESS}.`,
			},
			{
				p: "It covers this website, the NexaHubTech Academy student portal and staff console, and the live classes we run on Google Meet.",
			},
		],
	},
	{
		id: "what-we-collect",
		t: "What we collect and why",
		blocks: [
			{
				p: "**When you apply on this website.** The enrolment form asks for:",
			},
			{
				ul: [
					"your full name, email address and phone number",
					"your gender and employment status",
					"the course you want and how you want to take it (online, in-home or hybrid)",
					"whether you have done anything similar before, and what",
					"whether you have a laptop, how you heard about us, and whether you can commit to the course",
					"any comments you add",
					"whether you agree to receive class and payment messages from us by email and SMS",
				],
			},
			{
				p: "We use this to review your application and to contact you about it. It is sent to our staff by our email provider and saved in our staff console.",
			},
			{
				p: "**When you send us a message on this website.** The contact form asks for your name, email address and message. We use them to reply to you.",
			},
			{
				p: "**When you become a student.** Once we approve your application, we create a student record in our staff console. It holds:",
			},
			{
				ul: [
					"the details from your application, and, if you give them, your date of birth and address",
					"your enrolment status on each course",
					"your invoices and payments: the amount, how you paid and the payment reference",
					"your assignments, the coursework files you upload, and the grades and feedback you receive",
					"your student portal login: your email address and a password, which is stored hashed and never in plain text",
				],
			},
			{
				p: "Our staff console also keeps an audit log of the changes staff make to records, so we can see who changed what and when.",
			},
			{
				p: "We use your student record to run your course: to teach you, take attendance, issue invoices, record payments, grade your work and give you feedback.",
			},
			{
				p: "**When you join a live class.** See [Google Meet and Google user data](#google) below.",
			},
			{
				p: "**Why we are allowed to use it.** Reviewing your application is a step you ask us to take before you enrol, and using your student record is how we deliver the course you have agreed to take. We send you class and payment messages by email and SMS only if you agree to receive them, and you can withdraw that agreement at any time.",
			},
		],
	},
	{
		id: "google",
		t: "Google Meet and Google user data",
		blocks: [
			{
				p: `Our live classes run on Google Meet. Our app, NexaHubTech Classes, is used only by NexaHubTech staff. It connects one NexaHubTech Google Workspace account, the one that hosts our classes, using a single Google permission (OAuth scope): \`${MEET_SCOPE}\`.`,
			},
			{ p: "With that permission, the app does only these things:" },
			{
				ul: [
					"it creates Google Meet meeting spaces for scheduled classes",
					"it changes or ends those meeting spaces, for example to lock the meeting for a class that has been cancelled",
					"after a class, it reads the attendance records, and the links to any recording or transcript, for those meeting spaces only",
				],
			},
			{ p: "The data it reads from Google is:" },
			{
				ul: [
					"each participant's display name, as shown in Meet",
					"whether they joined signed in to a Google account, as a guest or by phone",
					"the times they joined and left, and the minutes they attended",
					"the Google Drive or Google Docs links of any recording or transcript of the class",
				],
			},
			{
				p: "It does not access email, contacts, calendars or Google Drive files, and it cannot see any meeting it did not create.",
			},
			{
				p: "We use this data to show students the links to their classes, to record class attendance, and to let staff share a class's recording with that class's students. We match attendance to a student by the name they joined with, so please join with the name you registered with.",
			},
			{
				p: `Students and guests never sign in to our app with Google. You join a class from its Meet link, with your own Google account or as a guest, and Google's own terms apply to that: see ${GOOGLE_PRIVACY} and ${GOOGLE_TERMS}.`,
			},
			{ p: LIMITED_USE },
			{ p: "In particular, we:" },
			{
				ul: [
					"do not sell Google user data",
					"do not use it for advertising",
					"do not use it to train artificial intelligence or machine learning models",
					"do not let anyone read it except the staff running the class, or where that is needed for security, to comply with the law, or with your consent",
				],
			},
			{
				p: "The account that hosts our classes can remove the app's access at any time at [myaccount.google.com/permissions](https://myaccount.google.com/permissions). Students can ask us to delete their attendance records: see [Your rights](#your-rights).",
			},
		],
	},
	{
		id: "sharing",
		t: "Who we share it with",
		blocks: [
			{
				p: "We do not sell your personal data. We share it only with the service providers who run parts of our service for us, and only so they can do that work:",
			},
			{
				ul: [
					"**Neon**: our database, sign-in and file storage, hosted in the European Union (Frankfurt, Germany)",
					"**Vercel**: hosts this website and our apps",
					"**Google**: Google Meet, for live classes",
					"**Paystack**: card payments. Paystack handles your card details; we receive the amount, the payment method and the reference",
					"**our email and SMS providers**: deliver our messages to you, and applications and enquiries to our staff",
				],
			},
			{
				p: "Because Neon stores our data in Germany, and our other providers may process it in other countries, your data is held outside Nigeria. We use these providers only to run the services described in this policy.",
			},
			{
				p: "We may also disclose personal data where the law requires it, for example to a court or a regulator.",
			},
		],
	},
	{
		id: "security",
		t: "How we keep it safe",
		blocks: [
			{
				ul: [
					"Every connection to this website, the student portal and the staff console is encrypted (HTTPS).",
					"Access to our database is limited by row-level security, so staff and students see only what their role allows. A student sees their own record, not anyone else's.",
					"Coursework files can only be downloaded through short-lived signed links.",
					"Passwords are stored hashed, never in plain text.",
				],
			},
		],
	},
	{
		id: "retention",
		t: "How long we keep it",
		blocks: [
			{
				ul: [
					`We keep your student record while you are enrolled, and for ${RETENTION_YEARS} years after your last course ends or you leave.`,
					"Attendance records are kept with your student record, for the same time.",
					"Class recordings stay in the Google Drive of the account that hosts our classes until our staff delete them.",
				],
			},
			{
				p: "You can ask us to delete your data sooner: see [Your rights](#your-rights).",
			},
		],
	},
	{
		id: "your-rights",
		t: "Your rights",
		blocks: [
			{ p: "Under the NDPA you have the right to:" },
			{
				ul: [
					"**access** the personal data we hold about you",
					"**correct** data that is wrong or incomplete",
					"**delete** your data, including your class attendance records",
					"**restrict or object to** how we use your data",
					"**data portability**: receive your data in a common format, or have it sent to someone else",
					"**withdraw your consent** at any time, for example to class and payment messages by email or SMS",
					"**complain** to the Nigeria Data Protection Commission (NDPC) at [ndpc.gov.ng](https://ndpc.gov.ng)",
				],
			},
			{
				p: `To make a request, email ${EMAIL} and say what you would like us to do. We may ask you to confirm who you are first. We will reply within 30 days.`,
			},
		],
	},
	{
		id: "children",
		t: "Students under 18",
		blocks: [
			{
				p: "Students under 18 can enrol only with the consent of a parent or guardian. The parent or guardian can make any of the requests in [Your rights](#your-rights) on the student's behalf.",
			},
		],
	},
	{
		id: "cookies",
		t: "Cookies and local storage",
		blocks: [
			{
				p: "This website uses no analytics or advertising trackers. It sets one cookie, `nht-mode`, which remembers whether you were last looking at our software studio or at NexaHubTech Academy, so the site opens in the same section next time. It keeps a copy of the same setting in your browser's local storage. It holds nothing else and lasts one year.",
			},
			{
				p: "The student portal and the staff console use a cookie to keep you signed in. They use no advertising trackers either.",
			},
		],
	},
	{
		id: "changes",
		t: "Changes to this policy",
		blocks: [
			{
				p: "When we change this policy, we publish the new version on this page and update the date at the top. If a change affects how we use your data, we will also tell enrolled students by email.",
			},
		],
	},
	{
		id: "contact",
		t: "Contact us",
		blocks: [
			{
				ul: [
					COMPANY,
					ADDRESS,
					`Email: ${EMAIL}`,
					`Phone and WhatsApp: ${PHONE}`,
				],
			},
		],
	},
];

export const TERMS: LegalSection[] = [
	{
		id: "about",
		t: "Who these terms are between",
		blocks: [
			{
				p: `These terms are an agreement between you and ${COMPANY}, of ${ADDRESS} ("NexaHubTech", "we", "us"). They apply when you use this website, apply for or take a NexaHubTech Academy course, or use the student portal.`,
			},
			{
				p: "By applying for a course or using the student portal, you agree to these terms. Our [Privacy Policy](/privacy) explains how we handle your personal data.",
			},
		],
	},
	{
		id: "enrolment",
		t: "Applying and enrolling",
		blocks: [
			{
				ul: [
					"Sending the enrolment form is an application, not a place. You have a place on a course only once we approve your application and confirm it to you.",
					"The information you give us must be accurate and your own.",
					"Students under 18 can enrol only with the consent of a parent or guardian.",
				],
			},
		],
	},
	{
		id: "fees",
		t: "Fees and payment",
		blocks: [
			{
				ul: [
					"Each course's fee is shown on its course page and on our [Pricing](/fees) page, in Nigerian naira, and covers the whole course. Online and in-person places are priced differently.",
					"You pay the fee in full before your first session, or in the equal instalments shown on the course page, which cost a little more in total. We agree your payment plan with you when you enrol.",
					"We send you an invoice for each amount due.",
					"If an instalment is not paid when it is due, we may pause your access to classes and to the student portal until it is paid.",
					"Fees are non-refundable once paid. This does not affect any rights you have under Nigerian consumer protection law.",
				],
			},
		],
	},
	{
		id: "classes",
		t: "Live classes",
		blocks: [
			{
				ul: [
					"Be respectful to your instructor and the other students.",
					"Join with the real name you registered with, so your attendance is recorded.",
					"Do not record a class, or share its link, recording or materials, without our permission.",
					"We may remove anyone who disrupts a class.",
				],
			},
		],
	},
	{
		id: "accounts",
		t: "Your student portal account",
		blocks: [
			{
				ul: [
					"Keep your password private. If you think someone else knows it, change it and tell us.",
					"An account is for one person. Do not share it or let anyone else use it.",
					"You are responsible for what is done with your account.",
				],
			},
		],
	},
	{
		id: "coursework",
		t: "Coursework and course materials",
		blocks: [
			{
				ul: [
					"The coursework you submit stays yours. You give us permission to store it, grade it and give you feedback on it.",
					"Our course materials remain ours. They are for your own learning only: do not copy, sell or share them.",
				],
			},
		],
	},
	{
		id: "recordings",
		t: "Class recordings",
		blocks: [
			{
				p: "We may record live classes. A recording is shared only with the students enrolled on that course, and only for their learning. Do not download it to share, or pass it on to anyone else.",
			},
		],
	},
	{
		id: "third-parties",
		t: "Other services",
		blocks: [
			{
				p: `Live classes run on Google Meet and card payments go through Paystack. Each has its own terms, which apply when you use it. For Google Meet, see ${GOOGLE_TERMS} and ${GOOGLE_PRIVACY}.`,
			},
		],
	},
	{
		id: "availability",
		t: "Availability",
		blocks: [
			{
				p: 'We provide this website, the student portal and our online services "as is". We work to keep them running, but we cannot guarantee they will always be available or free of errors.',
			},
		],
	},
	{
		id: "liability",
		t: "Our liability",
		blocks: [
			{
				p: "As far as the law allows, our total liability to you for anything to do with a course is limited to the fees you have paid us for that course. Nothing in these terms limits a liability that Nigerian law does not allow us to limit.",
			},
		],
	},
	{
		id: "suspension",
		t: "Suspension and ending",
		blocks: [
			{
				p: "We may suspend or end your place on a course, or your student portal account, if you break these terms, for example by not paying, disrupting classes or sharing course materials or recordings. You can stop taking a course at any time by telling us; the fees section above applies to anything you have paid.",
			},
		],
	},
	{
		id: "law",
		t: "Governing law",
		blocks: [
			{
				p: "These terms are governed by the laws of the Federal Republic of Nigeria.",
			},
		],
	},
	{
		id: "changes",
		t: "Changes to these terms",
		blocks: [
			{
				p: "When we change these terms, we publish the new version on this page and update the date at the top. If a change affects students who are already enrolled, we will tell them by email before it applies to them.",
			},
		],
	},
	{
		id: "contact",
		t: "Contact us",
		blocks: [
			{
				ul: [
					COMPANY,
					ADDRESS,
					`Email: ${EMAIL}`,
					`Phone and WhatsApp: ${PHONE}`,
				],
			},
		],
	},
];
