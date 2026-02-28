import Link from "next/link";

export default function Navbar() {
    const navLinks = [
        { name: "About", href: "/#about" },
        { name: "Experience", href: "/#experience" },
        { name: "Projects", href: "/projects" },
        { name: "Formation", href: "/#formation" },
        { name: "Contact", href: "/#contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#0d1117]/80 backdrop-blur-md px-10 py-5 flex items-center justify-between border-b border-white/5 animate-entrance">
            <Link href="/" className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-accent flex items-center justify-center text-black font-black italic rounded-none group-hover:shadow-[0_0_15px_rgba(45,212,191,0.5)] transition-all">K</div>
                <span className="text-2xl font-black italic tracking-tighter text-white group-hover:text-accent transition-colors">KAZUTO <span className="text-accent">/</span></span>
            </Link>

            <ul className="hidden md:flex items-center gap-10">
                {navLinks.map((link, index) => (
                    <li key={link.name} className="animate-entrance" style={{ animationDelay: `${index * 100}ms` }}>
                        <Link
                            href={link.href}
                            className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 hover:text-white transition-all relative group py-2"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full shadow-[0_0_8px_rgba(45,212,191,0.5)]" />
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="md:hidden">
                {/* Mobile placeholder - we can add a simple toggle later if requested */}
                <div className="w-6 h-[1px] bg-accent mb-1" />
                <div className="w-4 h-[1px] bg-accent mb-1" />
                <div className="w-6 h-[1px] bg-accent" />
            </div>
        </nav>
    );
}
