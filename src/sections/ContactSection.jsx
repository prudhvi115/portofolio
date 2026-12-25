import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import axios from 'axios';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    return `mailto:pogakuprudhvi455@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);
    setStatus(null);

    const configuredUrl = import.meta.env.VITE_CONTACT_API_URL;
    const isLocalhost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const mailtoHref = buildMailtoHref(trimmed);

    if (!configuredUrl && !isLocalhost) {
      setLoading(false);
      setStatus({
        type: 'info',
        text: 'Ready to send via your email app. Click below if it did not open automatically.',
        mailtoHref,
      });
      window.location.href = mailtoHref;
      return;
    }

    try {
      const endpoint = configuredUrl || 'http://localhost:5000/api/contact';
      const res = await axios.post(endpoint, trimmed, { timeout: 8000 });
      if (res.data.success) {
        setStatus({ type: 'success', text: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text: res.data.error || 'Failed to send message. You can send it via email instead.',
          mailtoHref,
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: 'Could not reach the message server. You can send it directly via email instead.',
        mailtoHref,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-4">
            Get in Touch
          </h2>
          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-jakarta font-bold text-white mb-3">
                Let&apos;s Work <span className="text-blue-400">Together</span>
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Whether you have a Software Developer opportunity, a project in mind, or just want to connect, feel free to reach out.
              </p>
            </div>

            <div className="space-y-4">
              <div className="pro-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-blue-400" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-slate-400 uppercase tracking-wider">Email</h4>
                  <a href="mailto:pogakuprudhvi455@gmail.com" className="text-white hover:text-blue-400 font-medium transition-colors">
                    pogakuprudhvi455@gmail.com
                  </a>
                </div>
              </div>

              <div className="pro-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-indigo-400" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-slate-400 uppercase tracking-wider">Phone</h4>
                  <a href="tel:+919390895705" className="text-white hover:text-blue-400 font-medium transition-colors">
                    9390895705
                  </a>
                </div>
              </div>

              <div className="pro-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-sky-400" size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-slate-400 uppercase tracking-wider">Location</h4>
                  <p className="text-white font-medium">Hyderabad, Telangana, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="pro-card p-7 md:p-8 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950/70 border border-slate-700/80 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-950/70 border border-slate-700/80 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-300 mb-1.5">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950/70 border border-slate-700/80 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  placeholder="Write your message..."
                />
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3 rounded-lg text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : status.type === 'info'
                      ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                      : 'bg-red-500/10 text-red-400 border-red-500/30'
                  }`}
                >
                  <p>{status.text}</p>
                  {status.mailtoHref && (
                    <a
                      href={status.mailtoHref}
                      className="inline-block mt-2 font-semibold underline hover:text-white transition-colors"
                    >
                      Open Email App
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-md shadow-blue-950/50 disabled:opacity-50"
              >
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
                {!loading && <Send size={16} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
