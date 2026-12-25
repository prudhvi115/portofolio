import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Award, Layers } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    {
      title: 'Projects Built',
      value: '10+',
      subtitle: 'Web & Data Solutions',
      icon: <Code2 className="text-blue-400" size={24} />,
    },
    {
      title: 'Certifications',
      value: '10+',
      subtitle: 'Industry & Internship Credentials',
      icon: <Award className="text-indigo-400" size={24} />,
    },
    {
      title: 'Technologies',
      value: '15+',
      subtitle: 'Full Stack & Analytics Tools',
      icon: <Layers className="text-sky-400" size={24} />,
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Introduction
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-8 pro-card p-7 md:p-9 rounded-2xl"
          >
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Hello! I&apos;m <span className="text-white font-semibold">Prudhvi Pogaku</span>, an aspiring <span className="text-white font-semibold">Software Developer</span> and B.Tech Electronics and Communication Engineering student with a strong interest in Full Stack Web Development and Data Analytics.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Currently, I am working as a Software Development Intern at <span className="text-blue-400 font-semibold">KeyCoreX</span>, where I gain hands-on experience in developing web applications, building user interfaces, working with backend technologies, and understanding real-world software development workflows. I work with technologies such as HTML, CSS, JavaScript, React (TSX), Node.js, Python, and PostgreSQL.
            </p>
            <p className="text-base text-slate-300 leading-relaxed mb-4">
              Along with software development, I have knowledge of Python, SQL, Power BI, Excel, and Tableau, which helps me work with data, create meaningful visualizations, and generate valuable insights.
            </p>
            <p className="text-base text-slate-300 leading-relaxed">
              I am passionate about building responsive and user-friendly applications, solving real-world problems, and transforming data into meaningful solutions. I continuously explore new technologies and improve my technical and problem-solving skills to grow as a versatile <span className="text-white font-semibold">Software Developer</span>.
            </p>
          </motion.div>

          <div className="md:col-span-4 grid sm:grid-cols-3 md:grid-cols-1 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="pro-card p-5 rounded-xl flex items-center gap-4 hover:border-blue-500/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-jakarta font-bold text-white leading-none mb-1">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-medium text-slate-200">{stat.title}</p>
                  <p className="text-xs text-slate-400">{stat.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
