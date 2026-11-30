import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "../components/legal/legal-document";
import { PRIVACY } from "../lib/legal";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

/* Linked from the Google OAuth consent screen of the NexaHubTech Classes app,
   so it must stay public, server-rendered and indexable. The words are in
   lib/legal.ts. */
export const Route = createFileRoute("/privacy")({
	component: Privacy,
	head: () => pageMeta(PAGES.privacy),
});

function Privacy() {
	return (
		<LegalDocument
			title="Privacy Policy"
			intro="What personal data we collect, why, who we share it with, and what you can ask us to do with it."
			sections={PRIVACY}
		/>
	);
}
