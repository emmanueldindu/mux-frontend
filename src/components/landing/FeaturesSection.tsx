"use client";

import { FeatureCard } from "./FeatureCard";
import { ScrollReveal } from "./ScrollReveal";

// SVG Icons as components
const WalletIcon = () => (
	<svg
		className="w-6 h-6"
		fill="none"
		viewBox="0 0 24 24"
		stroke="currentColor"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="M21 12a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
		/>
	</svg>
);

const CodeIcon = () => (
	<svg
		className="w-6 h-6"
		fill="none"
		viewBox="0 0 24 24"
		stroke="currentColor"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
		/>
	</svg>
);

const BoltIcon = () => (
	<svg
		className="w-6 h-6"
		fill="none"
		viewBox="0 0 24 24"
		stroke="currentColor"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
		/>
	</svg>
);

const features = [
	{
		icon: <WalletIcon />,
		title: "Invisible Wallets",
		description:
			"Create wallets for your users automatically. They never see seed phrases or complex addresses — just a seamless experience.",
	},
	{
		icon: <CodeIcon />,
		title: "Developer-First API",
		description:
			"Clean, intuitive APIs designed for developers. Get started in minutes with our SDKs for React, Node.js, and more.",
	},
	{
		icon: <BoltIcon />,
		title: "Seamless Integration",
		description:
			"Drop-in components that work with your existing stack. No blockchain expertise required to go live.",
	},
];

export function FeaturesSection() {
	return (
		<section className="py-20 px-6 bg-zinc-50">
			<div className="max-w-6xl mx-auto">
				{/* Section header */}
				<div className="text-center mb-14">
					<ScrollReveal>
						<p className="text-sm uppercase tracking-wider text-black/50 mb-4">
							Why Mux?
						</p>
					</ScrollReveal>
					<ScrollReveal delay={100}>
						<h2 className="text-3xl md:text-4xl font-bold text-black mb-5">
							Everything you need to build
						</h2>
					</ScrollReveal>
					<ScrollReveal delay={200}>
						<p className="text-base text-black/60 max-w-2xl mx-auto">
							Mux provides the infrastructure to create Web3 experiences that
							feel like Web2. Focus on your product, not wallet management.
						</p>
					</ScrollReveal>
				</div>

				{/* Features grid */}
				<div className="grid md:grid-cols-3 gap-5">
					{features.map((feature, index) => (
						<ScrollReveal key={feature.title} delay={300 + index * 100}>
							<FeatureCard
								icon={feature.icon}
								title={feature.title}
								description={feature.description}
							/>
						</ScrollReveal>
					))}
				</div>
			</div>
		</section>
	);
}
