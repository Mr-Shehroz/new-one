"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const btnColor = "#FF6933"; // The button color (from your Header context)

const Hero = () => {
  // Animation refs
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the whole hero container softly in
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.05 }
      );
    }

    // Animate heading in with nice split (top and bottom)
    if (headingRef.current) {
      const spans = headingRef.current.querySelectorAll("span");
      gsap.fromTo(
        spans,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: "power4.out",
          delay: 0.25,
        }
      );
    }

    // Subtitle: fade in and slight up movement
    if (subheadRef.current) {
      gsap.fromTo(
        subheadRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.7 }
      );
    }

    // Buttons: pop in one by one
    if (buttonsRef.current) {
      const btns = buttonsRef.current.querySelectorAll("button");
      gsap.fromTo(
        btns,
        { scale: 0.85, opacity: 0, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.18,
          ease: "back.out(1.7)",
          delay: 1.05,
        }
      );
    }
  }, []);

  return (
    <section className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Background Video with 50% opacity */}
      <video
        className="absolute inset-0 w-full min-h-screen object-cover"
        style={{
          opacity: 0.15,
          zIndex: 0,
        }}
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      ></video>

      {/* Foreground: Centered Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 2xl:max-w-[35%] xl:max-w-[50%] lg:max-w-[60%] md:max-w-[70%]"
        ref={sectionRef}
      >
        {/* Heading with two colors */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl 2xl:text-8xl font-bold mb-6 select-none flex flex-col justify-center items-center"
          ref={headingRef}
        >
          <span className="text-white block">Full-Stack Developer &</span>
          <span style={{ color: btnColor }} className="block">
            Automation Specialist
            <span className="hidden sm:inline">.</span>
          </span>
        </h1>
        {/* Sub Heading */}
        <p
          className="lg:text-lg 2xl:text-xl text-white mb-8 max-w-2xl opacity-50"
          ref={subheadRef}
        >
          Building scalable web applications and intelligent automation
          solutions that drive business growth and efficiency
        </p>
        {/* Two Buttons in one row */}
        <div
          className="flex md:flex-row flex-col gap-4"
          ref={buttonsRef}
        >
          <button
            className="px-8 py-2 2xl:text-[14px] text-[12px] rounded-lg font-semibold text-white flex flex-row-reverse items-center gap-2 transition-colors duration-200 bg-[#FF6933] border border-[#FF6933] hover:bg-transparent hover:text-[#FF6933]"
          >
            {/* Briefcase Icon for "View My Work" */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <line
                x1="8"
                y1="12"
                x2="16"
                y2="12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <polyline
                points="12,8 16,12 12,16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            View My Work
          </button>
          <button
            className="px-8 py-2 2xl:text-[14px] text-[12px] rounded-lg font-semibold border transition-colors duration-200 text-[#FF6933] bg-transparent flex flex-row-reverse items-center gap-2 border-[#FF6933] hover:bg-[#FF6933] hover:text-white"
            style={{ borderColor: btnColor }}
          >
            {/* Download Icon for "Download CV" */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                d="M12 4v12m0 0l-5-5m5 5l5-5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="4"
                y="18"
                width="16"
                height="2"
                rx="1"
                fill="currentColor"
              />
            </svg>
            Download CV
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
