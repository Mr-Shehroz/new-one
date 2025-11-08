import {
  FaCode,
  FaPaintBrush,
  FaServer,
  FaMobileAlt,
  FaRobot,
} from "react-icons/fa";

// Extended services data with more cards
const servicesData = [
  {
    icon: <FaCode size={32} className="text-[#FF6933]" />,
    title: "Web Development",
    description: "Custom web applications built with modern frameworks and best practices",
    features: [
      "React/Next.js",
      "TypeScript",
      "Responsive Design",
      "SEO Optimized",
    ],
  },
  {
    icon: <FaPaintBrush size={32} className="text-[#FF6933]" />,
    title: "UI/UX Design",
    description: "Modern, user-friendly, and accessible interfaces for web & mobile",
    features: [
      "Figma/Sketch",
      "Prototyping",
      "Design Systems",
      "Accessibility",
    ],
  },
  {
    icon: <FaRobot size={32} className="text-[#FF6933]" />,
    title: "Process Automation",
    description: "Intelligent automation solutions to streamline your business operations",
    features: [
      "Python Scripts",
      "RPA Solutions",
      "API Integration",
      "Workflow Optimization",
    ],
  },
  {
    icon: <FaServer size={32} className="text-[#FF6933]" />,
    title: "Backend Development",
    description: "Scalable server-side applications and robust API development",
    features: [
      "Node.js/Python",
      "Database Design",
      "REST/GraphQL APIs",
      "Cloud Integration",
    ],
  },
  {
    icon: <FaMobileAlt size={32} className="text-[#FF6933]" />, // Icon retained for visual variety
    title: "Full Stack Solutions",
    description: "End-to-end solutions handling both frontend and backend, ensuring seamless user experience and maintainable architecture.",
    features: [
      "Frontend & Backend Integration",
      "Authentication & Authorization",
      "Full Lifecycle Ownership",
      "Performance & Security Best Practices",
    ],
  },
  {
    icon: <FaServer size={32} className="text-[#FF6933] rotate-180" />,
    title: "Cloud & DevOps",
    description: "Deploy, monitor, and scale infrastructure efficiently in the cloud",
    features: [
      "AWS, Azure, Vercel",
      "CI/CD Integration",
      "Docker & Containers",
      "Monitoring & Logging",
    ],
  },
];

const bulletColor = "#61dafb"; // Example: a blue shade (React blue)

const Services = () => {
  return (
    <section className="w-full py-12 px-4 bg-[#1A1A1A] flex flex-col items-center">
      <div className="text-center mb-10 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
          <span className="text-white">Services I</span>{" "}
          <span className="text-[#FF6933]">Offer</span>
        </h2>
        <p className="text-lg sm:text-xl text-white opacity-70 max-w-2xl mx-auto text-center">
          Comprehensive development and automation services tailored to your needs
        </p>
      </div>
      <div
        className="
          w-full max-w-7xl
          grid gap-x-6 gap-y-6
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {servicesData.map((service, idx) => (
          <div
            key={service.title}
            className={
              "bg-[#121212] rounded-xl shadow-lg flex flex-col p-6 sm:p-8 w-full " +
              "transition-transform duration-200 hover:scale-[1.02]"
            }
            style={{ minHeight: "360px", minWidth: "270px", maxWidth: "400px" }}
          >
            <div className="mb-6 flex-shrink-0 flex items-center justify-start">
              <div className="bg-[#23232c] rounded-lg p-3">
                {service.icon}
              </div>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 text-left">
              {service.title}
            </h3>
            <p className="text-sm sm:text-base text-white opacity-80 mb-6 text-left leading-relaxed">
              {service.description}
            </p>
            <ul className="text-left w-full text-white text-sm sm:text-base opacity-85 space-y-2">
              {service.features.map((feature, i) => (
                <li
                  className="mb-1 flex items-start gap-2"
                  key={i}
                >
                  <span
                    style={{
                      display: "inline-block",
                      width: "0.6em",
                      height: "0.6em",
                      marginTop: "0.5em",
                      borderRadius: "0.5em",
                      background: bulletColor,
                      minWidth: "0.6em",
                    }}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;