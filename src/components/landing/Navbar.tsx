"use client";

export function Navbar() {
	return (
		<nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 opacity-0 animate-fade-in">
			<div className="flex items-center gap-1 px-2 py-2 bg-white/80 backdrop-blur-xl border border-black/10 rounded-full shadow-lg">
				{/* Logo */}
				<div className="flex items-center gap-2 px-4">
					<div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
						<span className="text-white font-bold text-sm">M</span>
					</div>
					<span className="font-semibold text-black">Mux</span>
				</div>

				{/* Divider */}
				<div className="h-6 w-px bg-black/10" />

				{/* Nav links */}
				<div className="flex items-center gap-1 px-2">
					<a
						href="#"
						className="px-4 py-2 text-sm font-medium text-black/70 hover:text-black hover:bg-black/5 rounded-full transition-colors"
					>
						Features
					</a>
					<a
						href="#"
						className="px-4 py-2 text-sm font-medium text-black/70 hover:text-black hover:bg-black/5 rounded-full transition-colors"
					>
						Docs
					</a>
					<a
						href="#"
						className="px-4 py-2 text-sm font-medium text-black/70 hover:text-black hover:bg-black/5 rounded-full transition-colors"
					>
						Pricing
					</a>
				</div>

				{/* Divider */}
				<div className="h-6 w-px bg-black/10" />

				{/* CTA */}
				<button
					type="button"
					className="ml-2 px-5 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-black/90 transition-colors"
				>
					Get Started
				</button>
			</div>
		</nav>
	);
}
