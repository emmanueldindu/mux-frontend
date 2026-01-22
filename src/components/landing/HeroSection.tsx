"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "./ScrollReveal";

const cyclingWords = ["Invisible Wallets", "Zero Friction", "Pure Magic"];

export function HeroSection() {
	const [currentWordIndex, setCurrentWordIndex] = useState(0);
	const [isAnimating, setIsAnimating] = useState(false);

	useEffect(() => {
		const interval = setInterval(() => {
			setIsAnimating(true);
			setTimeout(() => {
				setCurrentWordIndex((prev) => (prev + 1) % cyclingWords.length);
				setIsAnimating(false);
			}, 300);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-24 overflow-hidden">
			{/* Animated background elements */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute top-40 left-10 w-72 h-72 bg-black/5 rounded-full blur-3xl animate-float" />
				<div className="absolute bottom-20 right-10 w-96 h-96 bg-black/5 rounded-full blur-3xl animate-float delay-500" />
			</div>

			{/* Main content */}
			<div className="relative z-10 max-w-4xl mx-auto text-center">
				{/* Badge */}
				<ScrollReveal>
					<span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 text-sm font-medium text-black/70 mb-8">
						<span className="w-2 h-2 bg-black rounded-full animate-pulse" />
						For Developers
					</span>
				</ScrollReveal>

				{/* Main headline with cycling text */}
				<ScrollReveal delay={100}>
					<h1 className="text-4xl md:text-6xl font-bold tracking-tight text-black mb-6">
						<span className="block">Build with</span>
						<span className="block h-[1.2em] overflow-hidden">
							<span
								className={`inline-block transition-all duration-300 ${
									isAnimating
										? "opacity-0 translate-y-4"
										: "opacity-100 translate-y-0"
								}`}
								style={{
									background: "linear-gradient(90deg, #000, #555, #000)",
									backgroundSize: "200% auto",
									WebkitBackgroundClip: "text",
									backgroundClip: "text",
									WebkitTextFillColor: "transparent",
									animation: "text-shimmer 3s linear infinite",
								}}
							>
								{cyclingWords[currentWordIndex]}
							</span>
						</span>
					</h1>
				</ScrollReveal>

				{/* Subheadline */}
				<ScrollReveal delay={200}>
					<p className="text-base md:text-lg text-black/60 max-w-2xl mx-auto mb-8 leading-relaxed">
						Mux enables seamless Web3 experiences by abstracting wallet
						complexity. Your users interact naturally — we handle the blockchain
						magic behind the scenes.
					</p>
				</ScrollReveal>

				{/* Hero CTA Buttons - Smaller */}
				<ScrollReveal delay={300}>
					<div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
						<button
							type="button"
							className="group relative w-full sm:w-auto px-6 py-3 bg-black text-white text-base font-semibold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-xl"
						>
							<span className="relative z-10 flex items-center justify-center gap-2">
								Start Building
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
										d="M13 7l5 5m0 0l-5 5m5-5H6"
									/>
								</svg>
							</span>
							{/* Animated gradient background */}
							<div className="absolute inset-0 bg-gradient-to-r from-black via-gray-700 to-black bg-[length:200%_100%] animate-gradient-x" />
						</button>
						<button
							type="button"
							className="w-full sm:w-auto px-6 py-3 text-black text-base font-semibold rounded-full border-2 border-black/10 hover:border-black/30 transition-all hover:bg-black/5"
						>
							View Demo
						</button>
					</div>
				</ScrollReveal>

				{/* Key value prop */}
				<ScrollReveal delay={400}>
					<div className="bg-black text-white rounded-2xl p-5 md:p-6 max-w-lg mx-auto mb-10 animate-pulse-glow">
						<p className="text-xs uppercase tracking-wider text-white/60 mb-2">
							What are Invisible Wallets?
						</p>
						<p className="text-base md:text-lg font-medium">
							Wallets that exist without your users ever knowing. No seed
							phrases. No popups. Just frictionless transactions.
						</p>
					</div>
				</ScrollReveal>

				{/* Stats or trust indicators */}
				<ScrollReveal delay={500}>
					<div className="flex flex-wrap items-center justify-center gap-6 text-sm text-black/50">
						<div className="flex items-center gap-2">
							<span className="text-xl font-bold text-black">100K+</span>
							<span>Wallets Created</span>
						</div>
						<div className="h-6 w-px bg-black/10" />
						<div className="flex items-center gap-2">
							<span className="text-xl font-bold text-black">50ms</span>
							<span>Avg Response</span>
						</div>
						<div className="h-6 w-px bg-black/10" />
						<div className="flex items-center gap-2">
							<span className="text-xl font-bold text-black">99.9%</span>
							<span>Uptime</span>
						</div>
					</div>
				</ScrollReveal>
			</div>

			{/* Scroll indicator */}
			<div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in delay-600">
				<div className="flex flex-col items-center gap-2 text-black/40">
					<span className="text-xs uppercase tracking-wider">
						Scroll to explore
					</span>
					<div className="w-5 h-8 border-2 border-black/20 rounded-full flex justify-center pt-2">
						<div className="w-1 h-2 bg-black/40 rounded-full animate-bounce" />
					</div>
				</div>
			</div>
		</section>
	);
}
