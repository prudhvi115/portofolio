import React from 'react';
import { motion } from 'framer-motion';

const SkillsSection = () => {
  const skills = [
    { name: 'HTML', level: 90, barColor: 'bg-blue-500', labelColor: 'text-blue-400' },
    { name: 'CSS', level: 85, barColor: 'bg-sky-500', labelColor: 'text-sky-400' },
    { name: 'JavaScript', level: 80, barColor: 'bg-indigo-500', labelColor: 'text-indigo-400' },
    { name: 'Python', level: 75, barColor: 'bg-blue-500', labelColor: 'text-blue-400' },
    { name: 'SQL', level: 85, barColor: 'bg-emerald-500', labelColor: 'text-emerald-400' },
    { name: 'Tableau', level: 80, barColor: 'bg-indigo-500', labelColor: 'text-indigo-400' },
    { name: 'Power BI', level: 75, barColor: 'bg-amber-500', labelColor: 'text-amber-400' },
  ];

  return (
    <section id="skills" className="py-20 relative bg-slate-900/35 border-y border-slate-800/60">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Core Competencies
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="pro-card p-6 rounded-xl hover:border-blue-500/40 transition-colors"
            >
              <div className="flex justify-between items-center mb-3.5">
                <h3 className={`text-base font-semibold font-jakarta ${skill.labelColor}`}>
                  {skill.name}
                </h3>
                <span className="text-sm font-medium text-slate-300">{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, delay: 0.15 }}
                  className={`h-2 rounded-full ${skill.barColor}`}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
