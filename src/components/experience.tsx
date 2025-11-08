'use client'

const workExperienceData = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    description: "Leading development of enterprise web applications and automation systems",
    achievements: [
      "Architected and deployed 5+ scalable web applications",
      "Reduced operational costs by 40% through automation",
      "Mentored team of 3 junior developers"
    ]
  },
  {
    id: 2,
    title: "Full-Stack Developer",
    company: "Digital Solutions Ltd.",
    period: "2020 - 2022",
    description: "Developed full-stack web applications and RESTful APIs",
    achievements: [
      "Built 10+ client projects from scratch",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Improved application performance by 45%"
    ]
  },
  {
    id: 3,
    title: "Software Engineer",
    company: "Innovatech Solutions",
    period: "2018 - 2020",
    description: "Collaborated on complex software projects and supported product releases",
    achievements: [
      "Designed and implemented microservices for legacy modernization",
      "Wrote automated tests increasing coverage to 85%",
      "Key contributor in 3 major product launches"
    ]
  },
  {
    id: 4,
    title: "Web Developer (Intern)",
    company: "BrightWeb Agency",
    period: "2017 - 2018",
    description: "Assisted in front-end development and cross-browser testing for client projects",
    achievements: [
      "Built accessible and mobile-friendly landing pages",
      "Streamlined workflow by introducing component-based patterns",
      "Recognized for outstanding team collaboration"
    ]
  }
];

// Stylish vertical stepper/timeline card layout, but without animation effects
const WorkExperience = () => (
  <section className="w-full py-14 px-4 bg-[#1A1A1A] flex flex-col items-center">
    <div className="text-center mb-12 max-w-7xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold mb-5 text-left sm:text-center">
        <span className="text-white">Work</span>{" "}
        <span className="text-[#FF6933]">Experience</span>
      </h2>
      <p className="text-lg sm:text-xl text-white opacity-70 max-w-2xl mx-auto text-center">
        My professional journey and achievements
      </p>
    </div>

    <div className="w-full flex flex-col items-center 2xl:max-w-[52vw] xl:max-w-[70vw] lg:max-w-full md:max-w-[84vw] max-w-[90vw] mx-auto relative">
      {/* Vertical line for stepper style */}
      <div className="absolute left-7 top-0 h-full w-1 bg-gradient-to-b from-[#FF6933] via-[#222] to-[#222] rounded-full opacity-60 z-0 hidden sm:block" />
      <ol className="relative w-full flex flex-col gap-10 z-10">
        {workExperienceData.map((experience, idx) => (
          <li key={experience.id} className="flex items-start relative">
            {/* Stepper circle */}
            <span
              className={`hidden sm:flex flex-shrink-0 items-center justify-center w-9 h-9 rounded-full border-4 ${
                idx === 0
                  ? "bg-[#FF6933] border-[#FF692333] shadow-lg animate-pulse"
                  : "bg-[#222] border-[#FF6933]"
              } absolute -left-14 top-6`}
              aria-hidden
            >
              {idx === 0 ? (
                <svg width="20" height="20" fill="white" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" /></svg>
              ) : (
                <svg width="16" height="16" fill="#FF6933" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5" /></svg>
              )}
            </span>
            {/* Card */}
            <div className="w-full bg-black border border-[#222] shadow-xl rounded-2xl py-8 px-8 sm:px-10 relative ml-0 sm:ml-8">
              {/* Highlight badge */}
              {idx === 0 && (
                <span className="inline-block px-4 py-1 mb-4 bg-[#FF6933] bg-opacity-90 text-xs font-bold text-white rounded-full shadow-md tracking-wider">
                  CURRENT
                </span>
              )}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3 gap-2">
                <div>
                  <h3 className="text-2xl sm:text-2xl font-semibold text-white mb-0">
                    {experience.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-400 mt-1">
                    <span className="mr-2">🏢</span>
                    {experience.company}
                  </div>
                </div>
                <div className="text-[#FF6933] text-sm font-medium flex items-center mt-2 sm:mt-0">
                  <span className="mr-1">📅</span>
                  {experience.period}
                </div>
              </div>
              <p className="text-white opacity-80 mb-4 leading-relaxed">
                {experience.description}
              </p>
              <ul className="text-white opacity-90 space-y-2">
                {experience.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-[#FF6933] mr-2 text-lg mt-[2px]">★</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default WorkExperience;