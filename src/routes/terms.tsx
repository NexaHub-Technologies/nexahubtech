import { createFileRoute } from "@tanstack/react-router";
import { LegalDocument } from "../components/legal/legal-document";
import { TERMS } from "../lib/legal";
import { PAGES } from "../lib/pages";
import { pageMeta } from "../lib/seo";

/* Linked from the Google OAuth consent screen of the NexaHubTech Classes app,
   so it must stay public, server-rendered and indexable. The words are in
   lib/legal.ts. */
export const Route = createFileRoute("/terms")({
	component: Terms,
	head: () => pageMeta(PAGES.terms),
});

function Terms() {
	return (
		<LegalDocument
			title="Terms of Service"
			intro="The agreement between you and NexaHubTech when you apply for a course, take a class or use the student portal."
			sections={TERMS}
		/>
	);
}
