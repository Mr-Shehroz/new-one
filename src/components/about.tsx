"use client";
import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { gsap } from "gsap";

export default function About() {
  const [showMore, setShowMore] = useState(false);
  const [contentKey, setContentKey] = useState(0); // For triggering animation

  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const h3Ref = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Ref for the additional content
  const moreContentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", delay: 0.1 }
      );
    }
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { x: -90, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.26 }
      );
    }
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, delay: 0.3, duration: 0.95, ease: "power2.out" }
      );
    }
    if (h2Ref.current) {
      gsap.fromTo(
        h2Ref.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.64, ease: "power3.out", delay: 0.45 }
      );
    }
    if (h3Ref.current) {
      gsap.fromTo(
        h3Ref.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", delay: 0.58 }
      );
    }
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 0.8, ease: "back.out(1.7)" }
      );
    }
  }, []);

  // Animate the additional content in and out
  useLayoutEffect(() => {
    if (moreContentRef.current) {
      if (showMore) {
        // Fade in and slide up
        gsap.fromTo(
          moreContentRef.current,
          { opacity: 0, y: 25, pointerEvents: "none" },
          {
            opacity: 1, y: 0, pointerEvents: "auto",
            duration: 0.55, ease: "power2.out",
            delay: 0.09,
          }
        );
      } else {
        // If unmounting, fade out and slide down
        gsap.to(moreContentRef.current, {
          opacity: 0,
          y: 25,
          duration: 0.4,
          ease: "power2.in",
          pointerEvents: "none"
        });
      }
    }
  }, [showMore, contentKey]);

  // When toggling content, increment a key for remounting with animation freshness
  const handleShowMoreToggle = () => {
    setShowMore((prev) => !prev);
    setContentKey((val) => val + 1); // triggers fresh animation on remount
  };

  return (
    <div className="relative bg-[url(/bg.webp)] bg-cover bg-center z-40">
      <section
        ref={sectionRef}
        className="relative w-full flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-10 xl:gap-16 py-10 md:py-16 max-w-[1346px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Left Side: Image */}
        <div className="flex justify-center items-center w-full max-w-full md:max-w-[660px] mb-8 md:mb-0">
          <div
            className="
              group relative
              transition-shadow duration-700
              rounded-xl
            "
          >
            <div
              ref={imgRef}
              className={`
                orbital-image relative
                rounded-xl shadow-xl
                w-[90vw] xs:w-[320px] sm:w-[400px] md:w-[400px] lg:w-[480px] xl:w-[660px]
                h-auto
                group outline-none focus:ring-2 ring-[#FF6933]/70
                transition-shadow
                overflow-hidden
              `}
              style={{
                maxWidth: "100%",
                minWidth: "220px",
                minHeight: "180px",
                cursor: "pointer",
                perspective: 1200,
                WebkitTapHighlightColor: "transparent"
              }}
              tabIndex={0}
              onMouseMove={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                el.style.transition = "transform 0.22s cubic-bezier(0.19,1,0.22,1) 0s";
                el.style.transform = `
                  perspective(1200px)
                  rotateY(${x * 20}deg)
                  rotateX(${-y * 20}deg)
                  scale(1.04)
                `;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transition = "transform 0.5s cubic-bezier(0.19,1,0.22,1)";
                el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)";
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transition = "transform 0.35s cubic-bezier(0.19,1,0.22,1) 0s";
              }}
              onTouchMove={(e) => {
                if (e.touches.length === 1) {
                  const el = e.currentTarget as HTMLDivElement;
                  const rect = el.getBoundingClientRect();
                  const touch = e.touches[0];
                  const x = (touch.clientX - rect.left) / rect.width - 0.5;
                  const y = (touch.clientY - rect.top) / rect.height - 0.5;
                  el.style.transition = "transform 0.16s cubic-bezier(0.19,1,0.22,1)";
                  el.style.transform = `
                    perspective(1200px)
                    rotateY(${x * 22}deg)
                    rotateX(${-y * 22}deg)
                    scale(1.04)
                  `;
                }
              }}
              onTouchEnd={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transition = "transform 0.6s cubic-bezier(0.19,1,0.22,1)";
                el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)";
              }}
            >
              <img
                src="/about.jpg"
                alt="Profile"
                className={`
                  w-full h-full object-cover rounded-xl
                  transition-all duration-500
                  group-hover:scale-105 group-hover:shadow-[0_8px_80px_-8px_rgba(255,105,51,0.38)]
                  group-hover:saturate-150 group-hover:brightness-105
                `}
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                  pointerEvents: "none",
                  userSelect: "none"
                }}
                draggable={false}
              />
            </div>
          </div>
        </div>
        {/* Right Side: Text */}
        <div
          ref={textRef}
          className="w-full max-w-full md:max-w-[590px] md:pl-0 flex flex-col justify-center items-start"
        >
          <h2
            ref={h2Ref}
            className="text-2xl xs:text-3xl sm:text-3xl lg:text-5xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-white leading-tighter"
          >
            {"Let's get to know"}
          </h2>
          <h3
            ref={h3Ref}
            className="text-lg xs:text-xl sm:text-2xl lg:text-5xl font-semibold mb-2 text-[#FF6933] leading-tighter"
          >
            about me closer
          </h3>
          {/* Animate the first paragraph always in view */}
          <p className="text-white opacity-50 dark:text-gray-300 mb-4 text-base sm:text-[14px] lg:text-base xl:text-lg transition-all duration-400"
            style={{
              // Fade slightly if the next content is coming in/out for high smoothness
              transition: "opacity 0.4s cubic-bezier(0.47,0,0.75,0.72)"
            }}>
            I'm a passionate full-stack developer and automation specialist with
            over 5 years of experience in building scalable web applications and
            intelligent automation systems. My expertise lies in creating
            efficient, user-friendly solutions that solve real-world problems.
            <br className="hidden xs:block" />
            <br className="hidden xs:block" />
            I specialize in modern web technologies, cloud infrastructure, and
            process automation. Whether it's developing a complex web application
            or automating repetitive tasks, I bring creativity and technical
            excellence to every project.
            {!showMore && <span className="inline">...</span>}
          </p>
          {/* Smoother content coming/going for extra info: only render/mount when shown. */}
          <div style={{ minHeight: "0.1em", width: "100%", position: "relative" }}>
            {showMore && (
              <p
                ref={moreContentRef}
                key={contentKey}
                className="text-white opacity-50 dark:text-gray-300 mb-4 text-base sm:text-lg"
                style={{
                  position: "relative",
                  zIndex: 2,
                  pointerEvents: "auto"
                }}
              >
                With a deep love for solving complex problems, my experience spans
                everything from crafting frontend UI/UX to architecting powerful
                backend systems and streamlining business workflows with automation.
                I thrive in dynamic teams and value continuous learning & improvement.
              </p>
            )}
          </div>
          <button
            ref={buttonRef}
            onClick={handleShowMoreToggle}
            className="mt-2 px-5 py-2 text-sm lg:text-base font-semibold rounded bg-[#FF6933] text-white border border-[#FF6933] hover:bg-transparent hover:text-[#FF6933] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF6933]/60 active:scale-95"
          >
            {showMore ? "Read Less" : "Read More"}
          </button>
        </div>
      </section>
    </div>
  );
}
