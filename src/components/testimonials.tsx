'use client'
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const testimonialsData = [
  {
    id: 1,
    rating: 5,
    quote: "Working with this developer was an absolute pleasure. The automation solutions delivered exceeded our expectations and saved us countless hours. The ROI was immediate and substantial. Highly recommended!",
    name: "Sarah Johnson",
    title: "CEO, TechStart Inc.",
    company: "TechStart",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    rating: 5,
    quote: "Outstanding full-stack development skills. The web application was delivered on time, within budget, and the code quality was exceptional. The attention to detail and problem-solving abilities are top-notch.",
    name: "Michael Chen",
    title: "CTO, Digital Ventures",
    company: "Digital Ventures",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    rating: 5,
    quote: "The automation systems implemented transformed our workflow completely. What used to take days now takes minutes. The custom solutions perfectly fit our business needs. Truly a game-changer!",
    name: "Emily Rodriguez",
    title: "Product Manager, InnovateCo",
    company: "InnovateCo",
    avatar: "https://randomuser.me/api/portraits/women/50.jpg"
  },
  {
    id: 4,
    rating: 4,
    quote: "Quick to understand our needs, and delivered robust, scalable solutions. The team's follow-through post-launch was exceptional.",
    name: "Yannick Dupont",
    title: "Lead Engineer, ParisTech",
    company: "ParisTech",
    avatar: "https://randomuser.me/api/portraits/men/77.jpg"
  },
  {
    id: 5,
    rating: 5,
    quote: "The best engineering contractor we've brought on board. Creative, proactive, and always delivers above expectations.",
    name: "Priya Sharma",
    title: "Project Lead, Green Solutions",
    company: "Green Solutions",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 6,
    rating: 5,
    quote: "Every sprint was completed on schedule, communicating challenges clearly and providing actionable solutions. Will hire again.",
    name: "James Miller",
    title: "COO, EverBright Ltd.",
    company: "EverBright",
    avatar: "https://randomuser.me/api/portraits/men/20.jpg"
  },
  {
    id: 7,
    rating: 4,
    quote: "Consistently innovative and reliable. We greatly value the partnership and business impact their automations have brought.",
    name: "Linda Nielson",
    title: "COO, StartUp Scandinavia",
    company: "StartUp Scandinavia",
    avatar: "https://randomuser.me/api/portraits/women/72.jpg"
  }
];

// Fix for refs with TS in map
const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const testimonialRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    // Animate testimonials on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        end: "bottom 10%",
        toggleActions: "play none none reverse"
      }
    });

    testimonialRefs.current.forEach((ref, index) => {
      if (ref) {
        tl.fromTo(
          ref,
          { opacity: 0, y: 40, scale: 0.93 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out", stagger: 0.12 },
          "-=0.28"
        );
      }
    });
  }, []);

  // Responsive layout: 1 col on mobile, 2 on tablet, 3 on desktop, 4 on xl.
  return (
    <section className="w-full py-14 px-2 sm:px-6 bg-gradient-to-b from-[#181823] via-[#1A1A1A] to-[#181823] flex flex-col items-center">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-2 text-center">
          <span className="text-white">What clients </span>
          <span className="text-[#FF6933]">say</span>
        </h2>
        <p className="text-lg sm:text-xl text-white opacity-70 max-w-2xl mx-auto mt-1 text-center">
          Endorsements from startups, enterprises, and global tech leaders
        </p>
      </div>

      <div
        ref={containerRef}
        className="w-full max-w-7xl grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {testimonialsData.map((testimonial, index) => (
          <div
            key={testimonial.id}
            ref={el => { testimonialRefs.current[index] = el; }}
            className="
              bg-gradient-to-br from-[#181823] to-[#23232c]
              border border-[#282830] shadow-2xl rounded-3xl p-7 flex flex-col
              min-h-[375px] relative overflow-hidden
              transition-all duration-300
              hover:scale-[1.03] hover:border-[#FF693350]
              hover:shadow-[0_4px_40px_0_#FF693344]
              group
            "
            style={{
              boxShadow:
                "0 6px 40px 0 rgba(255, 105, 51, 0.07), 0 1.5px 9px 0 #1818ff1a"
            }}
          >
            {/* Decorative floating quote mark */}
            <div className="absolute top-6 left-6 opacity-25 text-[#FF6933] text-7xl font-serif select-none pointer-events-none z-0">
              <span className="block -rotate-6">“</span>
            </div>

            {/* Rating Stars */}
            <div className="flex items-center mb-3 z-10">
              {[...Array(testimonial.rating)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < 4 ? 'text-[#FF6933]' : 'text-[#ffa98c]'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.566-.955L10 0l2.944 5.955 6.566.955-4.755 4.635 1.123 6.545z"
                  />
                </svg>
              ))}
              {testimonial.rating < 5 && (
                // Optional faded gray star for 4-star reviews
                <svg
                  className="w-5 h-5 text-[#ffffff33]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.566-.955L10 0l2.944 5.955 6.566.955-4.755 4.635 1.123 6.545z"
                  />
                </svg>
              )}
            </div>

            {/* Testimonial Quote */}
            <p className="text-white text-md sm:text-lg md:text-base opacity-90 font-medium leading-relaxed relative z-10 mb-5">
              {testimonial.quote}
            </p>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FF693344] to-transparent opacity-80 my-4" />

            {/* Client Info */}
            <div className="flex items-center gap-4 mt-auto z-10">
              {/* Avatar */}
              {testimonial.avatar ?
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-[#FF6933] object-cover shadow-md"
                  loading="lazy"
                />
                :
                <div className="w-12 h-12 rounded-full bg-[#23232c] flex items-center justify-center shadow-md">
                  <span className="text-white font-semibold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              }

              <div>
                <h4 className="text-white font-semibold text-lg leading-tight">{testimonial.name}</h4>
                <p className="text-xs text-gray-400">{testimonial.title}</p>
                <p className="text-xs text-[#FF6933] font-medium mt-0.5">{testimonial.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;