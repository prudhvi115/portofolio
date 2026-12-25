import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-jakarta font-bold text-white tracking-tight">
              Pogaku <span className="text-blue-400">Prudhvi</span>
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Software Developer &bull; Hyderabad, India
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/prudhvi115"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/prudhvipogaku1902"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:pogakuprudhvi455@gmail.com"
              aria-label="Email"
              className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/60 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Pogaku Prudhvi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
