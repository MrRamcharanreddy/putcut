import { OcDataBuddyIcon, OcMarbleIcon, } from "@putcut/ui/icons";

export const SITE_URL = "https://putcut.app";

export const SITE_INFO = {
	title: "PutCut",
	description:
		"PutCut now auto-creates motion graphics from text & data — editable, exportable, professional",
	url: SITE_URL,
	openGraphImage: "/open-graph/default.jpg",
	twitterImage: "/open-graph/default.jpg",
	favicon: "/favicon.ico",
};

export type ExternalTool = {
	name: string;
	description: string;
	url: string;
	icon: React.ElementType;
};

export const EXTERNAL_TOOLS: ExternalTool[] = [
	{
		name: "Marble",
		description:
			"Modern headless CMS for content management and the blog for PutCut",
		url: "https://marblecms.com?utm_source=putcut",
		icon: OcMarbleIcon,
	},
	{
		name: "Databuddy",
		description: "GDPR compliant analytics and user insights for PutCut",
		url: "https://databuddy.cc?utm_source=putcut",
		icon: OcDataBuddyIcon,
	},
];

export const DEFAULT_LOGO_URL = "/logos/putcut/svg/logo.svg";

export const SOCIAL_LINKS = {
	x: "https://x.com/putcutapp",
	github: "https://github.com/PutCut-app/PutCut",
	discord: "https://discord.com/invite/Mu3acKZvCp",
};

export type Sponsor = {
	name: string;
	url: string;
	logo: string;
	description: string;
};

export const SPONSORS: Sponsor[] = [
	{
		name: "Fal.ai",
		url: "https://fal.ai?utm_source=putcut",
		logo: "/logos/others/fal.svg",
		description: "Generative image, video, and audio models all in one place.",
	},
	{
		name: "Vercel",
		url: "https://vercel.com?utm_source=putcut",
		logo: "/logos/others/vercel.svg",
		description: "Platform where we deploy and host PutCut.",
	},
];
