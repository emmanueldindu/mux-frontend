"use client";

import { ScrollReveal } from "./ScrollReveal";

export function CTASection() {
	return (
		<section className="py-20 px-6 bg-white">
			<div className="max-w-4xl mx-auto text-center">
				{/* Main CTA content */}
				<ScrollReveal>
					<h2 className="text-3xl md:text-4xl font-bold text-black mb-5">
						Ready to build the future?
					</h2>
				</ScrollReveal>
				<ScrollReveal delay={100}>
					<p className="text-base text-black/60 max-w-xl mx-auto mb-8">
						Join thousands of developers building frictionless Web3 experiences
						with Mux.
					</p>
				</ScrollReveal>

				{/* CTA buttons - Smaller */}
				<ScrollReveal delay={200}>
					<div className="flex flex-col sm:flex-row items-center justify-center gap-3">
						<button
							type="button"
							className="btn-shine w-full sm:w-auto px-6 py-3 bg-black text-white text-base font-semibold rounded-full hover:bg-black/90 transition-colors"
						>
							Get Started — It&apos;s Free
						</button>
						<button
							type="button"
							className="w-full sm:w-auto px-6 py-3 bg-transparent text-black text-base font-semibold rounded-full border-2 border-black/10 hover:border-black/30 transition-colors"
						>
							View Documentation
						</button>
					</div>
				</ScrollReveal>

				{/* Trust badges */}
				<ScrollReveal delay={400}>
					<div className="mt-14 pt-14 border-t border-black/10">
						<p className="text-sm text-black/40 mb-6">Trusted by teams at</p>
						<div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
							{["Company A", "Company B", "Company C", "Company D"].map(
								(company) => (
									<div
										key={company}
										className="text-lg font-bold text-black/20 hover:text-black/40 transition-colors cursor-pointer"
									>
										{company}
									</div>
								),
							)}
						</div>
					</div>
				</ScrollReveal>
			</div>

			{/* Footer */}
			<ScrollReveal delay={500}>
				<footer className="mt-20 pt-6 border-t border-black/10">
					<div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-black/40">
						<p>© 2026 Mux. All rights reserved.</p>
						<div className="flex items-center gap-6">
							<a href="#" className="hover:text-black transition-colors">
								Privacy
							</a>
							<a href="#" className="hover:text-black transition-colors">
								Terms
							</a>
							<a href="#" className="hover:text-black transition-colors">
								Documentation
							</a>
						</div>
					</div>
				</footer>
			</ScrollReveal>
		</section>
	);
}
