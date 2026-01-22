import { CTASection } from "@/components/landing/CTASection";
import { DevToolsSection } from "@/components/landing/DevToolsSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { Navbar } from "@/components/landing/Navbar";

export default function Home() {
	return (
		<div className="min-h-screen bg-white font-sans">
			<Navbar />
			<HeroSection />
			<FeaturesSection />
			<DevToolsSection />
			<CTASection />
		</div>
	);
}
