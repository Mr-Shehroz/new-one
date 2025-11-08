'use client'
import { useEffect, useRef } from "react";
import gsap from "gsap";

const skillsData = [
  {
    title: "Frontend",
    technologies: [
      { name: "React.js", percent: 94 },
      { name: "Next.js", percent: 90 },
      { name: "TypeScript", percent: 85 },
      { name: "Tailwind CSS", percent: 92 },
      { name: "Redux", percent: 82 },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", percent: 91 },
      { name: "Express.js", percent: 89 },
      { name: "PostgreSQL", percent: 80 },
      { name: "MongoDB", percent: 75 },
      { name: "REST / GraphQL", percent: 86 },
    ],
  },
  {
    title: "Automation",
    technologies: [
      { name: "Python", percent: 90 },
      { name: "Selenium", percent: 85 },
      { name: "Playwright", percent: 80 },
      { name: "Web Scraping", percent: 88 },
      { name: "RPA Tools", percent: 78 },
    ],
  },
  {
    title: "Cloud",
    technologies: [
      { name: "AWS", percent: 82 },
      { name: "Azure", percent: 70 },
      { name: "Vercel", percent: 92 },
      { name: "Docker", percent: 80 },
      { name: "CI / CD", percent: 83 },
    ],
  },
  {
    title: "DevOps",
    technologies: [
      { name: "Git", percent: 95 },
      { name: "GitHub Actions", percent: 80 },
      { name: "Shell Scripting", percent: 75 },
      { name: "Monitoring", percent: 72 },
      { name: "Linux", percent: 85 },
    ],
  },
  {
    title: "UI/UX",
    technologies: [
      { name: "Figma", percent: 74 },
      { name: "Storybook", percent: 81 },
      { name: "Design System", percent: 78 },
      { name: "Accessibility", percent: 77 },
      { name: "CSS Animation", percent: 95 },
    ],
  },
];

// Updated progress bar color and animation
const ProgressBar = ({
  percent,
  idx,
}: {
  percent: number;
  idx: number;
}) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      barRef.current,
      { width: 0 },
      {
        width: `${percent}%`,
        duration: 1.1,
        delay: idx * 0.15,
        ease: "power2.out",
      }
    );
  }, [percent, idx]);

  return (
    <div className="w-full h-3 bg-[#23213c] rounded-full mt-2 mb-4 overflow-hidden">
      <div
        ref={barRef}
        className="h-3 rounded-full transition-all duration-500"
        style={{
          background:
            "linear-gradient(90deg, #2E73FA 50%, #4FEA8C 100%)",
          // different, vibrant progress bar color
        }}
      ></div>
    </div>
  );
};

const Skills = () => {
  // Create array of refs for each card
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (cardRefs.current.length) {
      gsap.set(cardRefs.current, { opacity: 0, y: 42, scale: 0.96 });
      gsap.to(cardRefs.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.18,
        duration: 1.1,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }, []);

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-[#111C22] via-[#181931] to-[#29243a] transition-colors duration-700">
      <div className="text-center mb-14">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          <span className="text-white">Technical</span>{" "}
          <span className="text-[#FF6933]">Skills</span>
        </h2>
        <p className="text-lg sm:text-xl text-white opacity-50 max-w-2xl mx-auto">
          Professional skillset and expertise spectrum: from pixel‑perfect UIs to powerful backends and automation pipelines.
        </p>
      </div>

      {/* Card Grid: 2 cols md+, vertical scroll on xs, extra spacing and new shape */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 place-items-center">
        {skillsData.map((category, cardIdx) => (
          <div
            key={category.title}
            ref={el => (cardRefs.current[cardIdx] = el)}
            className={`group relative bg-gradient-to-br from-[#2a2e44] to-[#17273C] border border-[#38385B] rounded-3xl shadow-xl shadow-[#12133133] transition-transform duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer overflow-hidden`}
            style={{
              minWidth: "290px",
              maxWidth: "400px",
              width: "100%",
            }}
          >
            {/* Animated Decorative Element */}
            <div className="absolute opacity-10 pointer-events-none -top-10 -right-10 w-32 h-32 rounded-full bg-[#2E73FA] blur-2xl group-hover:blur-lg group-hover:scale-110 transition-all duration-300"></div>
            <div className="absolute opacity-10 pointer-events-none -bottom-6 left-4 w-24 h-24 rounded-full bg-[#4FEA8C] blur-2xl group-hover:blur-md group-hover:scale-105 transition-all duration-300"></div>

            <div className="relative z-10 p-7 sm:p-9">
              {/* Changed section title color */}
              <h3 className="text-xl sm:text-2xl font-semibold mb-5 group-hover:text-[#2E73FA] transition-colors duration-200">
                {category.title}
              </h3>
              <ul className="space-y-1">
                {category.technologies.map((tech, techIdx) => (
                  <li
                    className="mb-1 last:mb-0"
                    key={tech.name}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm sm:text-lg">{tech.name}</span>
                      <span className="text-md sm:text-lg font-semibold pl-2 text-[#2E73FA] group-hover:text-[#4FEA8C] transition-colors duration-200">
                        {tech.percent}%
                      </span>
                    </div>
                    <ProgressBar percent={tech.percent} idx={techIdx + 1 + cardIdx * 5} />
                  </li>
                ))}
              </ul>
            </div>
            {/* Card blur hover effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-t from-[#4FEA8C]/30 to-[#2E73FA]/30 pointer-events-none transition-opacity duration-300 rounded-3xl" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;