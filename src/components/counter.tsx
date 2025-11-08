'use client'
import { useRef } from "react";
import CountUp from "react-countup";

const statsData = [
  {
    id: 1,
    number: 50,
    suffix: "+",
    label: "Projects Completed",
    glowColor: "#FF6933"
  },
  {
    id: 2,
    number: 30,
    suffix: "+",
    label: "Happy Clients",
    glowColor: "#FF6933"
  },
  {
    id: 3,
    number: 5,
    suffix: "+",
    label: "Years Experience",
    glowColor: "#FF6933"
  },
  {
    id: 4,
    number: 100,
    suffix: "+",
    label: "Processes Automated",
    glowColor: "#FF6933"
  }
];

const Counter = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="w-full py-12 px-4 bg-[#1A1A1A] flex flex-col items-center">
      <div className="text-center mb-10 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-left sm:text-center">
          <span className="text-white">My</span>{" "}
          <span className="text-[#FF6933]">Achievements</span>
        </h2>
        <p className="text-lg sm:text-xl text-white opacity-70 max-w-2xl mx-auto text-center">
          Key metrics that reflect my impact and experience
        </p>
      </div>

      <div 
        ref={containerRef}
        className="w-full max-w-7xl grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {statsData.map((stat) => (
          <div
            key={stat.id}
            className="bg-[#000] rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              boxShadow: `0 0 20px ${stat.glowColor}40`,
              border: `1px solid ${stat.glowColor}20`
            }}
          >
            <div 
              className="text-4xl sm:text-5xl font-bold text-[#FF6933] mb-2"
              style={{ textShadow: `0 0 10px ${stat.glowColor}80` }}
            >
              <CountUp
                end={stat.number}
                duration={2}
                suffix={stat.suffix}
                enableScrollSpy={true}
                scrollSpyDelay={100}
              />
            </div>
            <div className="text-sm sm:text-base text-white opacity-80">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Counter;