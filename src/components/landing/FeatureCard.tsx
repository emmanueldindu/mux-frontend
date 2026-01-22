"use client";

interface FeatureCardProps {
	icon: React.ReactNode;
	title: string;
	description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
	return (
		<div className="feature-card group bg-white border border-black/10 rounded-2xl p-6 cursor-pointer h-full">
			{/* Icon container */}
			<div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
				<div className="text-white">{icon}</div>
			</div>

			{/* Title */}
			<h3 className="text-lg font-semibold text-black mb-2">{title}</h3>

			{/* Description */}
			<p className="text-sm text-black/60 leading-relaxed">{description}</p>

			{/* Learn more link */}
			<div className="mt-5 flex items-center gap-2 text-sm font-medium text-black/80 group-hover:text-black transition-colors">
				<span>Learn more</span>
				<svg
					className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M9 5l7 7-7 7"
					/>
				</svg>
			</div>
		</div>
	);
}
