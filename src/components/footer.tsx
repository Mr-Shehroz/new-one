"use client";
import { useEffect, useRef } from "react";
import { Rubik } from "next/font/google";
import Image from "next/image";
import { gsap } from "gsap";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/your-linkedin",
    label: "LinkedIn",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452H17.21V14.8c0-1.342-.025-3.067-1.871-3.067-1.872 0-2.158 1.461-2.158 2.969v5.75H9.103V9h3.102v1.561h.045c.432-.817 1.49-1.677 3.065-1.677 3.278 0 3.882 2.158 3.882 4.965v6.603zM5.337 7.433c-1.004 0-1.815-.814-1.815-1.818A1.815 1.815 0 0 1 5.337 3.8c1.002 0 1.818.814 1.818 1.815 0 1.004-.816 1.818-1.818 1.818zm1.791 13.019H3.545V9h3.583v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723V22.28C0 23.23.792 24 1.771 24h20.451C23.2 24 24 23.23 24 22.278V1.722C24 .77 23.2 0 22.222 0z" />
      </svg>
    ),
  },
  {
    href: "https://github.com/yourusername",
    label: "GitHub",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          d="M12 2C6.477 2 2 6.486 2 12.018c0 4.428 2.865 8.186 6.839 9.504.5.092.682-.217.682-.483 
          0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608
          1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.911.832.092-.647.35-1.089.636-1.34-2.221-.252-4.555-1.112-4.555-4.951
          0-1.093.39-1.987 1.029-2.687-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.511 9.511 0 0 1 12 6.844a9.58 9.58 0 0 1 2.504.336c1.909-1.294
          2.748-1.025 2.748-1.025.546 1.378.203 2.397.1 2.65.64.7 1.028 1.594 1.028 2.687 0 3.849-2.337 4.697-4.566 4.944.36.31.682.921.682
          1.857 0 1.34-.012 2.422-.012 2.751 0 .268.18.579.687.481C19.137 20.2 22 16.444 22 12.018 22 6.486 17.523 2 12 2z"
        />
      </svg>
    ),
  },
  {
    href: "mailto:your@email.com",
    label: "Email",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const FooterLogo = () => (
  <Image
    src="/logos.svg"
    alt="logo"
    height={100}
    width={100}
    className="xl:w-[180px] h-auto w-[150px] -my-18 md:my-0 transition-transform duration-300 group-hover:scale-105"
    priority
  />
);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fade in, slide up for the entire footer
    if (footerRef.current) {
      gsap.fromTo(
        footerRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        }
      );
    }

    // Animate logo pop-in (scale + fade)
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.8)",
          delay: 0.18,
        }
      );
    }

    // Animate links in with stagger
    if (linksRef.current) {
      const linkEls = linksRef.current.querySelectorAll("a");
      gsap.fromTo(
        linkEls,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          delay: 0.38,
          ease: "power2.out",
        }
      );
    }

    // Animate social icons pop from bottom right with color highlight
    if (iconsRef.current) {
      const iconEls = iconsRef.current.querySelectorAll("a");
      gsap.fromTo(
        iconEls,
        { y: 24, opacity: 0, scale: 0.85 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.16,
          duration: 0.45,
          delay: 0.65,
          ease: "back.out(1.6)",
        }
      );
    }
  }, []);

  return (
    <footer className="w-full bg-[#131313] bg-opacity-95 text-white shadow-xl border-t border-[#29292b]">
      <div
        ref={footerRef}
        className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-10 md:py-0 md:px-8 transition-all"
      >
        {/* Logo */}
        <div
          ref={logoRef}
          className="mb-4 md:mb-0 flex flex-col items-center md:items-start group"
        >
          <FooterLogo />
        </div>
        {/* Links */}
        <nav>
          <ul
            ref={linksRef}
            className="flex flex-col gap-3 md:flex-row lg:gap-6 items-center xl:mr-15 md:mr-10"
          >
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-sm hover:text-[#FF6933] hover:underline transition-all duration-200 ${rubik.className} relative`}
                  tabIndex={0}
                >
                  <span className="relative z-10">{link.label}</span>
                  {/* modern animated underline on hover */}
                  <span
                    className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-gradient-to-r from-[#FF6933] to-[#ffd6c0] transition-all duration-300 group/link-hover:w-full"
                    aria-hidden="true"
                  ></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Social icons */}
        <div
          ref={iconsRef}
          className="mt-4 md:mt-0 flex flex-row gap-5 items-center"
        >
          {socialLinks.map((iconLink) => (
            <a
              href={iconLink.href}
              key={iconLink.label}
              target={
                iconLink.href.startsWith("http") ? "_blank" : undefined
              }
              rel={
                iconLink.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={iconLink.label}
              className="group transition-all duration-200 hover:text-[#FF6933] focus-visible:text-[#FF6933] outline-none"
              tabIndex={0}
            >
              <span
                className="inline-block group-hover:scale-110 group-focus:scale-110 transition-transform duration-200"
                aria-hidden="true"
              >
                {iconLink.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
      {/* Copyright */}
      <div className="text-center text-xs text-gray-400 py-4 border-t border-gray-800 tracking-wide select-none animate-fadeInUp">
        &copy; {new Date().getFullYear()} Shehroz. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;