"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
    MessageSquare, Server, Code, Zap,
    ArrowRight, ShieldCheck, Terminal, Webhook, Activity,
    CheckCircle2, ChevronRight, Infinity, Globe, Lock,
    Cpu, BarChart3, KeyRound, Layers, Sparkles
} from "lucide-react";

export default function YoussefLandingPage() {
    const [scrolled, setScrolled] = useState(false);
    const [mx, setMx] = useState(50);
    const [my, setMy] = useState(50);
    const [cursorX, setCursorX] = useState(-100);
    const [cursorY, setCursorY] = useState(-100);
    const [cursorDotX, setCursorDotX] = useState(-100);
    const [cursorDotY, setCursorDotY] = useState(-100);
    const [isHovering, setIsHovering] = useState(false);
    const cursorRef = useRef({ x: -100, y: -100 });
    const rafRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);

        const handleMouseMove = (e) => {
            setCursorDotX(e.clientX);
            setCursorDotY(e.clientY);
            cursorRef.current = { x: e.clientX, y: e.clientY };
            setMx((e.clientX / window.innerWidth) * 100);
            setMy((e.clientY / window.innerHeight) * 100);
        };

        // Smooth lagging cursor ring
        let lx = -100, ly = -100;
        const animateCursor = () => {
            lx += (cursorRef.current.x - lx) * 0.12;
            ly += (cursorRef.current.y - ly) * 0.12;
            setCursorX(lx);
            setCursorY(ly);
            rafRef.current = requestAnimationFrame(animateCursor);
        };
        rafRef.current = requestAnimationFrame(animateCursor);

        const handleMouseOver = (e) => {
            const el = e.target.closest("a, button, [data-hover]");
            setIsHovering(!!el);
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseover", handleMouseOver);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseover", handleMouseOver);
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    const bgGlow = `radial-gradient(circle at ${mx}% ${my}%, rgba(116, 136, 115, 0.08) 0%, transparent 55%)`;
    const navClass = scrolled
        ? "bg-white/90 backdrop-blur-2xl border-b border-[#748873]/20 py-3 shadow-sm"
        : "bg-transparent py-6";

    const stats = [
        { label: "Messages Processed", value: "500M+", icon: MessageSquare },
        { label: "Uptime SLA", value: "99.99%", icon: Activity },
        { label: "Global Carriers", value: "240+", icon: Globe },
        { label: "API Response", value: "<50ms", icon: Zap },
    ];

    const features = [
        { icon: MessageSquare, title: "Unified Dashboard", desc: "A powerful command center to read, search, and manage every incoming message across all lines in real time." },
        { icon: Server, title: "Multi-SIM Management", desc: "Provision, monitor, and control dozens of MDN lines under one account — instantly switch between numbers." },
        { icon: Webhook, title: "Discord Integration", desc: "Route any message or OTP extract directly into a Discord channel via webhook with zero configuration." },
        { icon: Zap, title: "Advanced OTP Parsing", desc: "Proprietary algorithms extract OTP and presale codes from noisy messages with 98%+ confidence scoring." },
        { icon: Code, title: "Robust REST API", desc: "Fully documented v1 API lets you send, receive, and parse messages programmatically from any language." },
        { icon: ShieldCheck, title: "Enterprise Security", desc: "SHA-256 hashing, per-user API keys, TLS encryption, and Supabase-backed auth for every account." },
        { icon: Cpu, title: "Real-Time Polling", desc: "Our backend polls carriers continuously, so you see messages the moment they arrive — zero delays." },
        { icon: KeyRound, title: "API Key Control", desc: "Generate, rotate, or revoke keys per user. Fine-grained access control for every team member." },
        { icon: BarChart3, title: "Usage Analytics", desc: "Monitor request volumes, message flow, parsing success rates, and carrier health from one view." },
    ];

    const howItWorks = [
        { step: "01", title: "Connect Your SIMs", desc: "Add your MDN numbers to your account. We poll carriers automatically the moment they are registered.", icon: Server },
        { step: "02", title: "Configure Webhooks", desc: "Point a Discord channel or any URL at our webhook endpoint. Setup takes under 60 seconds.", icon: Webhook },
        { step: "03", title: "Extract & Automate", desc: "Pull precise OTPs in real time via our REST API, filtered by sender, time window, and code type.", icon: Zap },
    ];

    const messages = [
        { from: "Ticketmaster", code: "PRESALE: TSwift4", type: "Promo", time: "Just now", highlight: true },
        { from: "Apple", code: "G-49210", type: "OTP", time: "12s ago", highlight: false },
        { from: "Stripe", code: "294-119", type: "OTP", time: "1m ago", highlight: false },
    ];

    return (
        <>
            {/* Custom Cursor */}
            <div
                className="custom-cursor-ring"
                style={{
                    left: cursorX,
                    top: cursorY,
                    transform: `translate(-50%, -50%) scale(${isHovering ? 1.8 : 1})`,
                    borderColor: isHovering ? "#748873" : "rgba(116,136,115,0.5)",
                }}
            />
            <div
                className="custom-cursor-dot"
                style={{
                    left: cursorDotX,
                    top: cursorDotY,
                    transform: `translate(-50%, -50%) scale(${isHovering ? 0.4 : 1})`,
                    background: isHovering ? "#748873" : "#aabda8",
                }}
            />

            <div className="youssef-page min-h-screen bg-white text-slate-800 selection:bg-[#748873] selection:text-white font-sans relative">

                <style>{`
                    /* ---- Layout & Overflow ---- */
                    html, body {
                        margin: 0 !important;
                        padding: 0 !important;
                        background: #ffffff !important;
                        border: none !important;
                        cursor: none !important;
                        overflow-x: hidden !important;
                    }
                    .youssef-page { overflow: hidden; width: 100%; }
                    .youssef-page a, .youssef-page button { cursor: none !important; }

                    /* ---- Custom Cursor ---- */
                    .custom-cursor-ring {
                        position: fixed;
                        width: 36px;
                        height: 36px;
                        border-radius: 50%;
                        border: 1.5px solid rgba(116,136,115,0.5);
                        pointer-events: none;
                        z-index: 99999;
                        transition: transform 0.25s cubic-bezier(0.22,1,0.36,1),
                                    border-color 0.2s ease;
                    }
                    .custom-cursor-dot {
                        position: fixed;
                        width: 6px;
                        height: 6px;
                        border-radius: 50%;
                        background: #aabda8;
                        pointer-events: none;
                        z-index: 99999;
                        transition: transform 0.15s ease, background 0.2s ease;
                        box-shadow: 0 0 8px rgba(116,136,115,0.5);
                    }

                    /* ---- Typography Gradients ---- */
                    .text-gradient {
                        background: linear-gradient(135deg, #748873 0%, #5f7261 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text;
                    }
                    .text-gradient-green {
                        background: linear-gradient(135deg, #5f7261 0%, #748873 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text;
                    }

                    /* ---- Glass Card ---- */
                    .glass-card {
                        background: rgba(255, 255, 255, 0.8);
                        backdrop-filter: blur(24px);
                        -webkit-backdrop-filter: blur(24px);
                        border: 1px solid rgba(116, 136, 115, 0.15);
                        transition: all 0.4s cubic-bezier(0.22,1,0.36,1);
                    }
                    .glass-card:hover {
                        background: rgba(255, 255, 255, 0.95);
                        border-color: rgba(116, 136, 115, 0.35);
                        box-shadow: 0 20px 60px rgba(116, 136, 115, 0.12);
                    }

                    /* ---- Glowing Blobs ---- */
                    .glow-blob {
                        position: absolute;
                        border-radius: 50%;
                        filter: blur(130px);
                        z-index: 0;
                        pointer-events: none;
                        animation: blobFloat 10s infinite ease-in-out;
                    }
                    @keyframes blobFloat {
                        0%, 100% { transform: translate(0,0) scale(1); }
                        33%  { transform: translate(40px,-60px) scale(1.08); }
                        66%  { transform: translate(-30px,30px) scale(0.95); }
                    }

                    /* ---- Slide Up Animation ---- */
                    @keyframes slideUp {
                        from { opacity: 0; transform: translateY(40px); }
                        to   { opacity: 1; transform: translateY(0); }
                    }
                    .slide-up { animation: slideUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards; opacity: 0; }
                    .d1 { animation-delay: 0.05s; }
                    .d2 { animation-delay: 0.18s; }
                    .d3 { animation-delay: 0.32s; }
                    .d4 { animation-delay: 0.5s; }

                    /* ---- Feature Cards ---- */
                    .feature-card {
                        transition: transform 0.45s cubic-bezier(0.22,1,0.36,1), box-shadow 0.45s ease;
                    }
                    .feature-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(116,136,115,0.14); }

                    /* ---- Glow Button Shimmer ---- */
                    .glow-btn { position: relative; overflow: hidden; }
                    .glow-btn::after {
                        content: '';
                        position: absolute; inset: 0;
                        background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
                        transform: translateX(-100%);
                        transition: transform 0.6s ease;
                    }
                    .glow-btn:hover::after { transform: translateX(100%); }

                    /* ---- Marquee ---- */
                    .marquee-wrapper {
                        overflow: hidden;
                        mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
                        -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
                    }
                    .marquee-track { display: flex; gap: 4rem; animation: marquee 28s linear infinite; white-space: nowrap; }
                    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

                    /* ---- Floating ---- */
                    .floating { animation: floatY 5s ease-in-out infinite; }
                    @keyframes floatY { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

                    /* ---- Gradient Border ---- */
                    .stripe-border {
                        background: linear-gradient(white, white) padding-box,
                                    linear-gradient(135deg, #748873, #aabda8, #5f7261) border-box;
                        border: 1px solid transparent;
                    }

                    /* ---- Prevent blob overflow ---- */
                    .blobs-container {
                        position: fixed;
                        inset: 0;
                        overflow: hidden;
                        pointer-events: none;
                        z-index: 0;
                    }

                    /* ---- Section label ---- */
                    .section-label {
                        display: inline-flex;
                        align-items: center;
                        gap: 0.5rem;
                        font-size: 0.7rem;
                        font-weight: 700;
                        letter-spacing: 0.15em;
                        text-transform: uppercase;
                        color: #748873;
                        padding: 0.35rem 1rem;
                        border: 1px solid rgba(116,136,115,0.3);
                        border-radius: 999px;
                        background: rgba(116,136,115,0.08);
                        margin-bottom: 1.5rem;
                    }

                    /* ---- How it works number ---- */
                    .step-num {
                        font-size: 5rem;
                        font-weight: 900;
                        line-height: 1;
                        background: linear-gradient(135deg, rgba(116,136,115,0.2), rgba(95,114,97,0.1));
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text;
                        user-select: none;
                    }

                    /* ---- Override globals border-color ---- */
                    .youssef-page, .youssef-page * { border-color: transparent; }
                    .youssef-page .glass-card { border-color: rgba(116,136,115,0.15); }
                    .youssef-page .glass-card:hover { border-color: rgba(116,136,115,0.35); }
                    .youssef-page .stripe-border { border-color: transparent; }
                `}</style>

                {/* Mouse glow + Ambient blobs — all inside fixed clipped container */}
                <div className="blobs-container">
                    <div className="fixed inset-0 pointer-events-none" style={{ background: bgGlow, opacity: 0.6 }} />
                    <div className="glow-blob bg-[#748873]/10 w-[700px] h-[700px]" style={{ top: "-150px", right: "-200px" }} />
                    <div className="glow-blob bg-[#aabda8]/15 w-[550px] h-[550px]" style={{ top: "45%", left: "-250px", animationDelay: "3s" }} />
                    <div className="glow-blob bg-[#5f7261]/10 w-[900px] h-[900px]" style={{ bottom: "-300px", right: "-300px", animationDelay: "6s" }} />
                </div>

                {/* ===== NAV ===== */}
                <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navClass}`}>
                    <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#748873] to-[#5f7261] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(116,136,115,0.3)] group">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 group-hover:scale-110">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </div>
                            <span className="font-bold text-xl tracking-tight text-slate-800">SMSFNF</span>
                        </div>
                        <div className="flex items-center gap-7">
                            <Link href="#features" className="text-sm font-medium text-slate-500 hover:text-[#748873] transition-colors hidden md:block">Features</Link>
                            <Link href="#how-it-works" className="text-sm font-medium text-slate-500 hover:text-[#748873] transition-colors hidden md:block">How It Works</Link>
                            <Link href="#developers" className="text-sm font-medium text-slate-500 hover:text-[#748873] transition-colors hidden md:block">API</Link>
                            <div className="h-4 w-px bg-slate-200 hidden md:block" />
                            <Link href="/login" className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors hidden sm:block">Log In</Link>
                            <Link href="/signup" className="glow-btn text-sm font-bold bg-[#748873] text-white px-5 py-2.5 rounded-full hover:bg-[#5f7261] hover:shadow-[0_0_28px_rgba(116,136,115,0.4)] transition-all transform hover:-translate-y-0.5">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </nav>

                <main className="relative z-10 pt-32 pb-20">

                    {/* ===== HERO ===== */}
                    <section className="flex flex-col items-center justify-center min-h-[90vh] px-6 max-w-7xl mx-auto text-center">

                        <div className="slide-up d1 inline-flex items-center gap-2.5 px-5 py-2 rounded-full glass-card mb-10 hover:scale-105 transition-transform">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#748873] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#748873]" />
                            </span>
                            <span className="text-[11px] font-bold text-[#748873] uppercase tracking-widest">Enterprise API v2.0 Released</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#748873]" />
                        </div>

                        <h1 className="slide-up d2 font-black text-slate-800 tracking-tighter leading-[1.05] max-w-5xl mb-6" style={{ fontSize: "clamp(3rem, 11vw, 7.5rem)" }}>
                            The <span className="text-gradient">Ultimate</span><br />
                            SMS Ecosystem.
                        </h1>

                        <p className="slide-up d3 text-lg md:text-xl text-slate-500 max-w-2xl mb-12 font-light leading-relaxed">
                            A unified dashboard, real-time Discord webhooks, and advanced parsing algorithms — engineered for scale, built for speed.
                        </p>

                        <div className="slide-up d4 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                            <Link href="/signup" className="glow-btn w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#748873] to-[#5f7261] text-white rounded-full font-bold text-base hover:shadow-[0_0_50px_rgba(116,136,115,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                                Start Free Trial
                                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/api-docs" className="w-full sm:w-auto px-8 py-4 glass-card text-slate-700 rounded-full font-bold text-base hover:bg-slate-50 transition-all flex items-center justify-center gap-2 group">
                                <Terminal className="w-4 h-4 text-[#748873]" />
                                Read the Docs
                            </Link>
                        </div>

                        {/* ---- DASHBOARD MOCKUP ---- */}
                        <div className="mt-24 w-full max-w-6xl mx-auto relative group" style={{ perspective: "1400px" }}>
                            <div className="absolute -inset-2 bg-gradient-to-r from-[#748873]/20 via-[#aabda8]/15 to-[#5f7261]/20 rounded-[2.5rem] blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000" />
                            <div
                                className="relative rounded-[2rem] bg-white/90 p-4 overflow-hidden"
                                style={{ boxShadow: "0 40px 100px rgba(116,136,115,0.15), 0 0 0 1px rgba(116,136,115,0.1)", transform: "rotateX(3deg)", transformStyle: "preserve-3d", transition: "transform 0.8s cubic-bezier(0.22,1,0.36,1)" }}
                                onMouseEnter={e => e.currentTarget.style.transform = "rotateX(0deg)"}
                                onMouseLeave={e => e.currentTarget.style.transform = "rotateX(3deg)"}
                            >
                                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
                                <div className="flex items-center gap-2 pb-4 mb-4 px-2" style={{ borderBottom: "1px solid rgba(116,136,115,0.12)" }}>
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                                        <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                                        <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                                    </div>
                                    <div className="ml-4 px-4 py-1.5 rounded-full text-[11px] text-[#748873] font-mono font-semibold flex items-center gap-2 mx-auto" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>
                                        <Lock className="w-3 h-3" /> app.smsfnf.com/dashboard
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 p-2 md:p-3 relative z-10">
                                    <div className="lg:col-span-2 space-y-4">
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                                                <Activity className="text-[#748873] w-4 h-4 animate-pulse" />
                                                Live Event Stream
                                            </h3>
                                            <div className="px-2.5 py-1 text-[#10B981] text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: "999px" }}>
                                                <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-ping" />
                                                Polling
                                            </div>
                                        </div>
                                        {messages.map((msg, idx) => (
                                            <div key={idx} className="p-4 rounded-2xl flex gap-4 items-start sm:items-center hover:bg-slate-50 transition-all group/row" style={{ background: msg.highlight ? "rgba(116,136,115,0.04)" : "rgba(248,250,252,0.8)", border: `1px solid ${msg.highlight ? "rgba(116,136,115,0.25)" : "rgba(116,136,115,0.1)"}`, boxShadow: msg.highlight ? "0 0 20px rgba(116,136,115,0.06)" : "none" }}>
                                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#748873] to-[#5f7261] flex items-center justify-center shrink-0 group-hover/row:scale-110 transition-transform shadow-md">
                                                    <MessageSquare className="w-4 h-4 text-white" />
                                                </div>
                                                <div className="flex-1 w-full">
                                                    <div className="flex justify-between items-center">
                                                        <span className="font-bold text-slate-800">{msg.from}</span>
                                                        <span className="text-xs text-slate-400">{msg.time}</span>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <code className="text-[#5f7261] text-sm px-2.5 py-0.5 rounded-lg font-mono" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>{msg.code}</code>
                                                        <span className="text-[10px] uppercase text-slate-400 px-2 py-0.5 rounded-full font-semibold tracking-widest" style={{ background: "rgba(0,0,0,0.04)" }}>{msg.type}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-5 rounded-2xl relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(116,136,115,0.06), rgba(95,114,97,0.02))", border: "1px solid rgba(116,136,115,0.2)" }}>
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#5865F2]/10 blur-3xl rounded-full" />
                                            <div className="flex items-center gap-2.5 mb-5 z-10 relative">
                                                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(88,101,242,0.1)", border: "1px solid rgba(88,101,242,0.2)" }}>
                                                    <Webhook className="w-4 h-4 text-[#5865F2]" />
                                                </div>
                                                <h4 className="font-bold text-slate-800 text-sm">Discord Sync</h4>
                                            </div>
                                            <div className="text-2xl font-black text-slate-800 mb-1 z-10 relative">Connected</div>
                                            <div className="flex items-center gap-1.5 text-xs text-[#748873] font-mono z-10 relative">
                                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                                Forwarding → #sms-logs
                                            </div>
                                        </div>

                                        <div className="p-5 rounded-2xl" style={{ background: "rgba(248,250,252,0.9)", border: "1px solid rgba(116,136,115,0.12)" }}>
                                            <div className="flex items-center gap-2.5 mb-5">
                                                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>
                                                    <BarChart3 className="w-4 h-4 text-[#748873]" />
                                                </div>
                                                <h4 className="font-bold text-slate-800 text-sm">API Usage</h4>
                                            </div>
                                            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                                                <div className="h-full w-[75%] rounded-full" style={{ background: "linear-gradient(90deg, #748873, #aabda8)", boxShadow: "0 0 8px rgba(116,136,115,0.4)" }} />
                                            </div>
                                            <div className="flex justify-between mt-2.5 text-[11px] text-slate-400 font-mono">
                                                <span>75M requests</span><span>100M limit</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ===== STATS BAR ===== */}
                    <section className="relative z-10 py-10" style={{ borderTop: "1px solid rgba(116,136,115,0.1)", borderBottom: "1px solid rgba(116,136,115,0.1)", background: "rgba(248,250,252,0.9)" }}>
                        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
                            {stats.map((stat, i) => (
                                <div key={i} className="flex flex-col items-center justify-center p-8 group" style={{ borderRight: i < stats.length - 1 ? "1px solid rgba(116,136,115,0.1)" : "none" }}>
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>
                                        <stat.icon className="w-5 h-5 text-[#748873]" />
                                    </div>
                                    <div className="text-3xl md:text-5xl font-black text-gradient mb-1">{stat.value}</div>
                                    <div className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold text-center">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ===== MARQUEE ===== */}
                    <section className="py-14 relative z-10" style={{ background: "#f8fafc" }}>
                        <p className="text-center text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Works With Every Carrier & Platform</p>
                        <div className="marquee-wrapper">
                            <div className="marquee-track">
                                {["Teltik", "Supabase", "Discord", "REST API", "Webhooks", "Multi-SIM", "OTP Parsing", "Presale Codes", "Redis", "Next.js",
                                    "Teltik", "Supabase", "Discord", "REST API", "Webhooks", "Multi-SIM", "OTP Parsing", "Presale Codes", "Redis", "Next.js"].map((tag, i) => (
                                        <span key={i} className="text-slate-300 font-black text-xl md:text-2xl uppercase tracking-widest shrink-0 select-none px-8" style={{ borderRight: "1px solid rgba(0,0,0,0.06)" }}>
                                            {tag}
                                        </span>
                                    ))}
                            </div>
                        </div>
                    </section>

                    {/* ===== HOW IT WORKS ===== */}
                    <section id="how-it-works" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
                        <div className="text-center max-w-2xl mx-auto mb-20">
                            <div className="section-label mx-auto"><Layers className="w-3.5 h-3.5" /> How It Works</div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-5 leading-tight">Up and running<br />in minutes.</h2>
                            <p className="text-lg text-slate-400 font-light">Three steps to unlock the full power of your messaging stack.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                            {/* Connector */}
                            <div className="hidden md:block absolute top-20 left-[16%] right-[16%] h-px z-0" style={{ background: "linear-gradient(90deg, transparent, rgba(116,136,115,0.3) 30%, rgba(116,136,115,0.3) 70%, transparent)" }} />

                            {howItWorks.map((step, idx) => (
                                <div key={idx} className="glass-card feature-card rounded-3xl p-10 text-center relative z-10 overflow-hidden group">
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: "radial-gradient(circle at 50% 0%, rgba(116,136,115,0.06), transparent 70%)" }} />
                                    <div className="step-num mb-3">{step.step}</div>
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md group-hover:scale-110 transition-transform duration-500" style={{ background: "linear-gradient(135deg, #748873, #5f7261)", boxShadow: "0 0 25px rgba(116,136,115,0.25)" }}>
                                        <step.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                                    <p className="text-slate-400 leading-relaxed font-light text-sm">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ===== FEATURES GRID ===== */}
                    <section id="features" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
                        <div className="text-center max-w-2xl mx-auto mb-20">
                            <div className="section-label mx-auto"><Infinity className="w-3.5 h-3.5" /> Core Capabilities</div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-5 leading-tight">Built for the<br />modern enterprise.</h2>
                            <p className="text-lg text-slate-400 font-light leading-relaxed">A full-stack SMS platform engineered for enormous throughput while remaining blazing fast.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {features.map((feature, idx) => (
                                <div key={idx} className="glass-card feature-card p-8 rounded-3xl relative overflow-hidden group">
                                    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: "radial-gradient(circle, rgba(116,136,115,0.12), transparent)" }} />
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-all duration-500" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>
                                        <feature.icon className="w-6 h-6 text-[#748873] group-hover:text-[#5f7261] transition-colors duration-500" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-800 mb-3">{feature.title}</h3>
                                    <p className="text-slate-400 leading-relaxed text-sm font-light">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ===== DEVELOPER API ===== */}
                    <section id="developers" className="py-32 px-6 max-w-7xl mx-auto">
                        <div className="stripe-border rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-14 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none -z-10" style={{ background: "radial-gradient(circle, rgba(116,136,115,0.05), transparent 70%)", filter: "blur(60px)" }} />

                            <div className="lg:w-1/2 space-y-8">
                                <div className="section-label"><Code className="w-3.5 h-3.5" /> Developer API</div>
                                <h2 className="text-4xl md:text-5xl font-black text-slate-800 leading-[1.1]">
                                    Developer first.<br />
                                    <span className="text-gradient-green">Zero friction.</span>
                                </h2>
                                <p className="text-lg text-slate-500 leading-relaxed font-light">
                                    Fetch OTPs filtered by sender, time window, and code type in under 200ms. Plug into any language, any stack — no SDK required.
                                </p>
                                <ul className="space-y-4">
                                    {["Bearer Token Authentication", "Granular Time-Window Filtering", "Alphanumeric Confidence Scoring", "Batch Scan up to 2,000 Messages"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                                            <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #748873, #5f7261)" }}>
                                                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/api-docs" className="glow-btn inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white hover:shadow-[0_0_30px_rgba(116,136,115,0.35)] transition-all hover:-translate-y-1 transform" style={{ background: "linear-gradient(135deg, #748873, #5f7261)" }}>
                                    View Full Docs <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>

                            <div className="lg:w-1/2 w-full">
                                <div className="rounded-3xl overflow-hidden relative group font-mono text-sm" style={{ background: "#1a1f1c", border: "1px solid rgba(116,136,115,0.2)", boxShadow: "0 0 60px rgba(116,136,115,0.1)" }}>
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(116,136,115,0.04), transparent)" }} />
                                    <div className="flex items-center justify-between px-5 py-3.5" style={{ borderBottom: "1px solid rgba(116,136,115,0.15)", background: "rgba(0,0,0,0.3)" }}>
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                                            <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                                            <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                                        </div>
                                        <div className="px-3 py-1 text-[#aabda8] text-[11px] font-bold rounded-full" style={{ background: "rgba(116,136,115,0.15)", border: "1px solid rgba(116,136,115,0.25)" }}>
                                            POST /api/v1/extract-codes
                                        </div>
                                    </div>
                                    <div className="p-7 overflow-x-auto text-[14px] leading-[1.9rem]">
                                        <div dangerouslySetInnerHTML={{
                                            __html: `<pre style="color:#e2e8f0;margin:0;font-family:inherit;"><code><span style="color:#aabda8">const</span> <span style="color:#fff">result</span> = <span style="color:#aabda8">await</span> <span style="color:#748873">fetch</span>(<span style="color:#A7F3D0">'/api/v1/extract-codes'</span>, {
  <span style="color:#fff">method:</span> <span style="color:#A7F3D0">'POST'</span>,
  <span style="color:#fff">headers:</span> { <span style="color:#A7F3D0">'Authorization'</span>: <span style="color:#A7F3D0">'Bearer sk_...'</span> },
  <span style="color:#fff">body:</span> <span style="color:#aabda8">JSON</span>.stringify({
    <span style="color:#fff">time_window:</span> <span style="color:#A7F3D0">'last_15m'</span>,
    <span style="color:#fff">allow_alphanumeric:</span> <span style="color:#F87171">true</span>
  })
});

