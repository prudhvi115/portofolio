import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Layout, BarChart3, Sparkles, Factory } from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Developer Portfolio Website',
      description:
        'Modern responsive personal developer portfolio showcasing projects, internships, certifications, and resume with clean UI and smooth animations.',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      github: '#',
      live: '#',
      icon: <Layout size={40} className="text-blue-400" />,
      headerBg: 'from-blue-600/15 via-slate-900 to-slate-900',
    },
    {
      title: 'Data Analytics Dashboard',
      description:
        'Interactive Tableau/Power BI dashboard for extracting business insights and advanced data visualization.',
      tech: ['Tableau', 'Power BI', 'SQL', 'Python'],
      github: '#',
      live: 'https://public.tableau.com/app/profile/pogaku.prudhvi/viz/dashboard_17791025645860/Dashboard1?publish=yes',
      icon: <BarChart3 size={40} className="text-indigo-400" />,
      headerBg: 'from-indigo-600/15 via-slate-900 to-slate-900',
    },
    {
      title: 'Asthralearn',
      description: 'Modern AI-powered educational platform.',
      tech: ['React.js', 'AI', 'Vercel'],
      github: '#',
      live: 'https://ai-platform-olive-xi.vercel.app',
      icon: <Sparkles size={40} className="text-sky-400" />,
      headerBg: 'from-sky-600/15 via-slate-900 to-slate-900',
    },
    {
      title: 'Nexgile – FactoryIQ',
      description:
        'Manufacturing excellence web platform built for unified operational control with a modern authenticated interface.',
      tech: ['React.js', 'Vite', 'Vercel'],
      github: '#',
      live: 'https://nexgile-nine.vercel.app/',
      icon: <Factory size={40} className="text-emerald-400" />,
      headerBg: 'from-emerald-600/15 via-slate-900 to-slate-900',
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((project, index) => {
            const hasGithub = project.github && project.github !== '#';
            const hasLive = project.live && project.live !== '#';

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="pro-card rounded-2xl overflow-hidden flex flex-col hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div
                  className={`h-40 bg-gradient-to-br ${project.headerBg} border-b border-slate-800/80 flex items-center justify-center`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {project.icon}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold font-jakarta text-white mb-2.5 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                    {hasGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                    {hasLive ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : (
                      !hasGithub && (
                        <span className="text-xs font-medium text-slate-500">
                          Current Website
                        </span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
