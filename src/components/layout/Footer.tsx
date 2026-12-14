import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
	Facebook,
	Instagram,
	Linkedin,
	Mail,
	Phone,
	MapPin,
	ArrowRight,
	type LucideIcon,
} from "lucide-react";
import {
	companyInfo,
	quickLinks,
	productLinks,
	contactInfo,
	socialLinks,
	type ContactItemType,
	type SocialPlatform,
} from "@/lib/footer-data/footer-data";

const contactIcons: Record<ContactItemType, LucideIcon> = {
	address: MapPin,
	phone: Phone,
	email: Mail,
};

const socialIcons: Record<SocialPlatform, LucideIcon> = {
	facebook: Facebook,
	instagram: Instagram,
	linkedin: Linkedin,
};

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className='bg-primary-blue text-white pt-16 pb-8 md:px-7'>
			<div className='mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12'>
				{/* Company Info */}
				<div className='space-y-6'>
					<div className='flex items-center gap-2'>
						<Image
							src={companyInfo.logo.src}
							alt={companyInfo.logo.alt}
							width={companyInfo.logo.width}
							height={companyInfo.logo.height}
							className='w-auto object-contain'
						/>
					</div>
					<p className='text-gray-300 text-sm leading-relaxed'>
						{companyInfo.text}
					</p>
				</div>

				{/* Quick Links */}
				<div>
					<h3 className='text-xl font-semibold mb-6 relative inline-block'>
						{quickLinks.title}{" "}
						<span className='absolute-bottom-2 left-0 w-1/2 h-1 bg-tertiary-ocean rounded-full'></span>
					</h3>
					<ul className='space-y-3'>
						{quickLinks.links.map((item) => (
							<li key={item.linkName}>
								<Link
									href={item.linkPath}
									className='text-gray-300 hover:text-tertiary-ocean transition-colors flex items-center gap-2 group'
								>
									<ArrowRight
										size={16}
										className='opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300'
									/>
									{item.linkName}
								</Link>
							</li>
						))}
					</ul>
				</div>

				{/* Products */}
				<div>
					<h3 className='text-xl font-semibold mb-6 relative inline-block'>
						{productLinks.title}{" "}
						<span className='absolute-bottom-2 left-0 w-1/2 h-1 bg-tertiary-ocean rounded-full'></span>
					</h3>
					<ul className='space-y-3'>
						{productLinks.links.map((item) => (
							<li key={item.linkName}>
								<Link
									href={item.linkPath}
									className='text-gray-300 hover:text-tertiary-ocean transition-colors'
								>
									{item.linkName}
								</Link>
							</li>
						))}
					</ul>
				</div>

				{/* Contact Info */}
				<div>
					<h3 className='text-xl font-semibold mb-6 relative inline-block'>
						{contactInfo.title}{" "}
						<span className='absolute -bottom-2 left-0 w-1/2 h-1 bg-tertiary-ocean rounded-full'></span>
					</h3>
					<ul className='space-y-4'>
						{contactInfo.items.map((item) => {
							const Icon = contactIcons[item.type];
							const isAddress = item.type === "address";
							return (
								<li
									key={item.type}
									className={`flex ${
										isAddress ? "items-start" : "items-center"
									} gap-3 text-gray-300`}
								>
									<Icon
										size={20}
										className={`text-tertiary-ocean shrink-0${
											isAddress ? " mt-1" : ""
										}`}
									/>
									<span
										className={`text-sm${
											item.type === "email" ? " break-all" : ""
										}`}
									>
										{item.value}
									</span>
								</li>
							);
						})}
					</ul>
				</div>
			</div>

			{/* Bottom Bar */}
			<div className='border-t border-white/10 pt-8'>
				<div className='max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4'>
					<p className='text-sm text-gray-400 text-center md:text-left'>
						Copyright © {currentYear}{" "}
						{companyInfo.copyright.companyName}.{" "}
						{companyInfo.copyright.rightsText}
					</p>
					<div className='flex gap-4'>
						{socialLinks.map((social) => {
							const Icon = socialIcons[social.platform];
							return (
								<Link
									key={social.platform}
									href={social.href}
									aria-label={social.label}
									target={social.target}
									rel={
										social.target === "_blank"
											? "noopener noreferrer"
											: undefined
									}
									className='bg-white/10 p-2 rounded-full hover:bg-tertiary-ocean hover:text-primary-blue transition-all duration-300'
								>
									<Icon size={20} />
								</Link>
							);
						})}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