<span style="color:#5f7261">// { success: true, codes: [{ code: 'X9F2M1', confidence: 98 }] }</span></code></pre>` }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ===== DISCORD CTA ===== */}
                    <section className="py-28 px-6 max-w-7xl mx-auto relative z-10 text-center">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none -z-10" style={{ background: "radial-gradient(circle, rgba(88,101,242,0.06), transparent 70%)", filter: "blur(60px)" }} />
                        <div className="max-w-3xl mx-auto">
                            <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-10 floating" style={{ background: "linear-gradient(135deg, #5865F2, #3f4dab)", boxShadow: "0 0 60px rgba(88,101,242,0.3)" }}>
                                <Webhook className="w-10 h-10 text-white" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
                                The best webhook sync.<br />
                                <span style={{ color: "#5865F2" }}>Period.</span>
                            </h2>
                            <p className="text-lg text-slate-500 mb-10 font-light leading-relaxed">
                                Connect your accounts to Discord instantly. Route OTPs, monitor your fleet, and alert your team — without a single line of code.
                            </p>
                            <Link href="/signup" className="glow-btn inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-bold text-lg hover:-translate-y-1.5 transition-all" style={{ background: "linear-gradient(135deg, #5865F2, #424ea3)", boxShadow: "0 0 30px rgba(88,101,242,0.25)" }}>
                                Connect Discord Now <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </section>

                    {/* ===== PAYMENT GATEWAYS ===== */}
                    <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <div className="section-label mx-auto"><ShieldCheck className="w-3.5 h-3.5" /> Secure Payments</div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 leading-tight">
                                Multiple payment<br />options available.
                            </h2>
                            <p className="text-lg text-slate-400 font-light">Choose your preferred method. All transactions are secured with enterprise-grade encryption.</p>
                        </div>

                        {/* Payment cards grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">

                            {/* PayPal */}
                            <div className="glass-card feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px]">
                                <svg viewBox="0 0 124 33" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M46.2 7.3h-8.1c-.6 0-1 .4-1.1.9l-3.3 20.7c-.1.4.3.8.7.8h3.9c.6 0 1-.4 1.1-.9l.9-5.6c.1-.5.5-.9 1.1-.9h2.6c5.3 0 8.4-2.6 9.2-7.7.4-2.2 0-4-1-5.2-1.1-1.4-3.2-2.1-6-2.1zm.9 7.6c-.4 2.8-2.6 2.8-4.7 2.8h-1.2l.8-5.2c.1-.3.3-.5.6-.5h.6c1.4 0 2.8 0 3.5.8.4.5.5 1.2.4 2.1z" fill="#009cde" />
                                    <path d="M70.3 14.8h-3.9c-.3 0-.6.2-.6.5l-.2 1-.3-.4c-.8-1.2-2.7-1.6-4.6-1.6-4.3 0-8 3.3-8.7 7.9-.4 2.3.2 4.5 1.4 6 1.2 1.4 2.9 2 5 2 3.5 0 5.4-2.2 5.4-2.2l-.2 1c-.1.4.2.8.7.8h3.5c.6 0 1-.4 1.1-.9l2.1-13.3c.1-.5-.2-.8-.7-.8zm-5.4 7.7c-.4 2.2-2.1 3.7-4.4 3.7-1.1 0-2-.4-2.6-1.1-.6-.7-.8-1.7-.6-2.8.4-2.2 2.2-3.7 4.3-3.7 1.1 0 2 .4 2.6 1.1.7.7.9 1.7.7 2.8z" fill="#009cde" />
                                    <path d="M92.8 14.8h-3.9c-.4 0-.7.2-.9.5l-5.4 7.9-2.3-7.6c-.1-.5-.6-.8-1-.8h-3.8c-.5 0-.8.5-.6.9l4.3 12.7-4.1 5.8c-.3.5 0 1.1.6 1.1h3.9c.4 0 .7-.2.9-.5l13.1-18.9c.4-.5 0-1.1-.8-1.1z" fill="#003087" />
                                    <path d="M103.7 7.3h-8.1c-.6 0-1 .4-1.1.9L91.2 29c-.1.4.3.8.7.8h4.1c.4 0 .7-.3.8-.7l.9-5.8c.1-.5.5-.9 1.1-.9h2.6c5.3 0 8.4-2.6 9.2-7.7.4-2.2 0-4-1-5.2-1.2-1.4-3.2-2.1-5.9-2.1v-.1zm.9 7.6c-.4 2.8-2.6 2.8-4.7 2.8h-1.2l.8-5.2c.1-.3.3-.5.6-.5h.6c1.4 0 2.8 0 3.5.8.4.5.5 1.2.4 2.1z" fill="#003087" />
                                    <path d="M127.8 14.8h-3.9c-.3 0-.6.2-.6.5l-.2 1-.3-.4c-.8-1.2-2.7-1.6-4.6-1.6-4.3 0-8 3.3-8.7 7.9-.4 2.3.2 4.5 1.4 6 1.2 1.4 2.9 2 5 2 3.5 0 5.4-2.2 5.4-2.2l-.2 1c-.1.4.2.8.7.8h3.5c.6 0 1-.4 1.1-.9l2.1-13.3c.1-.5-.2-.8-.7-.8zm-5.4 7.7c-.4 2.2-2.1 3.7-4.4 3.7-1.1 0-2-.4-2.6-1.1-.6-.7-.8-1.7-.6-2.8.4-2.2 2.2-3.7 4.3-3.7 1.1 0 2 .4 2.6 1.1.7.7.9 1.7.7 2.8z" fill="#003087" />
                                </svg>
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">PayPal</span>
                            </div>

                            {/* Apple Pay */}
                            <div className="glass-card feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px]">
                                <svg viewBox="0 0 50 21" className="h-8 w-auto" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.5 2.9c-.8 1-.2 2-.2 2s-1.1.1-1.9-.9c-.8-1-.3-2.1-.3-2.1s1.1-.1 2.4 1zm-2.3 2.5c-.5 0-1.4-.5-2.2-.5-1.1 0-2.2.6-2.8 1.6C1.4 7.9 2 10.2 2.9 12c.6 1.1 1.5 2.4 2.6 2.4.9 0 1.3-.6 2.4-.6 1.1 0 1.4.6 2.4.6 1.1 0 1.9-1.2 2.6-2.3.4-.7.8-1.5 1-2.2C11.6 9.5 10 8.5 10 6.9c0-1.4 1.1-2.1 1.2-2.2-.7-1-1.7-1.2-2-1.3-.9-.1-1.7.4-2 .5-.1 0-.7-.5-2-.5z" fill="#1a1a1a" />
                                    <path d="M16.7 2.3V14h1.8v-4h2.5c2.3 0 3.9-1.6 3.9-3.8s-1.6-3.9-3.8-3.9h-4.4zm1.8 1.6h2.1c1.6 0 2.5.9 2.5 2.3 0 1.4-1 2.3-2.5 2.3h-2.1V3.9zm10.1 10.3c1.1 0 2.2-.6 2.7-1.5h.1v1.4h1.7V8.3c0-1.7-1.4-2.9-3.5-2.9-2 0-3.4 1.2-3.5 2.8h1.7c.1-.8.8-1.3 1.8-1.3 1.1 0 1.8.5 1.8 1.5v.6l-2.3.1c-2.2.1-3.4 1-3.4 2.6 0 1.6 1.2 2.5 2.9 2.5zm.5-1.4c-1 0-1.6-.5-1.6-1.2 0-.8.6-1.2 1.9-1.3l2.1-.1v.7c0 1.1-1 1.9-2.4 1.9zm7.4 4.6c1.7 0 2.5-.6 3.2-2.5L43 5.5h-1.9l-2.1 6.5h-.1L36.9 5.5h-1.9l2.9 8-.2.5c-.3.9-.8 1.2-1.7 1.2h-.5v1.5l.8.1z" fill="#1a1a1a" />
                                </svg>
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Apple Pay</span>
                            </div>

                            {/* Stripe */}
                            <div className="glass-card feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px]">
                                <svg viewBox="0 0 60 25" className="h-8 w-auto" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M59.6 13c0-4.3-2.1-7.7-6.1-7.7-4 0-6.5 3.4-6.5 7.6 0 5 2.8 7.6 6.9 7.6 2 0 3.5-.5 4.6-1.1v-3.3c-1.1.6-2.4.9-4 .9-1.6 0-3-.6-3.2-2.5h8.2c0-.2.1-1 .1-1.5zm-8.3-1.6c0-1.8 1.1-2.6 2.2-2.6 1 0 2 .8 2 2.6h-4.2zM41.2 5.3c-1.6 0-2.6.7-3.2 1.3l-.2-1H34v19.8l4.2-1v-4.8c.6.4 1.4 1 2.9 1 3 0 5.7-2.4 5.7-7.7-.1-4.9-2.8-7.6-5.6-7.6zm-1 11.6c-1 0-1.5-.3-1.9-.8V9.7c.4-.5 1-.8 1.9-.8 1.4 0 2.4 1.6 2.4 4-.1 2.5-1 4-2.4 4zM28.9 4l4.2-1V0l-4.2 1v3zM28.9 5.6h4.2V20h-4.2V5.6zM23.8 6.7l-.3-1.1h-3.6V20h4.2v-9.6c1-1.3 2.7-1.1 3.2-.9V5.6c-.5-.2-2.5-.5-3.5 1.1zM15.7 2.4l-4.1 1-.1 12.4c0 2.3 1.7 3.9 4 3.9 1.3 0 2.2-.2 2.7-.5v-3.4c-.5.2-2.9.9-2.9-1.4V9h2.9V5.6h-2.9l.4-3.2zM4.4 9.5c0-.7.5-1 1.4-1 1.3 0 2.9.4 4.1 1.1V5.8C8.7 5.3 7.3 5 5.8 5 2.3 5 0 6.8 0 9.8c0 4.7 6.4 3.9 6.4 5.9 0 .8-.7 1.1-1.7 1.1-1.5 0-3.3-.6-4.7-1.4v3.8c1.6.7 3.2 1 4.7 1 3.6 0 6-1.8 6-4.8-.1-5-6.3-4.1-6.3-5.9z" fill="#6772e5" />
                                </svg>
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Stripe</span>
                            </div>

                            {/* Venmo */}
                            <div className="glass-card feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px]">
                                <svg viewBox="0 0 90 24" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.5 1c.7 1.2 1 2.5 1 4 0 5-4.3 11.5-7.8 16H4.5L1 1.8l6.6-.6 1.8 14.5C11.2 12.4 13 7 13 3.8c0-1.5-.3-2.5-.7-3.3L18.5 1z" fill="#3d95ce" />
                                    <path d="M33.8 10.3c0-1.2-.7-1.8-1.7-1.8-1.3 0-2.6 1-3.1 3.2l-.1.6h3.8c.1-.5.1-.9.1-1.3v-.7zm3.7 2.1c0 .4 0 .9-.1 1.4h-7.5c0 .2-.1.4-.1.6 0 1.5.9 2.2 2.4 2.2 1.2 0 2.4-.4 3.4-1.1l1.5 3c-1.5 1.1-3.4 1.7-5.4 1.7-4.1 0-6.3-2.3-6.3-5.8 0-4.4 2.8-8.4 7.4-8.4 3.5 0 5.5 2 5.5 5.2l-.8 1.2zM55.7 6c1.8 0 3.2.8 4 2l.3-1.7h5l-2.3 13.3h-5l.3-1.6c-1.1 1.2-2.7 1.9-4.5 1.9-3.5 0-5.6-2.4-5.6-6 0-4.4 2.9-7.9 7.8-7.9zm-1.1 9.2c1.5 0 2.6-.9 3.1-2.5l.1-.7c.1-.4.1-.7.1-1 0-1.2-.7-1.9-1.9-1.9-1.8 0-3 1.4-3 3.3 0 1.5.7 2.8 1.6 2.8zM71.6 6c1.9 0 3.6.7 4.6 2.2C77.4 7 79.1 6 81.1 6c3.2 0 5 1.9 5 5v9.6h-5.2V12c0-1.3-.6-2-1.7-2-1 0-1.8.7-2.2 2l-.1.5v8.1h-5.2V12c0-1.3-.6-2-1.7-2-1 0-1.8.7-2.2 2l-.1.5v8.1h-5.2V6.3h5l-.2 1.7C68.4 6.8 69.9 6 71.6 6z" fill="#3d95ce" />
                                </svg>
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Venmo</span>
                            </div>

                            {/* Zelle */}
                            <div className="glass-card feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px]">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-lg" style={{ background: "linear-gradient(135deg, #6d1ed4, #9b59b6)" }}>Z</div>
                                    <span className="text-2xl font-black" style={{ color: "#6d1ed4" }}>elle</span>
                                </div>
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Zelle</span>
                            </div>

                            {/* Credit / Debit Card */}
                            <div className="feature-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3 group min-h-[110px] relative overflow-hidden" style={{ background: "linear-gradient(135deg, #748873, #5f7261)", boxShadow: "0 8px 32px rgba(116,136,115,0.25)" }}>
                                <div className="absolute top-2 right-3 w-6 h-6 rounded-full opacity-20" style={{ background: "white" }} />
                                <div className="absolute top-2 right-7 w-6 h-6 rounded-full opacity-30" style={{ background: "white" }} />
                                <svg viewBox="0 0 32 24" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="24" rx="3" fill="rgba(255,255,255,0.15)" />
                                    <rect x="2" y="7" width="28" height="5" fill="rgba(255,255,255,0.3)" />
                                    <rect x="3" y="16" width="8" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
                                    <rect x="13" y="16" width="5" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
                                    <rect x="3" y="3" width="5" height="3" rx="0.5" fill="rgba(255,215,0,0.8)" />
                                </svg>
                                <span className="text-xs font-semibold text-white/70 uppercase tracking-widest">Card</span>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
                            <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl" style={{ background: "rgba(116,136,115,0.06)", border: "1px solid rgba(116,136,115,0.12)" }}>
                                <ShieldCheck className="w-4 h-4 text-[#748873] shrink-0" />
                                <p className="text-slate-400 text-sm">
                                    Credit or debit card transactions are charged a processing fee of{" "}
                                    <span className="text-slate-600 font-semibold">3.5%</span> plus a{" "}
                                    <span className="text-slate-600 font-semibold">50¢ surcharge</span>.
                                </p>
                            </div>
                            <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl" style={{ background: "rgba(116,136,115,0.06)", border: "1px solid rgba(116,136,115,0.12)" }}>
                                <Lock className="w-4 h-4 text-[#748873] shrink-0" />
                                <p className="text-slate-400 text-sm">256-bit SSL encryption on all transactions.</p>
                            </div>
                        </div>
                    </section>

                    {/* ===== QUOTE + FINAL CTA (COMBINED) ===== */}
                    <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">

                        {/* Outer glow */}
                        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(116,136,115,0.08), transparent 70%)" }} />

                        <div className="rounded-[3rem] overflow-hidden relative" style={{ background: "linear-gradient(135deg, #4a5e49 0%, #5f7261 40%, #748873 100%)", boxShadow: "0 50px 100px rgba(116,136,115,0.25), 0 0 0 1px rgba(116,136,115,0.2)" }}>

                            {/* Decorative blobs inside card */}
                            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(255,255,255,0.06)" }} />
                            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(0,0,0,0.1)" }} />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none" style={{ background: "rgba(255,255,255,0.04)" }} />

                            {/* Grid layout: testimonial left | CTA right */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">

                                {/* ---- LEFT: Testimonial ---- */}
                                <div className="p-12 md:p-16 lg:p-20 flex flex-col justify-between relative" style={{ borderRight: "1px solid rgba(255,255,255,0.1)" }}>
                                    {/* Big quote mark */}
                                    <div className="text-[10rem] font-serif leading-none select-none mb-0 -mt-6 -ml-2" style={{ color: "rgba(255,255,255,0.1)" }}>&ldquo;</div>

                                    <div className="space-y-8 -mt-8">
                                        <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light italic">
                                            SMSFNF cut our presale OTP lookup from minutes to{" "}
                                            <span className="font-black not-italic text-white">under 3 seconds</span>.
                                            It&apos;s the only SMS tool we trust at scale.
                                        </p>

                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                                                <Sparkles className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-white text-base">Power User</div>
                                                <div className="text-white/50 text-sm mt-0.5">Enterprise Customer · SMSFNF Pro</div>
                                            </div>
                                        </div>

                                        {/* Star rating */}
                                        <div className="flex items-center gap-1.5">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <svg key={i} className="w-5 h-5" viewBox="0 0 20 20" fill="rgba(255,255,255,0.9)">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                            <span className="text-white/50 text-sm ml-2 font-mono">5.0 / 5.0</span>
                                        </div>
                                    </div>
                                </div>

                                {/* ---- RIGHT: CTA ---- */}
                                <div className="p-12 md:p-16 lg:p-20 flex flex-col justify-center items-start">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-8 text-white" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
                                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                        Free to start
                                    </div>

                                    <h2 className="text-4xl md:text-5xl xl:text-6xl font-black text-white leading-[1.05] mb-6">
                                        Ready to<br />orchestrate your<br />
                                        <span style={{ color: "rgba(255,255,255,0.55)" }}>messaging?</span>
                                    </h2>

                                    <p className="text-lg text-white/60 mb-10 font-light leading-relaxed max-w-sm">
                                        Join thousands of teams who rely on SMSFNF to power their communications at scale.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                                        <Link href="/signup" className="glow-btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all hover:scale-105 hover:shadow-2xl" style={{ background: "white", color: "#5f7261" }}>
                                            Start Building Free <ChevronRight className="w-5 h-5" />
                                        </Link>
                                        <Link href="/api-docs" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-base text-white transition-all hover:bg-white/20" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                                            <Terminal className="w-4 h-4" /> View API Docs
                                        </Link>
                                    </div>

                                    {/* Social proof mini stat */}
                                    <div className="flex items-center gap-6 mt-10 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                                        {[["500M+", "Messages"], ["99.99%", "Uptime"], ["<50ms", "Latency"]].map(([val, lbl]) => (
                                            <div key={lbl} className="text-left">
                                                <div className="text-xl font-black text-white">{val}</div>
                                                <div className="text-white/45 text-xs uppercase tracking-widest font-semibold">{lbl}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                </main>

                {/* ===== FOOTER ===== */}
                <footer className="w-full pt-24 pb-12 relative z-10" style={{ borderTop: "1px solid rgba(116,136,115,0.12)", background: "#f8fafc" }}>
                    <div className="absolute top-0 inset-x-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(116,136,115,0.3), transparent)" }} />
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-10 mb-20">
                            <div className="lg:col-span-2 space-y-7">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #748873, #5f7261)", boxShadow: "0 0 24px rgba(116,136,115,0.3)" }}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                    </div>
                                    <span className="font-black text-2xl text-slate-800 tracking-tight">SMSFNF</span>
                                </div>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-light">
                                    The ultimate enterprise SMS ecosystem — powerful dashboard, flawless API, and real-time webhook routing built for scale.
                                </p>
                                <div className="flex gap-3">
                                    <a href="mailto:support@smsfnf.com" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)" }}>
                                        <Globe className="w-4 h-4 text-slate-400" />
                                    </a>
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(116,136,115,0.08)", border: "1px solid rgba(116,136,115,0.15)", cursor: "pointer" }}>
                                        <Webhook className="w-4 h-4 text-slate-400" />
                                    </div>
                                </div>
                            </div>

                            {[
                                { title: "Product", links: [["#features", "Features"], ["/api-docs", "REST API"], ["/login", "Dashboard"], ["/sms", "Messages"]] },
                                { title: "Resources", links: [["/api-docs", "Documentation"], ["/support", "Help Center"], ["/support", "Community"], ["/send", "Send SMS"]] },
                                { title: "Company", links: [["/terms", "Terms of Service"], ["/privacy", "Privacy Policy"], ["mailto:support@smsfnf.com", "Contact Us"]] },
                            ].map((col) => (
                                <div key={col.title}>
                                    <h4 className="text-slate-500 font-bold text-[11px] uppercase tracking-[0.15em] mb-7">{col.title}</h4>
                                    <ul className="space-y-4">
                                        {col.links.map(([href, label]) => (
                                            <li key={label}>
                                                <a href={href} className="text-slate-400 hover:text-[#748873] transition-colors font-light text-sm">
                                                    {label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(116,136,115,0.1)" }}>
                            <p className="text-slate-400 text-xs font-light">
                                © {new Date().getFullYear()} SMSFNF Nexus. All rights reserved.
                            </p>
                            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                                <Lock className="w-3 h-3" /> Secured with Enterprise-Grade Encryption
                            </div>
                        </div>
                    </div>
                </footer>

            </div >
        </>
    );
}
