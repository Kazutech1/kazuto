"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { motion } from "framer-motion";

export default function Home() {
  const techStack = [
    {
      category: "Frontend",
      skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"]
    },
    {
      category: "Mobile",
      skills: ["React Native", "Java", "Kotlin", "Expo", "Android Studio"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Python", "Java", "Go", "Express", "REST APIs"]
    },
    {
      category: "Database",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "MySQL"]
    },
    {
      category: "DevOps",
      skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Git"]
    }
  ];

  return (
    <main className="min-h-screen bg-background text-white selection:bg-accent selection:text-black">
      <Navbar />

      <Hero />
      <Marquee />

      {/* About Section - High Density / Identity Reveal */}
      <section id="about" className="py-40 px-6 relative overflow-hidden bg-background border-y border-white/5">
        {/* Decorative Background HUD Accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 transform origin-top pointer-events-none" />
        <div className="absolute top-20 left-10 w-40 h-[1px] bg-white/10 rotate-45 pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-60 h-[1px] bg-accent/20 -rotate-12 pointer-events-none" />

        {/* Scanner Line Effect */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[2px] bg-accent/20 shadow-[0_0_15px_rgba(45,212,191,0.5)] z-20 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">

          {/* Left Column - Big Bio (Lg: 7 cols) */}
          <div className="lg:col-span-7 space-y-20">
            <div className="space-y-10">
              <Reveal variant="slide-right">
                <div className="flex items-center gap-6">
                  <div className="h-[3px] w-16 bg-accent shadow-[0_0_10px_rgba(45,212,191,0.5)]" />
                  <span className="text-accent font-black tracking-[0.4em] text-sm uppercase italic">Identity Report // 01 — STATUS: VERIFIED</span>
                </div>
              </Reveal>
              <Reveal variant="slide-right" delay={0.3}>
                <h2 className="text-7xl md:text-9xl font-black text-white italic tracking-tighter leading-[0.85]">
                  UMEH <br /> CHIBUIKE <br /><span className="text-accent drop-shadow-[0_0_20px_rgba(45,212,191,0.3)]">EMMANUEL.</span>
                </h2>
              </Reveal>
              <Reveal variant="slide-up" delay={0.4} yOffset={20}>
                <p className="text-3xl md:text-4xl text-text-dim leading-[1.1] max-w-2xl font-medium">
                  A <span className="text-white font-bold underline decoration-accent/40 decoration-4 underline-offset-8">Solutions Architect</span> specialized in high-performance <span className="text-white">Mobile & Full-Stack</span> systems. Engineering scalable digital experiences for 4+ years.
                </p>
              </Reveal>
            </div>

            {/* Data Grid with Borders */}
            <Reveal variant="slide-up" delay={0.5}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-12 pt-8 border-t-2 border-accent/20 mt-12 relative">
                <div className="absolute top-0 left-0 w-4 h-[2px] bg-accent -translate-y-[2px]" />
                <div className="space-y-4 group">
                  <span className="text-accent font-black text-xs uppercase tracking-widest block opacity-70 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent animate-pulse" /> Location Unit
                  </span>
                  <p className="text-3xl font-black text-white italic group-hover:text-accent transition-colors">Port Harcourt, NG</p>
                </div>
                <div className="space-y-4 group">
                  <span className="text-accent font-black text-xs uppercase tracking-widest block opacity-70 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent" /> Efficiency Profile
                  </span>
                  <p className="text-3xl font-black text-white italic group-hover:text-accent transition-colors">4+ Years Mastery</p>
                </div>
                <div className="space-y-4 group">
                  <span className="text-accent font-black text-xs uppercase tracking-widest block opacity-70 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent" /> Active Status
                  </span>
                  <p className="text-3xl font-black text-white italic group-hover:text-accent transition-colors">Full-time Open</p>
                </div>
                <div className="space-y-4 group">
                  <span className="text-accent font-black text-xs uppercase tracking-widest block opacity-70 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent" /> Target Role
                  </span>
                  <p className="text-3xl font-black text-white italic group-hover:text-accent transition-colors underline decoration-accent/20">Tech Lead / Sr Dev</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column - Skill Modules (Lg: 5 cols) */}
          <div className="lg:col-span-5 space-y-12 bg-white/[0.02] p-10 md:p-14 border-2 border-white/5 rounded-none backdrop-blur-xl shadow-2xl relative overflow-hidden group hover:border-accent/30 transition-all duration-700">
            <div className="absolute top-0 right-0 p-4 opacity-20 text-[8px] font-black uppercase tracking-[0.5em] vertical-text">
              ARMAMENT_OS_v4.2
            </div>
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-white font-black text-3xl italic tracking-tight flex items-center gap-3">
                <span className="w-3 h-3 bg-red-500 rounded-none shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                ARMAMENT
              </h4>
              <div className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-none text-[10px] text-accent font-black tracking-widest uppercase">Full Stack</div>
            </div>
            <div className="space-y-12">
              {techStack.map((category, idx) => (
                <div key={category.category} className="space-y-5">
                  <Reveal variant="fade" delay={0.2 + idx * 0.1}>
                    <div className="flex items-center justify-between border-b-2 border-white/5 pb-3">
                      <h5 className="text-accent font-black tracking-[0.2em] uppercase text-xs italic">{category.category}</h5>
                      <div className="flex gap-1">
                        {[...Array(category.skills.length > 5 ? 5 : category.skills.length)].map((_, i) => (
                          <div key={i} className="w-1.5 h-1.5 bg-accent/40 rounded-none" />
                        ))}
                      </div>
                    </div>
                  </Reveal>
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, sIdx) => (
                      <Reveal
                        key={`${category.category}-${skill}`}
                        variant="scale"
                        delay={0.3 + idx * 0.1 + sIdx * 0.05}
                        width="fit-content"
                      >
                        <span className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-none font-bold text-xs text-text-dim hover:text-white hover:bg-accent/10 hover:border-accent transition-all cursor-crosshair block whitespace-nowrap">
                          {skill}
                        </span>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Featured Projects Section - Technical Dossier */}
      <section id="projects" className="py-48 px-6 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-32">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b-4 border-white/10 pb-16">
              <h2 className="text-7xl md:text-9xl font-black text-white italic tracking-tighter leading-none">FEATURED <br /> <span className="text-accent">PROJECTS.</span></h2>
              <div className="space-y-2 text-right">
                <p className="text-accent font-black italic tracking-[0.3em] uppercase text-sm">Operation Capacity // Selected</p>
                <div className="h-2 w-48 bg-accent ml-auto" />
              </div>
            </div>
          </Reveal>

          {/* Project 01 - Fintech Mobile */}
          <Reveal variant="slide-right" yOffset={0} xOffset={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center group">
              <div className="lg:col-span-7 relative overflow-hidden border-2 border-white/5 bg-white/5 hover:border-accent/40 transition-all duration-700 aspect-video">
                {/* Demo Placeholder Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f18] via-[#111827] to-accent/10 flex items-center justify-center">
                  <div className="text-accent opacity-20 font-black text-4xl rotate-12 tracking-[1em] uppercase">MOBI_FINTECH_DASH</div>
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--accent) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                </div>
                {/* HUD Overlay */}
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="w-2 h-2 bg-accent animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/50">Rec // 01</span>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-10">
                <div className="space-y-4">
                  <span className="text-accent font-black tracking-[0.4em] uppercase text-sm italic">Project_01 // Mobile</span>
                  <Reveal variant="slide-left" xOffset={50}>
                    <h3 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">Global <br /> <span className="text-accent">Fintech.</span> Hub</h3>
                  </Reveal>
                </div>
                <p className="text-2xl text-text-dim leading-relaxed font-medium italic">
                  A comprehensive cross-platform mobile ecosystem for global assets. Features biometric security, real-time market data, and sub-second transaction processing.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">React Native</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Go Backend</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">AWS Cloud</span>
                </div>
                <button className="px-10 py-5 bg-accent text-black font-black italic uppercase tracking-tighter hover:brightness-110 active:scale-95 transition-all text-xl w-full sm:w-auto">
                  View Dossier
                </button>
              </div>
            </div>
          </Reveal>

          {/* Project 02 - System HUD (Left Content) */}
          <Reveal variant="slide-left" yOffset={0} xOffset={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center group">
              <div className="lg:col-span-5 space-y-10 order-2 lg:order-1 lg:text-right">
                <div className="space-y-4">
                  <span className="text-accent font-black tracking-[0.4em] uppercase text-sm italic">Project_02 // Infrastructure</span>
                  <Reveal variant="slide-right" xOffset={50}>
                    <h3 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">Scale_ <br /> Mesh. Central</h3>
                  </Reveal>
                </div>
                <p className="text-2xl text-text-dim leading-relaxed font-medium italic">
                  An enterprise-grade orchestration dashboard for distributed Kubernetes clusters. Real-time telemetry, automated healing, and high-density data visualizations.
                </p>
                <div className="flex flex-wrap lg:justify-end gap-4 pt-4">
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Next.js 15</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Rust / WASM</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Grafana</span>
                </div>
                <button className="px-10 py-5 bg-accent text-black font-black italic uppercase tracking-tighter hover:brightness-110 active:scale-95 transition-all text-xl w-full sm:w-auto">
                  Analyze Specs
                </button>
              </div>
              <div className="lg:col-span-7 relative overflow-hidden border-2 border-white/5 bg-white/5 hover:border-accent/40 transition-all duration-700 aspect-video order-1 lg:order-2">
                {/* Demo Placeholder Image */}
                <div className="absolute inset-0 bg-gradient-to-bl from-[#0a0f18] via-[#111827] to-cyan-500/10 flex items-center justify-center">
                  <div className="text-accent opacity-20 font-black text-4xl -rotate-12 tracking-[1em] uppercase">MESH_CENTRAL_CORE</div>
                  {/* Line Grid HUD */}
                  <div className="absolute inset-0 opacity-10 border-x border-white/10 h-full w-full pointer-events-none" />
                  <div className="absolute inset-x-0 top-1/2 h-[1px] bg-accent/20 animate-pulse" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Project 03 - AI Analytics */}
          <Reveal yOffset={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center group">
              <div className="lg:col-span-7 relative overflow-hidden border-2 border-white/5 bg-white/5 hover:border-accent/40 transition-all duration-700 aspect-video">
                {/* Demo Placeholder Image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0f18] via-[#111827] to-accent/10 flex items-center justify-center">
                  <div className="text-accent opacity-20 font-black text-4xl rotate-12 tracking-[1em] uppercase">NEURAL_OBSERVE_SYNC</div>
                  <div className="absolute top-10 right-10 w-24 h-24 border border-accent/20 border-dashed animate-spin-slow" />
                </div>
              </div>
              <div className="lg:col-span-5 space-y-10">
                <div className="space-y-4">
                  <span className="text-accent font-black tracking-[0.4em] uppercase text-sm italic">Project_03 // Intelligence</span>
                  <h3 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">Neural_ <br /> Sync. Node</h3>
                </div>
                <p className="text-2xl text-text-dim leading-relaxed font-medium italic">
                  Advanced neural-network visualization tool for deep-learning models. Bridging high-level abstract logic with tangible real-time performance metrics.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Python</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">PyTorch</span>
                  <span className="bg-white/5 border border-white/10 px-4 py-2 font-black text-xs uppercase tracking-widest">Three.js</span>
                </div>
                <button className="px-10 py-5 bg-accent text-black font-black italic uppercase tracking-tighter hover:brightness-110 active:scale-95 transition-all text-xl w-full sm:w-auto">
                  Access Logs
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience Section - Large Scale Project Logs */}
      <section id="experience" className="py-48 px-6 bg-[#080a0e] relative overflow-hidden border-y border-white/5">
        {/* Background Decorative HUD */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute top-0 right-10 h-full w-[1px] bg-white/5" />
        <div className="absolute top-1/2 left-0 w-20 h-[1px] bg-accent/30" />

        <div className="max-w-7xl mx-auto space-y-32 relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b-4 border-white/10 pb-16">
              <h2 className="text-7xl md:text-9xl font-black text-white italic tracking-tighter leading-none">PROJECT LOGS</h2>
              <div className="space-y-2">
                <p className="text-accent font-black italic tracking-[0.3em] uppercase text-sm text-right">Mission History // Level 04</p>
                <div className="h-2 w-48 bg-accent ml-auto" />
              </div>
            </div>
          </Reveal>

          <div className="space-y-48">
            {/* Fluxel Technologies - Detailed Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              {/* Metadata Side */}
              <div className="lg:col-span-4 space-y-10">
                <div className="sticky top-40 space-y-10">
                  <div className="space-y-4">
                    <span className="inline-block px-6 py-3 bg-accent text-black font-black italic rounded-none text-lg skew-x-[-12deg]">2021 — PRESENT</span>
                    <div className="pt-6 space-y-2">
                      <h4 className="text-4xl font-black text-white italic uppercase tracking-tighter">Fluxel Tech Ltd.</h4>
                      <p className="text-accent font-black tracking-widest text-xs uppercase opacity-80">Lagos // Head of Engineering (Contract)</p>
                    </div>
                  </div>

                  {/* Role Stats Dashboard */}
                  <div className="p-8 bg-white/5 border-l-4 border-accent space-y-6">
                    <div className="flex justify-between items-center text-xs font-black tracking-widest opacity-50 uppercase">
                      <span>Role Level</span>
                      <span>S-Rank</span>
                    </div>
                    <div className="h-1 bg-white/10 w-full rounded-none overflow-hidden">
                      <div className="h-full bg-accent w-[95%] shadow-[0_0_10px_rgba(45,212,191,1)]" />
                    </div>
                    <div className="grid grid-cols-2 gap-6 pt-2">
                      <div>
                        <span className="text-[10px] font-black uppercase text-accent/50 block">Uptime</span>
                        <span className="text-xl font-black text-white">99.9%</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase text-accent/50 block">Output</span>
                        <span className="text-xl font-black text-white">High</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrative & Project Side */}
              <div className="lg:col-span-8 space-y-16">
                <div className="space-y-8">
                  <h3 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-none">Senior Developer <br /><span className="text-accent">& Tech Lead.</span></h3>
                  <p className="text-2xl text-text-dim leading-relaxed font-medium">
                    Directed the technical roadmap for scalable fintech and enterprise solutions.
                    Bridging the gap between complex backend architectures and high-fidelity mobile experiences.
                  </p>
                </div>

                {/* Detailed Project Cards */}
                <div className="grid grid-cols-1 gap-12">
                  <Reveal variant="scale" delay={0.2}>
                    <div className="group p-10 bg-white/[0.03] border-2 border-white/5 rounded-none space-y-8 hover:bg-white/[0.06] hover:border-accent/40 transition-all duration-500 relative overflow-hidden">
                      <div className="absolute top-0 right-10 text-8xl font-black text-white/[0.02] italic tracking-tighter">01</div>
                      <div className="space-y-4">
                        <h5 className="text-2xl font-black text-white uppercase italic tracking-tight flex items-center gap-4">
                          <div className="w-3 h-3 bg-accent rounded-none shadow-[0_0_5px_rgba(45,212,191,0.5)]" />
                          Enterprise Mobile Ecosystem
                        </h5>
                        <p className="text-lg text-text-dim leading-relaxed">Re-engineered the mobile core using <span className="text-white">React Native </span> and a custom Atomic Design system. Reduced initial load friction by 60% and introduced real-time state synchronization via sockets.</p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {["Expo", "Redux", "Websockets", "Tailwind"].map(t => (
                          <span key={t} className="text-[10px] font-black uppercase tracking-widest text-accent/60 bg-accent/5 px-3 py-1 border border-accent/10 rounded-none">{t}</span>
                        ))}
                      </div>
                    </div>
                  </Reveal>

                  <Reveal variant="scale" delay={0.4}>
                    <div className="group p-10 bg-white/[0.03] border-2 border-white/5 rounded-none space-y-8 hover:bg-white/[0.06] hover:border-accent/40 transition-all duration-500 relative overflow-hidden">
                      <div className="absolute top-0 right-10 text-8xl font-black text-white/[0.02] italic tracking-tighter">02</div>
                      <div className="space-y-4">
                        <h5 className="text-2xl font-black text-white uppercase italic tracking-tight flex items-center gap-4">
                          <div className="w-3 h-3 bg-accent rounded-none shadow-[0_0_5px_rgba(45,212,191,0.5)]" />
                          High-Load Backend Fabric
                        </h5>
                        <p className="text-lg text-text-dim leading-relaxed">Architected a microservices mesh in <span className="text-white">Go & Node.js</span> deployed on AWS EKS. Implemented advanced caching layers with Redis and robust data integrity with PostgreSQL.</p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {["Go", "Node.js", "Redis", "K8s", "AWS"].map(t => (
                          <span key={t} className="text-[10px] font-black uppercase tracking-widest text-accent/60 bg-accent/5 px-3 py-1 border border-accent/10 rounded-none">{t}</span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formation Section - Engineering Focus */}
      <section id="formation" className="py-48 px-6 bg-background relative overflow-hidden">
        {/* HUD Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-40 bg-gradient-to-b from-accent/40 to-transparent" />

        <div className="max-w-7xl mx-auto space-y-24">
          <Reveal>
            <div className="text-center space-y-4">
              <h2 className="text-7xl md:text-9xl font-black text-white italic tracking-tighter leading-none uppercase">FORMATION</h2>
              <div className="h-1 w-20 bg-accent mx-auto" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Main Degree - Large 8 cols */}
            <div className="lg:col-span-8 p-16 bg-white/[0.02] border-2 border-accent/10 rounded-none relative overflow-hidden group hover:border-accent/40 transition-all duration-1000">
              <Reveal>
                <>
                  <div className="absolute -top-10 -right-10 w-80 h-80 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

                  <div className="relative z-10 space-y-12">
                    <div className="w-24 h-24 bg-accent/20 rounded-none flex items-center justify-center text-accent shadow-[0_0_30px_rgba(45,212,191,0.2)]">
                      <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24"><path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" /></svg>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <span className="text-accent font-black text-sm uppercase tracking-widest italic tracking-[0.4em]">Academic Core // Engineering</span>
                        <div className="flex-1 h-[1px] bg-accent/20" />
                      </div>
                      <h4 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-tight">MECHANICAL <br /> ENGINEERING.</h4>
                      <div className="space-y-4">
                        <p className="text-3xl font-bold text-white italic">Chukwuemeka Odumegwu Ojukwu University</p>
                        <p className="text-xl text-text-dim leading-relaxed max-w-2xl italic font-medium">Applying structural engineering logic to software complexity. Mastery in thermodynamics, dynamics, and systems design adapted for digital architecture.</p>
                      </div>
                    </div>
                  </div>
                </>
              </Reveal>
            </div>

            {/* Side Panels - 4 cols */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <Reveal variant="scale" delay={0.4} xOffset={0}>
                <div className="flex-1 p-10 bg-card-bg border-2 border-white/5 rounded-none flex flex-col justify-center gap-6 group hover:bg-accent/5 hover:border-accent/30 transition-all cursor-crosshair">
                  <div className="text-accent text-[10px] font-black tracking-[0.4em] italic uppercase border-b border-accent/20 pb-2">Certification Unit</div>
                  <div className="space-y-2">
                    <h5 className="text-2xl font-black text-white uppercase italic leading-none tracking-tighter">Advanced Cloud Architect</h5>
                    <p className="text-text-dim font-medium italic">High-scale AWS specialist</p>
                  </div>
                </div>
              </Reveal>
              <Reveal variant="scale" delay={0.6} xOffset={0}>
                <div className="flex-1 p-10 bg-card-bg border-2 border-white/5 rounded-none flex flex-col justify-center gap-6 group hover:bg-accent/5 hover:border-accent/30 transition-all cursor-crosshair">
                  <div className="text-accent text-[10px] font-black tracking-[0.4em] italic uppercase border-b border-accent/20 pb-2">Research Module</div>
                  <div className="space-y-2">
                    <h5 className="text-2xl font-black text-white uppercase italic leading-none tracking-tighter">Systems Design Lead</h5>
                    <p className="text-text-dim font-medium italic">COOU Engineering Honoree</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Mission Inquiry Portal */}
      <section id="contact" className="py-48 px-6 bg-background relative overflow-hidden border-t border-white/5">
        {/* Background Decorative HUD Accents */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-accent/2 px-[1px] -skew-x-12 opacity-20 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">

            {/* Left Column: Direct Frequency & Metadata */}
            <div className="lg:col-span-5 space-y-16">
              <div className="space-y-8">
                <Reveal variant="slide-right">
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-[2px] bg-accent" />
                    <span className="text-accent font-black tracking-[0.5em] text-xs uppercase italic">Direct_Frequency // 0.4hz</span>
                  </div>
                </Reveal>
                <Reveal variant="slide-right" delay={0.3}>
                  <h2 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter leading-none uppercase">
                    START A <br /> <span className="text-accent">MISSION.</span>
                  </h2>
                </Reveal>
                <Reveal variant="slide-right" delay={0.4}>
                  <p className="text-2xl text-text-dim italic font-medium max-w-md leading-relaxed">
                    Strategically open for high-impact senior engineering roles, technical leadership, and distributed systems consulting.
                  </p>
                </Reveal>
              </div>

              {/* Status Board */}
              <Reveal variant="slide-up" delay={0.5}>
                <div className="p-8 bg-white/[0.02] border-2 border-white/5 space-y-8 relative overflow-hidden group hover:border-accent/30 transition-all duration-700">
                  <div className="absolute top-0 right-0 p-3 opacity-10 text-[8px] font-black uppercase tracking-widest vertical-text">TRANS_LOG_404</div>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-accent/60 uppercase tracking-widest">Signal_Status</span>
                      <span className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-tighter italic">
                        <span className="w-2 h-2 bg-accent animate-pulse" /> OPTIMAL
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase text-text-dim/40 tracking-widest">
                        <span>Response_Latency</span>
                        <span>&lt; 24h</span>
                      </div>
                      <div className="h-1 bg-white/5 w-full">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "85%" }}
                          transition={{ duration: 1.5, delay: 1 }}
                          className="h-full bg-accent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-4">
                    {["LinkedIn", "GitHub", "WhatsApp", "Email"].map((link, idx) => (
                      <a
                        key={link}
                        href="#"
                        className="group/link block space-y-1"
                      >
                        <span className="text-[10px] font-black uppercase text-accent/50 tracking-widest block group-hover/link:text-accent transition-colors">Channel_0{idx + 1}</span>
                        <span className="text-lg font-black text-white italic uppercase tracking-tighter border-b border-transparent group-hover/link:border-accent transition-all inline-block">
                          {link}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Encrypted Transmission Form */}
            <div className="lg:col-span-7">
              <Reveal variant="slide-left" delay={0.4}>
                <div className="bg-white/[0.02] p-10 md:p-16 border-2 border-white/5 relative group hover:border-accent/20 transition-all duration-700">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <Reveal variant="slide-up" delay={0.6}>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-accent uppercase tracking-[0.3em] italic">Identity_Tag</label>
                          <input
                            type="text"
                            placeholder="NAME / ORIGIN"
                            className="w-full bg-white/5 border border-white/10 p-5 font-black italic text-lg text-white placeholder:text-white/10 focus:border-accent focus:bg-accent/5 outline-none transition-all rounded-none"
                          />
                        </div>
                      </Reveal>
                      <Reveal variant="slide-up" delay={0.7}>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-accent uppercase tracking-[0.3em] italic">Comm_Channel</label>
                          <input
                            type="email"
                            placeholder="EMAIL_ADDRESS"
                            className="w-full bg-white/5 border border-white/10 p-5 font-black italic text-lg text-white placeholder:text-white/10 focus:border-accent focus:bg-accent/5 outline-none transition-all rounded-none"
                          />
                        </div>
                      </Reveal>
                    </div>

                    <Reveal variant="slide-up" delay={0.8}>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-[0.3em] italic">Subject_Vector</label>
                        <select className="w-full bg-white/5 border border-white/10 p-5 font-black italic text-lg text-white appearance-none focus:border-accent focus:bg-accent/5 outline-none transition-all rounded-none cursor-pointer">
                          <option className="bg-[#0d1117]">PROJECT_INQUIRY</option>
                          <option className="bg-[#0d1117]">RECRUITMENT_ORDER</option>
                          <option className="bg-[#0d1117]">SYSTEM_CONSULTING</option>
                          <option className="bg-[#0d1117]">OTHER_FREQUENCY</option>
                        </select>
                      </div>
                    </Reveal>

                    <Reveal variant="slide-up" delay={0.9}>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-accent uppercase tracking-[0.3em] italic">Data_Packet</label>
                        <textarea
                          rows={4}
                          placeholder="MESSAGE_CONTENT_ENCRYPTED..."
                          className="w-full bg-white/5 border border-white/10 p-5 font-black italic text-lg text-white placeholder:text-white/10 focus:border-accent focus:bg-accent/5 outline-none transition-all rounded-none resize-none"
                        />
                      </div>
                    </Reveal>

                    <Reveal variant="scale" delay={1.1} width="fit-content">
                      <button className="px-12 py-6 bg-accent text-black font-black italic uppercase tracking-tighter hover:brightness-110 active:scale-95 transition-all text-2xl flex items-center gap-4 group/btn">
                        SEND_DATA
                        <span className="w-6 h-[2px] bg-black group-hover/btn:w-10 transition-all" />
                      </button>
                    </Reveal>
                  </form>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      <footer className="py-16 border-t border-white/5 text-center text-text-dim text-[11px] uppercase tracking-[0.8em] font-black opacity-40 italic">
        © {new Date().getFullYear()} Umeh Chibuike Emmanuel // System_Architect // S-Rank
      </footer>
    </main >
  );
}
