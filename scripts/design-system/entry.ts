/* What the design system's bundle exposes as window.NexaHub. courseBySlug lets
   the fee previews show a real course; WORK and TEAM give the evidence cards
   real entries to render. */

import { CourseCard } from "../../src/components/courses/course-card";
import { FeeLines, PriceBox } from "../../src/components/courses/fees";
import {
	CaseStudyCard,
	LogoRow,
	PersonCard,
	Quote,
	TextSlot,
} from "../../src/components/evidence/cards";
import { Figure } from "../../src/components/evidence/figure";
import { Footer } from "../../src/components/layout/footer";
import { Header } from "../../src/components/layout/header";
import { Logo } from "../../src/components/layout/logo";
import {
	AcademyFacts,
	AcademyHero,
	HowItWorks,
	InsideTheCentre,
	LearnerQuotes,
	LearnerWork,
	StudioProof,
	Tracks,
} from "../../src/components/sections/academy";
import {
	AcademyPointer,
	ClientLogos,
	ClientQuotes,
	FeaturedWork,
	Services,
	StudioProcess,
} from "../../src/components/sections/studio";
import { StudioHero } from "../../src/components/sections/studio-hero";
import { ClosingCTA } from "../../src/components/ui/cta";
import {
	Eyebrow,
	PageHead,
	SectionHead,
} from "../../src/components/ui/headings";
import { getCourseBySlug } from "../../src/lib/courses";
import { CLIENT_LOGOS, TEAM } from "../../src/lib/evidence";
import { WORK } from "../../src/lib/work";

declare global {
	interface Window {
		NexaHub: unknown;
	}
}

window.NexaHub = {
	Logo,
	Eyebrow,
	SectionHead,
	PageHead,
	Header,
	Footer,
	Figure,
	TextSlot,
	LogoRow,
	CaseStudyCard,
	Quote,
	PersonCard,
	StudioHero,
	ClientLogos,
	FeaturedWork,
	Services,
	StudioProcess,
	ClientQuotes,
	AcademyPointer,
	AcademyHero,
	AcademyFacts,
	Tracks,
	HowItWorks,
	InsideTheCentre,
	LearnerWork,
	LearnerQuotes,
	StudioProof,
	ClosingCTA,
	CourseCard,
	PriceBox,
	FeeLines,
	courseBySlug: getCourseBySlug,
	work: WORK,
	team: TEAM,
	clientLogos: CLIENT_LOGOS,
};
