"use client";

import { useEffect, useState } from "react";
import { ScrollReveal } from "./ScrollReveal";

// Animated typing effect for code
function TypewriterCode({ code, delay = 0 }: { code: string; delay?: number }) {
	const [displayedCode, setDisplayedCode] = useState("");
	const [started, setStarted] = useState(false);

	useEffect(() => {
		const startTimer = setTimeout(() => setStarted(true), delay);
		return () => clearTimeout(startTimer);
	}, [delay]);

	useEffect(() => {
		if (!started) return;

		let index = 0;
		const timer = setInterval(() => {
			if (index < code.length) {
				setDisplayedCode(code.slice(0, index + 1));
				index++;
			} else {
				clearInterval(timer);
			}
		}, 30);

		return () => clearInterval(timer);
	}, [code, started]);

	return (
		<span>
			{displayedCode}
			<span className="animate-pulse">|</span>
		</span>
	);
}

// Mock terminal window
function TerminalWindow() {
	return (
		<div className="bg-[#0d0d0d] rounded-2xl overflow-hidden shadow-xl border border-black/5 h-full min-h-[200px] flex flex-col">
			{/* Terminal header */}
			<div className="flex items-center gap-2 px-4 py-3 bg-[#161616] border-b border-white/5 shrink-0">
				<div className="flex gap-2">
					<div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
					<div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
					<div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
				</div>
				<span className="ml-4 text-[10px] text-white/40 font-mono tracking-wide uppercase">
					zsh
				</span>
			</div>
			{/* Terminal content */}
			<div className="p-5 font-mono text-xs flex-1">
				<div className="text-emerald-400">$ npm install @mux/sdk</div>
				<div className="text-white/50 mt-3 leading-relaxed">
					<TypewriterCode
						code={`added 1 package in 2s

✓ @mux/sdk@2.0.0 installed
✓ Ready to use`}
						delay={500}
					/>
				</div>
			</div>
		</div>
	);
}

// Mock Request Monitor Window
function RequestMonitorWindow() {
	return (
		<div className="bg-[#0d0d0d] rounded-2xl overflow-hidden shadow-xl border border-black/5 h-full min-h-[200px] flex flex-col">
			{/* Header */}
			<div className="flex items-center justify-between px-4 py-3 bg-[#161616] border-b border-white/5 shrink-0">
				<div className="flex gap-2 items-center">
					<div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
					<span className="text-[10px] text-white/40 font-mono tracking-wide uppercase">
						Live Requests
					</span>
				</div>
				<span className="text-[10px] text-white/20 font-mono">24ms avg</span>
			</div>
			{/* Request Log */}
			<div className="p-2 font-mono text-[10px] space-y-1 flex-1 overflow-hidden">
				{[
					{
						method: "POST",
						path: "/v1/wallets/create",
						status: 200,
						time: "12ms",
					},
					{
						method: "GET",
						path: "/v1/wallets/list",
						status: 200,
						time: "45ms",
					},
					{ method: "POST", path: "/v1/tx/send", status: 202, time: "89ms" },
					{ method: "GET", path: "/v1/events", status: 200, time: "250ms" },
				].map((req, i) => (
					<div
						key={i}
						className="flex items-center gap-3 p-2 rounded bg-white/5 hover:bg-white/10 transition-colors"
					>
						<span
							className={`w-8 font-bold ${req.method === "POST" ? "text-blue-400" : "text-green-400"}`}
						>
							{req.method}
						</span>
						<span className="text-white/60 flex-1">{req.path}</span>
						<span className="text-emerald-400">{req.status}</span>
						<span className="text-white/30">{req.time}</span>
					</div>
				))}
			</div>
		</div>
	);
}

