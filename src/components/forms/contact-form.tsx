import { useState } from "react";
import { useDelivery } from "../../hooks/use-delivery";
import { CONTACT } from "../../lib/contact";
import { composeEnquiry, type Enquiry, type Intent } from "../../lib/enquiry";
import { sendEnquiry } from "../../lib/send-enquiry";
import { ExternalLink } from "../ui/links";
import { FieldGroup, TextArea, TextField } from "./fields";
import { HandoffPanel, SentPanel } from "./form-status";

const INTENTS: { value: Intent; label: string }[] = [
	{ value: "learn", label: "Learn with you" },
	{ value: "build", label: "Build a product" },
];

/* The contact page's one form. It goes straight to our inbox; if that fails,
   the visitor gets the same enquiry ready for their own mail app instead. */
export function ContactForm() {
	const [intent, setIntent] = useState<Intent>("learn");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const delivery = useDelivery(
		(data: Enquiry) => sendEnquiry({ data }),
		composeEnquiry,
	);

	if (delivery.status === "sent") {
		return (
			<SentPanel
				title="Message sent."
				actions={
					<>
						<ExternalLink href={CONTACT.whatsapp} className="btn btn-teal">
							Message on WhatsApp
						</ExternalLink>
						<button
							type="button"
							className="btn btn-ghost"
							onClick={() => {
								delivery.reset();
								setName("");
								setEmail("");
								setMessage("");
							}}
						>
							Send another
						</button>
					</>
				}
			>
				Thanks — it's landed in our inbox and we'll reply to{" "}
				<strong>{email}</strong>. If it's urgent, WhatsApp is faster.
			</SentPanel>
		);
	}

	if (delivery.handoff) {
		return (
			<HandoffPanel handoff={delivery.handoff} onBack={delivery.dismissHandoff}>
				Something went wrong on our side, so nothing was lost — your message is
				ready to go from your own mail app or WhatsApp instead.
			</HandoffPanel>
		);
	}

	const learning = intent === "learn";

	return (
		<form
			className="card p-7 md:p-8"
			onSubmit={(e) => {
				e.preventDefault();
				delivery.submit({ intent, name, email, message });
			}}
		>
			<FieldGroup legend="I want to…">
				<div className="choice-row">
					{INTENTS.map((i) => (
						<button
							key={i.value}
							type="button"
							className="choice"
							data-on={intent === i.value}
							onClick={() => setIntent(i.value)}
						>
							{i.label}
						</button>
					))}
				</div>
			</FieldGroup>

			<TextField
				id="name"
				label="Your name"
				required
				autoComplete="name"
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>
			<TextField
				id="email"
				label="Email"
				type="email"
				required
				autoComplete="email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<TextArea
				id="message"
				label={
					learning ? "Tell us about your goals" : "Tell us about your project"
				}
				required
				value={message}
				onChange={(e) => setMessage(e.target.value)}
				placeholder={
					learning
						? "Where are you starting from, and what do you want to build?"
						: "What are you building, and what would success look like?"
				}
			/>

			<button
				type="submit"
				className="btn btn-primary w-full"
				disabled={delivery.status === "sending"}
			>
				{delivery.status === "sending" ? "Sending…" : "Send message"}
			</button>
			<p className="text-[0.82rem] text-mute mt-3 text-center">
				Goes straight to our inbox. We usually reply within a day.
			</p>
		</form>
	);
}
