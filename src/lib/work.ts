/* Shipped work, for the company. /services says what we do; this says what we
   have actually built, which is the part a client is really deciding on.

   Deliberately architectural rather than promotional: each entry states the
   problem and the decision that made it interesting, because the eleven steps on
   /approach are the pitch and these are the evidence. No metrics are quoted —
   none have been supplied, and inventing them would be worse than omitting them. */

export interface CaseStudy {
	slug: string;
	t: string;
	/* what kind of thing it is, in three or four words */
	kind: string;
	tagline: string;
	/* what was actually hard about it */
	problem: string;
	/* the decision worth reading about */
	approach: string;
	stack: string[];
	/* the live product, linked from /work so a reader can see it for themselves */
	url?: string;
}

export const WORK: CaseStudy[] = [
	{
		slug: "domicop",
		url: "https://domicoop.org/",
		t: "DOMICOOP",
		kind: "Cooperative society platform",
		tagline:
			"Members, contributions and loans, with the society's own rules enforced by the database.",
		problem:
			"A cooperative runs on rules about who may see what and who may approve what, and those rules are the product rather than a feature of it. Software of this kind usually checks them in the interface — which means they hold right up until somebody addresses the API directly.",
		approach:
			"Roles travel as custom JWT claims and are enforced by row-level security in Postgres, so permissions are applied where the data lives instead of where it is displayed. A treasurer and an ordinary member issuing an identical query get different rows back, and no client can opt out of that. The mobile app is built on Expo Router, and the same policies serve it and the web without being written twice.",
		stack: [
			"Expo",
			"Supabase / Postgres / S3",
			"React / TanStack Start",
			"TanStack Router",
			"Elysia on Bun",
		],
	},
	{
		slug: "sign-me-out",
		url: "https://sign-me-out.app/",
		t: "Sign Me Out",
		kind: "Social product",
		tagline:
			"The Nigerian university sign-out tradition, on a surface that never runs out.",
		problem:
			"Final-year students sign each other's shirts and folders on the last day. It is a tradition with a hard physical limit: the surface runs out, the ink fades, and anyone who was not there that afternoon is simply not on it.",
		approach:
			"A shared, infinite canvas where signatures are drawn rather than typed — which makes it a rendering and concurrency problem rather than a CRUD one. Many people mark one surface at once, and it has to stay readable, and still open quickly for somebody returning to it a year later.",
		stack: [
			"Konva.js",
			"TanStack Start",
			"Elysia on Bun",
			"Supabase",
			"Paystack",
		],
	},
];
