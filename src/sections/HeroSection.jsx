import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';
import resumePdf from '../assets/Resume.pdf';
import profilePhoto from '../assets/profile.jpg';

const HeroSection = () => {
  const roleText = 'Software Developer';
  const [displayRole, setDisplayRole] = useState('');

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < roleText.length) {
        setDisplayRole(roleText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 65);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-16">
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-indigo-600/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Left: Intro Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="md:col-span-7 text-center md:text-left order-2 md:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-300 text-xs sm:text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Open to Software Developer Opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-jakarta font-extrabold text-white tracking-tight leading-tight mb-4">
              Hi, I&apos;m <span className="text-blue-400">Pogaku Prudhvi</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-jakarta font-semibold text-slate-300 mb-5 h-8">
              {displayRole}
              <span className="inline-block w-0.5 h-6 bg-blue-400 ml-1 align-middle animate-pulse"></span>
            </h2>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
              Final-year B.Tech Electronics and Communication Engineering student passionate about building clean, responsive web applications and turning data into actionable insights.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-9">
              <Link
                to="projects"
                smooth={true}
                offset={-80}
                duration={500}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors cursor-pointer shadow-md shadow-blue-950/50"
              >
                View Projects
                <ArrowRight size={16} />
              </Link>
              <a
                href={resumePdf}
                download="Prudhvi_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900/80 border border-slate-700 hover:border-blue-500/70 text-slate-200 hover:text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Download size={16} />
                Download Resume
              </a>
              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={500}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700/80 hover:bg-slate-800/70 text-slate-300 hover:text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Contact Me
              </Link>
            </div>

            <div className="flex justify-center md:justify-start items-center gap-4">
              <a
                href="https://github.com/prudhvi115"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Github size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/prudhvipogaku1902"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin size={19} />
              </a>
              <a
                href="mailto:pogakuprudhvi455@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Mail size={19} />
              </a>
            </div>
          </motion.div>

          {/* Right: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5 flex justify-center order-1 md:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-transparent blur-xl"></div>
              <div className="relative w-64 sm:w-72 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden bg-[#0f172a] border border-slate-700/80 shadow-2xl shadow-black/50 ring-1 ring-white/5">
                <img
                  src={profilePhoto}
                  alt="Pogaku Prudhvi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
