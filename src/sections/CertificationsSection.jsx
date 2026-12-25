import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const CertificationsSection = () => {
  const baseUrl = import.meta.env.BASE_URL;

  const certs = [
    { title: "Certified Implementation Specialist – Data Foundations (CMDB & CSDM)", issuer: "ServiceNow", date: "Issued: June 18, 2026", link: `${baseUrl}certificates/servicenow-cis-df.png`, accent: "border-t-emerald-500" },
    { title: "National Internship Program (NIP)", issuer: "Pegasystems (PEGA) / SmartBridge", date: "Aug 4, 2026 – Sep 3, 2026", id: "PEGA-SW-NIP-2026-708", link: `${baseUrl}certificates/pega-nip-2026.png`, accent: "border-t-sky-500" },
    { title: "Power BI", issuer: "Novitech", date: "May 4, 2026 - Jun 4, 2026", id: "PBINE3375", link: `${baseUrl}certificates/PB_INTERN.jpeg`, accent: "border-t-amber-500" },
    { title: "Artificial Intelligence", issuer: "Novitech", date: "May 4, 2026 - Jun 4, 2026", id: "AIINE5963", link: `${baseUrl}certificates/AI_INTERN.jpeg`, accent: "border-t-indigo-500" },
    { title: "Data Analytics", issuer: "Novitech", date: "May 4, 2026 - Jun 4, 2026", id: "DAINE5609", link: `${baseUrl}certificates/DA_INTERN.jpeg`, accent: "border-t-teal-500" },
    { title: "ServiceNow", issuer: "SmartInternz", link: "https://skillwallet.smartinternz.com/internship/certificate/b77670e4a9c8e282811958dcea1493a1", accent: "border-t-blue-500" },
    { title: "Full Stack Developer", issuer: "Edunet / NextGen", link: "https://nextgen.edunetworld.com/verify-sdp-certificate/NG26_47465", accent: "border-t-indigo-400" },
    { title: "Hackathon", issuer: "Participation", link: "https://epbl-certificates.s3.ap-southeast-1.amazonaws.com/Hackathon_FY_25-26/pogakuprudhvi455gmail.com.pdf", accent: "border-t-amber-400" },
    { title: "Nasscom", issuer: "FutureSkills Prime", link: "https://www.futureskillsprime.in/iDH/user/credential/verification/32914?cd=25290855716", accent: "border-t-emerald-400" },
    { title: "BE10x", issuer: "BE10x", link: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971356183", accent: "border-t-blue-400" },
  ];

  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Credentials
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            Licenses &amp; Certifications
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certs.map((cert, index) => (
            <motion.a
              key={`${cert.title}-${cert.issuer}`}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
              className={`pro-card rounded-xl p-5 border-t-2 ${cert.accent} hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-center">
                    <Award className="text-blue-400" size={22} />
                  </div>
                  <ExternalLink size={15} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug mb-1.5 group-hover:text-blue-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-medium text-slate-400">{cert.issuer}</p>
              </div>
              {(cert.date || cert.id) && (
                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-0.5">
                  {cert.date && <p className="text-[11px] text-slate-400">{cert.date}</p>}
                  {cert.id && <p className="text-[11px] text-slate-500">ID: {cert.id}</p>}
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
