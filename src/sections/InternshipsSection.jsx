import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, MapPin, FileText, Award, ExternalLink, X } from 'lucide-react';

const InternshipsSection = () => {
  const [previewDoc, setPreviewDoc] = useState(null);

  const baseUrl = import.meta.env.BASE_URL;

  const internships = [
    {
      role: 'Data Analyst Intern',
      company: 'Bold Analytics',
      duration: '25 Aug 2026 – 25 Oct 2026',
      location: 'Remote',
      status: 'Completed',
      id: 'BFDA80267',
      documents: [
        {
          label: 'Offer Letter',
          date: 'Issued: 15 Aug 2026',
          image: `${baseUrl}internships/bold-analytics-offer-letter.png`,
          type: 'offer',
        },
        {
          label: 'Internship Certificate',
          date: 'Issued: 25 Oct 2026',
          image: `${baseUrl}internships/bold-analytics-certificate.png`,
          type: 'certificate',
        },
      ],
    },
  ];

  useEffect(() => {
    if (!previewDoc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewDoc]);

  return (
    <section id="internships" className="py-20 relative bg-slate-900/35 border-y border-slate-800/60">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Experience Credentials
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            Internships &amp; Offers
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={`${internship.company}-${internship.id || index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="pro-card rounded-2xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="text-blue-400" size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-jakarta text-white">
                      {internship.role}
                    </h3>
                    <p className="text-blue-400 font-medium">{internship.company}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={14} className="text-slate-400" />
                        {internship.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} className="text-slate-400" />
                        {internship.location}
                      </span>
                      {internship.id && (
                        <span className="text-xs px-2.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300">
                          ID: {internship.id}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <span className="self-start md:self-center text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  {internship.status}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {internship.documents.map((doc) => {
                  const isOffer = doc.type === 'offer';
                  return (
                    <button
                      key={doc.label}
                      type="button"
                      onClick={() =>
                        setPreviewDoc({
                          ...doc,
                          title: `${internship.company} — ${doc.label}`,
                        })
                      }
                      className="group text-left rounded-xl overflow-hidden bg-slate-950/60 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col"
                    >
                      <div className="relative h-56 w-full bg-slate-950 flex items-center justify-center p-3 overflow-hidden">
                        <img
                          src={doc.image}
                          alt={`${internship.company} ${doc.label}`}
                          className="max-h-full max-w-full object-contain rounded transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-slate-950/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow-lg">
                            <ExternalLink size={15} />
                            View Full Size
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/60">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                              isOffer
                                ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400'
                                : 'bg-blue-500/10 border-blue-500/25 text-blue-400'
                            }`}
                          >
                            {isOffer ? <FileText size={17} /> : <Award size={17} />}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-white font-semibold truncate">{doc.label}</h4>
                            <p className="text-xs text-slate-400">{doc.date}</p>
                          </div>
                        </div>
                        <ExternalLink
                          size={16}
                          className="text-slate-400 group-hover:text-white transition-colors flex-shrink-0"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Document Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={previewDoc.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
                <h3 className="text-base md:text-lg font-jakarta font-bold text-white truncate">
                  {previewDoc.title}
                </h3>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <a
                    href={previewDoc.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                  >
                    <ExternalLink size={14} />
                    Open Original
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    aria-label="Close preview"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="p-4 overflow-auto flex items-center justify-center bg-slate-950">
                <img
                  src={previewDoc.image}
                  alt={previewDoc.title}
                  className="max-h-[75vh] w-auto object-contain rounded"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default InternshipsSection;
