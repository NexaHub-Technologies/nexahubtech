import { describe, expect, it } from "vitest";
import { pageMarkdown } from "../../lib/discovery/markdown";
import {
	type LegalSection,
	LIMITED_USE,
	MEET_SCOPE,
	PRIVACY,
	TERMS,
} from "../../lib/legal";
import { INDEXABLE_PAGES, PAGES, type Page } from "../../lib/pages";

/* The Privacy Policy and the Terms are the links on the Google OAuth consent
   screen of the NexaHubTech Classes app. Google's review reads them for a few
   exact things, and a broken link or a missing sentence fails that review. */

const text = (sections: LegalSection[]) =>
	sections
		.flatMap((s) => s.blocks)
		.flatMap((b) => ("p" in b ? [b.p] : b.ul))
		.join("\n");

const links = (sections: LegalSection[]) =>
	[...text(sections).matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((m) => m[1]);

describe("the privacy policy, as Google's OAuth review reads it", () => {
	it("carries the Limited Use disclosure word for word", () => {
		const plain = LIMITED_USE.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
		expect(plain).toBe(
			"NexaHubTech's use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
		);
		expect(LIMITED_USE).toContain(
			"[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)",
		);
		expect(text(PRIVACY)).toContain(LIMITED_USE);
	});

	it("gives Google user data its own section, naming the one scope", () => {
		const google = PRIVACY.find((s) => s.id === "google");
		expect(google?.t).toMatch(/Google/);
		expect(text(google ? [google] : [])).toContain(MEET_SCOPE);
	});

	it("links to Google's policies and to revoking access", () => {
		const all = links(PRIVACY);
		expect(all).toContain("https://policies.google.com/privacy");
		expect(all).toContain("https://policies.google.com/terms");
		expect(all).toContain("https://myaccount.google.com/permissions");
	});

	it("is public and indexable, like the terms", () => {
		for (const p of [PAGES.privacy, PAGES.terms] as Page[]) {
			expect(p.noindex, p.path).toBeUndefined();
			expect(INDEXABLE_PAGES).toContain(p);
		}
	});
});

describe.each([
	["privacy", PRIVACY],
	["terms", TERMS],
] as const)("the %s page", (_name, sections) => {
	it("gives every section its own anchor", () => {
		const ids = sections.map((s) => s.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("links only to real pages, real sections and real addresses", () => {
		const ids = new Set(sections.map((s) => s.id));
		const paths = new Set(INDEXABLE_PAGES.map((p) => p.path));
		for (const href of links(sections)) {
			if (href.startsWith("#")) expect(ids, href).toContain(href.slice(1));
			else if (href.startsWith("/")) expect(paths, href).toContain(href);
			else expect(href).toMatch(/^(https:\/\/|mailto:|tel:)/);
		}
	});

	it("leaves no site-relative link in its markdown mirror", () => {
		const page = _name === "privacy" ? PAGES.privacy : PAGES.terms;
		expect(pageMarkdown(page)).not.toMatch(/\]\((\/|#)/);
	});
});
