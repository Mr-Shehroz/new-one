'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full min-h-screen py-24 px-2 bg-gradient-to-b from-[#181823] via-[#1A1A1A] to-[#181823] flex items-center justify-center relative">
      {/* Radial background highlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 30%, #FF693330 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-2xl rounded-3xl overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#1f212d 70%,#211c1f 100%)",
          border: "1.5px solid #272634",
        }}
      >
        {/* LEFT: Contact Info Card - Floating Glass Tile */}
        <div className="relative flex items-center justify-center p-0 lg:p-0 bg-[#19192100]">
          <div className="relative w-full h-full flex flex-col justify-center items-center p-10">
            {/* Large floating card with glass effect */}
            <div className="relative z-10 bg-[#181821ee] border border-[#24243a] rounded-2xl shadow-2xl px-10 py-10 flex flex-col items-center justify-center backdrop-blur-lg"
              style={{
                boxShadow: '0 0 52px 0 #FF693344, 0 6px 40px 0 #1818ff17',
                minWidth: '320px'
              }}
            >
              <div className="animate-float-bounce absolute -top-8 left-1/2 -translate-x-1/2 z-0">
                {/* Decorative Icon above the card */}
                <svg width={72} height={72} viewBox="0 0 72 72" fill="none">
                  <circle
                    cx="36"
                    cy="36"
                    r="28"
                    fill="#FF6933"
                    fillOpacity={0.13}
                  />
                  <circle
                    cx="36"
                    cy="36"
                    r="16"
                    fill="#FF6933"
                    fillOpacity={0.09}
                  />
                  <circle
                    cx="36"
                    cy="36"
                    r="8"
                    fill="#FF6933"
                    fillOpacity={0.18}
                  />
                </svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-white text-center tracking-wide z-10">
                Let’s Connect
              </h2>
              <p className="text-[#FF6933] text-lg font-semibold opacity-95 mb-2 z-10 text-center">
                Direct Contact Information
              </p>
              <p className="text-gray-300 text-base opacity-80 mb-5 text-center z-10 max-w-xs">
                I’m always open to opportunities, collaborations, or just a friendly hello.
              </p>
              <div className="flex flex-col gap-8 z-10 w-full max-w-[320px]">
                {/* Contact ITEM */}
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-4 hover:bg-[#23232c] transition px-3 py-2 rounded-lg group"
                >
                  <div className="rounded-full p-3 bg-[#FF693322] group-hover:bg-[#FF693366] shadow-md transition">
                    {/* Phone icon */}
                    <svg className="w-6 h-6 text-[#FF6933]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h1.6a1 1 0 0 1 .97.757l1.19 4.763a1 1 0 0 1-.23.955l-1.22 1.221c1.17 2.327 3.116 4.272 5.443 5.443l1.221-1.22a1 1 0 0 1 .954-.232l4.764 1.19a1 1 0 0 1 .757.969V19a2 2 0 0 1-2 2h-1a16 16 0 0 1-10-10v0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white opacity-80">Phone</span>
                    <span className="block leading-tight text-[#FF6933] font-mono">+1 (234) 567-890</span>
                  </div>
                </a>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 hover:bg-[#23232c] transition px-3 py-2 rounded-lg group"
                >
                  <div className="rounded-full p-3 bg-[#FF693322] group-hover:bg-[#FF693366] shadow-md transition">
                    {/* Github icon */}
                    <svg className="w-6 h-6 text-[#FF6933]" fill="currentColor" viewBox="0 0 24 24">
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
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white opacity-80">GitHub</span>
                    <span className="block leading-tight text-[#FF6933] font-mono break-all">github.com/yourusername</span>
                  </div>
                </a>
                <a
                  href="mailto:your@email.com"
                  className="flex items-center gap-4 hover:bg-[#23232c] transition px-3 py-2 rounded-lg group"
                >
                  <div className="rounded-full p-3 bg-[#FF693322] group-hover:bg-[#FF693366] shadow-md transition">
                    {/* Email icon */}
                    <svg className="w-6 h-6 text-[#FF6933]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 12L12 15m0 0l-4-3m4 3V6m8 6a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white opacity-80">Email</span>
                    <span className="block leading-tight text-[#FF6933] font-mono break-all">your@email.com</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* RIGHT: Form - Neumorphic glass with floating label/inputs */}
        <div className="relative flex items-center justify-center px-0 py-12 sm:p-16 bg-[#181823] z-0 overflow-hidden"
        >
          {/* Decorative blur blobs / lines */}
          <div className="absolute -top-10 left-0 right-0 mx-auto w-4/5 h-32 bg-gradient-to-r from-[#ff693344] via-[#1a1aff1a] to-transparent rounded-full blur-2xl opacity-50 -z-0"></div>
          <div className="relative w-full max-w-lg z-10">
            <div className="mb-8 px-2 text-center">
              <h3 className="text-4xl font-extrabold mb-1 text-white tracking-tight">
                <span className="text-[#FF6933]">Say Hello</span>
              </h3>
              <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-[#FF6933] via-[#FFBA33] to-[#FF6933] mb-3"></div>
              <p className="text-white opacity-70 text-lg max-w-md mx-auto">
                Fill out the quick form—your message lands straight in my inbox.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-7 bg-[#15171e80] border border-[#272634] rounded-2xl shadow-xl px-8 py-8 backdrop-blur-lg"
            >
              <div className="relative">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="peer w-full px-4 py-3 bg-transparent border-b-2 border-gray-700 focus:border-[#FF6933] text-white focus:outline-none placeholder-transparent transition"
                  placeholder="Full name"
                  autoComplete="name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-3 top-1.5 text-sm text-gray-400 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FF6933] peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base"
                >
                  Full Name
                </label>
              </div>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="peer w-full px-4 py-3 bg-transparent border-b-2 border-gray-700 focus:border-[#FF6933] text-white focus:outline-none placeholder-transparent transition"
                  placeholder="Email"
                  autoComplete="email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-3 top-1.5 text-sm text-gray-400 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FF6933] peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base"
                >
                  Email Address
                </label>
              </div>
              <div className="relative">
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="peer w-full px-4 py-3 bg-transparent border-b-2 border-gray-700 focus:border-[#FF6933] text-white focus:outline-none placeholder-transparent transition"
                  placeholder="Subject"
                />
                <label
                  htmlFor="subject"
                  className="absolute left-3 top-1.5 text-sm text-gray-400 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FF6933] peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base"
                >
                  Subject
                </label>
              </div>
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="peer w-full px-4 py-3 pt-6 bg-transparent border-b-2 border-gray-700 focus:border-[#FF6933] text-white focus:outline-none placeholder-transparent transition resize-none"
                  placeholder="Your message"
                />
                <label
                  htmlFor="message"
                  className="absolute left-3 top-2 text-sm text-gray-400 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#FF6933] peer-placeholder-shown:top-6 peer-placeholder-shown:text-base"
                >
                  Message
                </label>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-4 rounded-lg font-bold text-lg shadow transition
                  flex items-center justify-center gap-2 focus:outline-none ${
                    isSubmitting
                      ? 'bg-[#FF6933] bg-opacity-70 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#FF6933] via-[#FFBA33] to-[#FF6933] hover:from-[#FF824f] hover:via-[#FFD699] hover:to-[#FF824f]'
                  }`}
              >
                <span>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <svg className={`w-5 h-5 ${isSubmitting ? "animate-spin" : ""}`} fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 12a10 10 0 11-20 0 10 10 0 0120 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                </svg>
              </button>
              {submitStatus === 'success' && (
                <div className="py-2">
                  <p className="text-green-400 text-center">Message sent successfully!</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="py-2">
                  <p className="text-red-400 text-center">
                    Something went wrong. Please try again!
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Decorative floating shapes */}
      <div className="pointer-events-none absolute right-[4vw] top-[15%] hidden lg:block opacity-70">
        <svg width={90} height={220} fill="none" viewBox="0 0 90 220">
          <ellipse cx="48" cy="120" rx="24" ry="70" fill="#ff693340" />
        </svg>
      </div>
      <div className="pointer-events-none absolute left-[2vw] bottom-[4%] hidden lg:block opacity-50">
        <svg width={110} height={150} fill="none" viewBox="0 0 110 150">
          <ellipse cx="64" cy="90" rx="24" ry="40" fill="#ffba3340" />
        </svg>
      </div>
    </section>
  );
}