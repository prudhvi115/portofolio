import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import resumePdf from '../assets/Resume.pdf';

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 relative bg-slate-900/35 border-y border-slate-800/60">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Curriculum Vitae
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            My Resume
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="pro-card rounded-2xl p-7 md:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-blue-500/40 transition-colors"
        >
          <div className="flex items-center gap-5 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
              <FileText className="text-blue-400" size={30} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-jakarta text-white mb-1">
                Pogaku_Prudhvi_Resume.pdf
              </h3>
              <p className="text-sm text-slate-400">Updated: December 2026 &bull; PDF Document</p>
            </div>
          </div>

          <a
            href={resumePdf}
            download="Prudhvi_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-md shadow-blue-950/50 whitespace-nowrap"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeSection;
