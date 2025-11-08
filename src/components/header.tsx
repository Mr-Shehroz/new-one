"use client";
import { useState, useRef, useEffect } from "react";
import { Rubik } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";

export const rubik = Rubik({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-rubik",
});

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Animation refs
  const headerRef = useRef<HTMLHeadElement>(null);
  const logoRef = useRef(null);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const desktopBtnRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Animate header entrance (slide down with fade on mount)
  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -64, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
    }
    // Nice logo pop
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)", delay: 0.2 }
      );
    }
    // Desktop nav links animate in (stagger)
    if (navLinksRef.current) {
      const links = navLinksRef.current.querySelectorAll("a");
      gsap.fromTo(
        links,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.5,
          delay: 0.4,
          ease: "power2.out"
        }
      );
    }
    // Let's Talk button fades in
    if (desktopBtnRef.current) {
      gsap.fromTo(
        desktopBtnRef.current,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          delay: 0.65,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    }
  }, []);


  // Animate mobile menu in-out
  useEffect(() => {
    if (mobileMenuRef.current) {
      if (menuOpen) {
        gsap.fromTo(
          mobileMenuRef.current,
          { x: "100%", opacity: 0.65 },
          { x: "0%", opacity: 1, duration: 0.36, ease: "power2.out" }
        );
        // animate the links in with gentle stagger when opening
        const links = mobileMenuRef.current.querySelectorAll("a,button");
        gsap.fromTo(
          links,
          { x: 32, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.39, stagger: 0.08, delay: 0.13, ease: "power2.out" }
        );
      } else {
        gsap.to(mobileMenuRef.current, {
          x: "100%",
          opacity: 0,
          duration: 0.31,
          ease: "power2.in",
        });
      }
    }
  }, [menuOpen]);

  // Hamburger icon nice morph
  const topBar = useRef<HTMLSpanElement>(null);
  const midBar = useRef<HTMLSpanElement>(null);
  const botBar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!topBar.current || !midBar.current || !botBar.current) return;
    if (menuOpen) {
      gsap.to(topBar.current, { rotate: 45, y: 8, background: "#FF6933", duration: 0.24, ease: "power2.inOut" });
      gsap.to(midBar.current, { opacity: 0, duration: 0.17, ease: "power2.inOut" });
      gsap.to(botBar.current, { rotate: -45, y: -8, background: "#FF6933", duration: 0.24, ease: "power2.inOut" });
    } else {
      gsap.to(topBar.current, { rotate: 0, y: 0, background: "#FF6933", duration: 0.23, ease: "power2.inOut" });
      gsap.to(midBar.current, { opacity: 1, duration: 0.19, ease: "power2.inOut" });
      gsap.to(botBar.current, { rotate: 0, y: 0, background: "#FF6933", duration: 0.23, ease: "power2.inOut" });
    }
  }, [menuOpen]);


  return (
    <header
      ref={headerRef}
      className="fixed top-0 w-full z-50 py-[6px]"
      style={{
        backdropFilter: "blur(22px) saturate(160%)",
        WebkitBackdropFilter: "blur(22px) saturate(160%)",
        borderBottomLeftRadius: "18px",
        borderBottomRightRadius: "18px",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
      }}
    >
      <div className="flex items-center max-w-[1366px] mx-auto px-5 lg:px-8 h-[60px] sm:h-[70px] justify-between">
        {/* Logo */}
        <Link href="#" className="flex items-center" ref={logoRef}>
          <Image
            src="/logos.svg"
            alt="Logo"
            width={40}
            height={40}
            className="w-[150px] xl:w-[180px] h-auto xl:mt-2"
            priority
          />
        </Link>

        {/* Hamburger Button (Mobile) */}
        <button
          className="sm:hidden flex flex-col justify-center items-center p-2 rounded hover:bg-gray-200/20 transition"
          aria-label="Open navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span
            ref={topBar}
            className="block bg-[#FF6933] h-[3px] w-6 rounded mb-[5px] transition-all"
          ></span>
          <span
            ref={midBar}
            className="block bg-[#FF6933] h-[3px] w-6 rounded mb-[5px] transition-all"
          ></span>
          <span
            ref={botBar}
            className="block bg-[#FF6933] h-[3px] w-6 rounded transition-all"
          ></span>
        </button>

        {/* Nav Links & Button (Desktop) */}
        <div className="hidden sm:flex items-center gap-4 lg:gap-6" ref={navLinksRef}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[var(--foreground)] opacity-70 no-underline font-medium text-[13px] md:text-[12px] lg:text-[14px] transition-colors duration-200 hover:text-[#FF6933] hover:opacity-100 hover:underline ${rubik.className}`}
            >
              {link.name}
            </a>
          ))}
          <button
            ref={desktopBtnRef}
            className={`ml-2 md:ml-3 px-3 md:px-4 py-2 bg-[#FF6933] text-white border-none rounded-lg font-medium cursor-pointer text-sm md:text-base transition-colors duration-200 hover:bg-[#ff6933c7] shadow-lg hover:shadow-orange-200/30 ${rubik.className}`}
          >
            {"Let's Talk"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          ref={mobileMenuRef}
          className={`fixed top-0 right-0 w-4/5 max-w-xs h-full shadow-lg z-[999] flex flex-col items-start px-6 py-10 gap-4 md:gap-6 sm:hidden`}
          style={{
            pointerEvents: menuOpen ? "auto" : "none",
            backdropFilter: "blur(24px) saturate(160%)",
            WebkitBackdropFilter: "blur(24px) saturate(160%)",
            borderLeft: "1.5px solid rgba(255,255,255,0.18)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.09)",
            transform: menuOpen ? "none" : "translateX(100%)",
            opacity: menuOpen ? 1 : 0,
            transition: "transform 0.25s ease, opacity 0.22s",
          }}
        >
          <button
            className="self-end mb-6 p-2 -mr-2 rounded hover:bg-gray-200/10 transition"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              width={22}
              height={22}
              fill="none"
              stroke="#FF6933"
              strokeWidth={2}
            >
              <line x1="5" y1="5" x2="17" y2="17" />
              <line x1="17" y1="5" x2="5" y2="17" />
            </svg>
          </button>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`block w-full text-[var(--foreground)] opacity-80 no-underline font-medium text-[16px] py-2 transition-colors duration-200 hover:text-[#FF6933] hover:opacity-100 ${rubik.className}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button
            className={`w-full mt-4 px-4 py-2 bg-[#FF6933] text-white border-none rounded-lg font-medium cursor-pointer text-base transition-colors duration-200 hover:bg-[#ff6933c7] shadow-lg hover:shadow-orange-100/20 ${rubik.className}`}
            onClick={() => setMenuOpen(false)}
          >
            {"Let's Talk"}
          </button>
        </div>
        {/* Overlay for mobile menu */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-[998] sm:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu backdrop"
            style={{ animation: "menuFadeIn 0.25s" }}
          />
        )}
      </div>
      {/* Keyframes for overlay fade-in, for extra touch */}
      <style jsx global>{`
        @keyframes menuFadeIn {
          from { opacity: 0;}
          to { opacity: 1;}
        }
      `}</style>
    </header>
  );
};

export default Header;
