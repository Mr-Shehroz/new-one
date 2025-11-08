import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projectsData = [
  {
    id: 1,
    category: "Web3 Development",
    title: "Blockchain Analytics Platform",
    description: "Real-time analytics dashboard for blockchain transactions",
    technologies: ["React", "Node.js", "Web3.js"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 2,
    category: "Process Automation",
    title: "Automation Dashboard",
    description: "Enterprise workflow automation system",
    technologies: ["Python", "FastAPI", "React"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 3,
    category: "UI/UX Design",
    title: "Modern Portfolio Website",
    description: "Personal portfolio with animated UI and smooth transitions.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 4,
    category: "Cloud & DevOps",
    title: "CI/CD Pipeline Automation",
    description: "Automated deployment pipeline using GitHub Actions and Docker.",
    technologies: ["GitHub Actions", "Docker", "AWS"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 5,
    category: "Full Stack",
    title: "E-Commerce Platform",
    description: "A scalable and secure e-commerce solution supporting online payments.",
    technologies: ["React", "Node.js", "Stripe", "MongoDB"],
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 6,
    category: "Automation",
    title: "Web Scraping Suite",
    description: "Automated tool for extracting data from multiple web sources.",
    technologies: ["Python", "Playwright", "Pandas"],
    image: "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 7,
    category: "Mobile Development",
    title: "Cross-platform Task Manager",
    description: "Productivity app for tracking TODOs on both Android and iOS.",
    technologies: ["React Native", "Expo", "Firebase"],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 8,
    category: "Backend Systems",
    title: "Realtime Notification Service",
    description: "Backend system to push updates and notifications to users instantly.",
    technologies: ["Node.js", "WebSockets", "Redis"],
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    codeUrl: "#",
    demoUrl: "#",
  },
];

const Projects = () => {
  return (
    <section className="w-full py-12 px-4 bg-[#1A1A1A] flex flex-col items-center">
      <div className="text-center mb-10 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-left sm:text-center">
          <span className="text-white">My Projects</span>{" "}
          <span className="text-[#FF6933]">Highlight</span>
        </h2>
        <p className="text-lg sm:text-xl text-white opacity-70 max-w-2xl mx-auto text-center">
          A showcase of my recent work and achievements
        </p>
      </div>
      <div
        className="
          w-full max-w-7xl
          grid gap-x-8 gap-y-8
          grid-cols-1
          sm:grid-cols-2
        "
      >
        {projectsData.map((project) => (
          <div
            key={project.id}
            className={
              "bg-[#121212] rounded-xl shadow-lg overflow-hidden w-full " +
              "transition-transform duration-200 hover:scale-[1.02]"
            }
            style={{ minHeight: "400px", maxWidth: "600px" }}
          >
            {/* Project Image */}
            <div className="relative h-48 sm:h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Project Content */}
            <div className="p-6">
              <div className="mb-2">
                <span className="text-[#FF6933] text-sm font-medium">
                  {project.category}
                </span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                {project.title}
              </h3>
              
              <p className="text-sm sm:text-base text-white opacity-80 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-[#23232c] text-white text-xs sm:text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <a
                  href={project.codeUrl}
                  className="flex items-center gap-2 bg-[#23232c] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#33333c] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub size={16} />
                  Code
                </a>
                <a
                  href={project.demoUrl}
                  className="flex items-center gap-2 bg-[#FF6933] text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#ff8a5a] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaExternalLinkAlt size={16} />
                  Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;