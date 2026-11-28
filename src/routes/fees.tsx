import { createFileRoute, redirect } from "@tanstack/react-router";

/* renamed to /pricing — kept so old links and search results land */
export const Route = createFileRoute("/fees")({
	beforeLoad: () => {
		throw redirect({ to: "/pricing", statusCode: 301 });
	},
});
