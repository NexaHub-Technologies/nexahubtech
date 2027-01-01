import { describe, expect, it } from "vitest";
import { COURSES } from "../../lib/courses";
import { coursePage, PAGES, servicePage } from "../../lib/pages";
import { SERVICES } from "../../lib/services";

/* Search results set descriptions in 14px Arial and cut them at about 960px on
   desktop and 680px on mobile (three lines), and SEO tools flag anything over
   about 158 characters. A description is the page's pitch in a result or a
   share preview, so it has to survive the narrower cut whole. Widths are
   Arial's advances in thousandths of an em (measured from Liberation Sans,
   which shares Arial's metrics). */
const MAX_PX = 680;
const MAX_CHARS = 158;

const ADVANCE: Record<string, number> = {};
const groups: [number, string][] = [
	[191, "'"],
	[222, "ijl’‘"],
	[278, " !,./:;I[\\]ft"],
	[333, "()-`r“”·"],
	[355, '"'],
	[389, "*"],
	[500, "Jcksvxyz"],
	[556, "#$0123456789?L_abdeghnopqu–"],
	[584, "+<=>~"],
	[611, "FTZ"],
	[667, "&ABEKPSVXY"],
	[722, "CDHNRUw₦"],
	[778, "GOQ"],
	[833, "Mm"],
	[889, "%"],
	[944, "W"],
	[1000, "—…"],
	[1015, "@"],
];
for (const [w, chars] of groups) for (const c of chars) ADVANCE[c] = w;

function widthPx(text: string, size = 14) {
	let em = 0;
	for (const c of text) {
		const w = ADVANCE[c];
		if (w === undefined)
			throw new Error(`no width for "${c}": add it to ADVANCE`);
		em += w;
	}
	return (em / 1000) * size;
}

const pages = [
	...Object.values(PAGES),
	...COURSES.map(coursePage),
	...SERVICES.map(servicePage),
];

describe("meta descriptions", () => {
	it("measures text the way a search result sets it", () => {
		/* a check on the table itself: "NexaHubTech" in 14px Arial */
		expect(Math.round(widthPx("NexaHubTech"))).toBe(89);
	});

	it.each(
		pages.map((p) => [p.path, p.description] as const),
	)("%s fits a mobile search result", (_path, description) => {
		expect(description.length).toBeLessThanOrEqual(MAX_CHARS);
		expect(widthPx(description)).toBeLessThanOrEqual(MAX_PX);
	});
});
