export interface FooterLink {
	linkName: string;
	linkPath: string;
}

export interface FooterLinkSection {
	title: string;
	links: FooterLink[];
}

export type ContactItemType = "address" | "phone" | "email";

export interface ContactItem {
	type: ContactItemType;
	value: string;
}

export type SocialPlatform = "facebook" | "instagram" | "linkedin";

export interface SocialLink {
	platform: SocialPlatform;
	label: string;
	href: string;
	target?: "_blank";
}

export const companyInfo = {
	logo: {
		src: "/images/logos/evolving-trade-footer-logo.webp",
		alt: "Evolving Trade Solutions Logo",
		width: 180,
		height: 60,
	},
	text: "Evolving Trade Solutions is a trusted name in the global import-export industry, delivering premium quality products with a commitment to integrity and sustainability.",
	copyright: {
		companyName: "Evolving Trade Solutions",
		rightsText: "All rights reserved.",
	},
};

export const quickLinks: FooterLinkSection = {
	title: "Quick Links",
	links: [
		{ linkName: "Home", linkPath: "/" },
		{ linkName: "About Us", linkPath: "/about-us" },
		{ linkName: "Products", linkPath: "/product" },
		{ linkName: "Contact Us", linkPath: "/contact" },
	],
};

export const productLinks: FooterLinkSection = {
	title: "Our Products",
	links: [
		{ linkName: "Vegetables", linkPath: "/product/vegetables" },
		{ linkName: "Fruits", linkPath: "/product/fruits" },
		{ linkName: "Rice", linkPath: "/product/rice" },
		{ linkName: "Spices", linkPath: "/product/spices" },
		{ linkName: "Aayush Products", linkPath: "/product/aayush-products" },
	],
};

export const contactInfo: { title: string; items: ContactItem[] } = {
	title: "Contact Us",
	items: [
		{
			type: "address",
			value: "Anupama Society, Body Gate, A-6, Phase 1, Siddarth Nagar Society, Aundh, Pune, Maharashtra 411007",
		},
		{
			type: "phone",
			value: "+91 7887322121",
		},
		{
			type: "email",
			value: "evolvingtradesolutions@gmail.com",
		},
	],
};

export const socialLinks: SocialLink[] = [
	{
		platform: "facebook",
		label: "Facebook",
		href: "https://www.facebook.com/profile.php?id=61585266255129",
		target: "_blank",
	},
	{
		platform: "instagram",
		label: "Instagram",
		href: "https://www.instagram.com/evolvingtradesolutions",
		target: "_blank",
	},
	{
		platform: "linkedin",
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/evolvingtradesolutions-llp/",
		target: "_blank",
	},
];