// Mock code editor window
function CodeEditorWindow() {
	return (
		<div className="bg-[#0d0d0d] rounded-2xl overflow-hidden shadow-2xl border border-black/5 h-full flex flex-col">
			{/* Editor header */}
			<div className="flex items-center gap-2 px-4 py-3 bg-[#161616] border-b border-white/5 shrink-0">
				<div className="flex gap-2">
					<div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
					<div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
					<div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
				</div>
				<div className="ml-4 flex items-center gap-2">
					<svg
						className="w-4 h-4 text-blue-400"
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<path d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.113-.484.687-.629 1.137-.495.293.086.567.312.733.645.775-.507.775-.507 1.316-.852-.195-.318-.295-.466-.425-.596-.391-.386-.912-.598-1.757-.598l-.438.063c-.42.108-.82.313-1.102.587-.873.795-.62 2.185.464 2.763.696.312 1.697.481 1.833.965.109.44-.044.905-.556.949-.523.043-.866-.21-1.098-.49l-1.293.797c.164.322.358.528.709.792.899.643 3.044.614 3.429-.865.014-.055.139-.399.133-.859zM9.024 13.918l1.321-.811c-.38-.579-.729-1.053-.988-1.66l-1.336.865c-.254.163-.422.32-.531.496-.337.547-.231 1.357.317 1.69.494.301 1.148.175 1.485-.127.073-.066.142-.135.182-.175l-.45-.278zm9.048-8.918h-12.072v16h12.072v-16z" />
					</svg>
					<span className="text-xs text-white/50">wallet.ts</span>
				</div>
			</div>
			{/* Editor content */}
			<div className="flex text-xs font-mono flex-1 overflow-auto">
				<div className="py-5 px-4 text-white/20 text-right select-none border-r border-white/5 bg-[#161616]/50">
					{Array.from({ length: 24 }, (_, i) => (
						<div key={i + 1} className="leading-6">
							{i + 1}
						</div>
					))}
				</div>
				<pre className="p-5 overflow-x-auto flex-1">
					<code className="text-white/80 leading-6">
						<span className="text-purple-400">import</span>{" "}
						<span className="text-orange-300">{"{ Mux }"}</span>{" "}
						<span className="text-purple-400">from</span>{" "}
						<span className="text-emerald-400">&apos;@mux/sdk&apos;</span>;
						{"\n\n"}
						<span className="text-white/30">{"// Initialize client"}</span>
						{"\n"}
						<span className="text-purple-400">const</span>{" "}
						<span className="text-blue-300">mux</span> ={" "}
						<span className="text-purple-400">new</span>{" "}
						<span className="text-orange-300">Mux</span>({"{"} apiKey:{" "}
						<span className="text-emerald-400">&apos;sk_...&apos;</span> {"}"});
						{"\n\n"}
						<span className="text-white/30">
							{"// Create invisible wallet"}
						</span>
						{"\n"}
						<span className="text-purple-400">const</span>{" "}
						<span className="text-blue-300">wallet</span> ={" "}
						<span className="text-purple-400">await</span> mux.wallets.
						<span className="text-orange-300">create</span>({"{"}
						{"\n  "}userId:{" "}
						<span className="text-emerald-400">&apos;user_123&apos;</span>,
						{"\n  "}chain:{" "}
						<span className="text-emerald-400">&apos;ethereum&apos;</span>
						{"\n"}
						{"}"});{"\n\n"}
						<span className="text-white/30">{"// Send transaction"}</span>
						{"\n"}
						<span className="text-purple-400">await</span> wallet.
						<span className="text-orange-300">send</span>({"{"}
						{"\n  "}to:{" "}
						<span className="text-emerald-400">&apos;0x71C...39C&apos;</span>,
						{"\n  "}value:{" "}
						<span className="text-emerald-400">&apos;0.1&apos;</span>
						{"\n"}
						{"}"});{"\n\n"}
						<span className="text-white/30">{"// Listen for updates"}</span>
						{"\n"}
						wallet.<span className="text-orange-300">on</span>(
						<span className="text-emerald-400">&apos;tx&apos;</span>, (tx) =
						{">"} console.<span className="text-blue-300">log</span>(tx));
					</code>
				</pre>
			</div>
		</div>
	);
}

export function DevToolsSection() {
	return (
		<section className="py-32 px-6 bg-white overflow-hidden">
			<div className="max-w-7xl mx-auto">
				{/* Section header - Centered */}
				<div className="text-center mb-20">
					<ScrollReveal>
						<p className="text-sm uppercase tracking-wider text-black/40 mb-4 font-semibold">
							Developer Suite
						</p>
					</ScrollReveal>
					<ScrollReveal delay={100}>
						<h2 className="text-4xl md:text-5xl font-bold text-black tracking-tight mb-6">
							Power tools for power users.
						</h2>
					</ScrollReveal>
					<ScrollReveal delay={200}>
						<p className="text-lg text-black/50 max-w-xl mx-auto leading-relaxed">
							Everything you need to build, test, and ship at scale. No
							compromises.
						</p>
					</ScrollReveal>
				</div>

				{/* Dev tools grid layout */}
				<div className="grid lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
					{/* Left column - Code editor (Takes 7 columns) */}
					<div className="lg:col-span-7 h-full">
						<ScrollReveal delay={300} className="h-full">
							<CodeEditorWindow />
						</ScrollReveal>
					</div>

					{/* Right column - Stacked tools (Takes 5 columns) */}
					<div className="lg:col-span-5 flex flex-col gap-6 h-full">
						<div className="flex-1 min-h-[250px]">
							<ScrollReveal delay={400} className="h-full">
								<TerminalWindow />
							</ScrollReveal>
						</div>
						<div className="flex-1 min-h-[250px]">
							<ScrollReveal delay={500} className="h-full">
								<RequestMonitorWindow />
							</ScrollReveal>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
