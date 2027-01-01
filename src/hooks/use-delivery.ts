import { useState } from "react";

export type DeliveryStatus = "idle" | "sending" | "sent";

/* Sending a form to our inbox, with a way out when that fails: `fallback`
   composes the same message for the visitor's own mail app or WhatsApp, so
   nothing they typed is lost. `handoff` holds it until they go back to the
   form. A second submit while one is in flight is ignored. */
export function useDelivery<T, Handoff>(
	send: (data: T) => Promise<unknown>,
	fallback: (data: T) => Handoff,
) {
	const [status, setStatus] = useState<DeliveryStatus>("idle");
	const [handoff, setHandoff] = useState<Handoff | null>(null);

	async function submit(data: T) {
		if (status === "sending") return;
		setStatus("sending");
		try {
			await send(data);
			setStatus("sent");
		} catch {
			setStatus("idle");
			setHandoff(fallback(data));
		}
	}

	return {
		status,
		handoff,
		submit,
		/* back to an empty form, after a sent message */
		reset: () => setStatus("idle"),
		/* back to the filled-in form, from the handoff */
		dismissHandoff: () => setHandoff(null),
	};
}
