import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Copy, Check, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon, TwitterXIcon } from './Icons';
import ContactBackground from './backgrounds/ContactBackground';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const contactItems = [
    {
      key: 'email',
      label: 'Email Address',
      value: 'mdraiyaniqbal097@gmail.com',
      actionUrl: 'mailto:mdraiyaniqbal097@gmail.com',
      actionText: 'Compose Email',
      icon: <Mail className="w-5 h-5 text-[#3b82f6]" />,
      copyable: true,
    },
    {
      key: 'phone',
      label: 'Phone / WhatsApp',
      value: '+91 6291023900',
      actionUrl: 'tel:+916291023900',
      actionText: 'Direct Call',
      icon: <Phone className="w-5 h-5 text-[#3b82f6]" />,
      copyable: true,
    },
    {
      key: 'location',
      label: 'Location',
      value: 'Kolkata, West Bengal, India',
      actionUrl: null,
      actionText: 'Timezone: IST (UTC+5:30)',
      icon: <MapPin className="w-5 h-5 text-[#3b82f6]" />,
      copyable: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn Profile',
      value: 'in/md-raiyan-iqbal-120546401',
      actionUrl: 'https://linkedin.com/in/md-raiyan-iqbal-120546401',
      actionText: 'Explore my LinkedIn',
      icon: <LinkedinIcon className="w-5 h-5 text-[#3b82f6]" />,
      copyable: true,
      copyValue: 'https://linkedin.com/in/md-raiyan-iqbal-120546401',
    },
    {
      key: 'github',
      label: 'GitHub Profile',
      value: 'github.com/raiyan07-tech',
      actionUrl: 'https://github.com/raiyan07-tech',
      actionText: 'Explore my GitHub',
      icon: <GithubIcon className="w-5 h-5 text-[#3b82f6]" />,
      copyable: true,
      copyValue: 'https://github.com/raiyan07-tech',
    },
    {
      key: 'twitter',
      label: 'Twitter (X) Profile',
      value: 'x.com/MdRaiyanIqbal',
      actionUrl: 'https://x.com/MdRaiyanIqbal',
      actionText: 'Explore my X (Twitter)',
      icon: <TwitterXIcon className="w-5 h-5 text-[#3b82f6]" />,
      copyable: true,
      copyValue: 'https://x.com/MdRaiyanIqbal',
    },
  ];

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name} regarding Software Engineering Role`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:mdraiyaniqbal097@gmail.com?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <motion.section
      id="contact"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Contact Network Background */}
      <ContactBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
            <Mail className="w-4 h-4" />
            <span>Recruiter Communication</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            CONTACT &amp; PROFILES
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Links & Info Cards with Staggered Entrance */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item, idx) => (
              <motion.div
                key={item.key}
                className="p-5 rounded-lg bg-[#121520] border border-[#1e2433] hover:border-[#3b82f6] transition-colors flex flex-col justify-between"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded bg-[#090a0f] border border-[#1e2433] flex items-center justify-center">
                      {item.icon}
                    </div>
                    {item.copyable && (
                      <button
                        onClick={() => handleCopy(item.copyValue || item.value, item.key)}
                        className="p-1.5 rounded bg-[#090a0f] border border-[#1e2433] text-[#94a3b8] hover:text-white transition-colors cursor-pointer"
                        title="Copy to clipboard"
                        aria-label={`Copy ${item.label}`}
                      >
                        {copiedKey === item.key ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  <span className="text-[11px] font-body font-semibold uppercase tracking-wider text-[#94a3b8]">
                    {item.label}
                  </span>

                  <div className="font-body text-xs sm:text-sm font-semibold text-white mt-1 break-all">
                    {item.value}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1e2433]">
                  {item.actionUrl ? (
                    <a
                      href={item.actionUrl}
                      target={item.actionUrl.startsWith('http') ? '_blank' : undefined}
                      rel={item.actionUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3b82f6] hover:text-white transition-colors font-body"
                    >
                      <span>{item.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#94a3b8] font-body">
                      {item.actionText}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Direct Dispatch Inquiry Form */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="p-6 sm:p-8 rounded-lg bg-[#121520] border border-[#1e2433]">
              <h3 className="font-lovelo text-xl sm:text-2xl font-bold text-white tracking-wide mb-2">
                SEND A DIRECT MESSAGE
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#cbd5e1] mb-6">
                Recruiters, hiring managers, and collaborators may send a direct inquiry below.
              </p>

              {sent && (
                <div className="mb-5 p-3.5 rounded bg-[#090a0f] border border-[#2563eb] text-xs font-body text-[#cbd5e1] flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Email client launched! You may also write directly to <strong className="text-white">mdraiyaniqbal097@gmail.com</strong>.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 font-body">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded bg-[#090a0f] border border-[#1e2433] text-white placeholder-[#64748b] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded bg-[#090a0f] border border-[#1e2433] text-white placeholder-[#64748b] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Internship Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#090a0f] border border-[#1e2433] text-white placeholder-[#64748b] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Detail the role, organization, or project inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded bg-[#090a0f] border border-[#1e2433] text-white placeholder-[#64748b] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6] resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 rounded text-xs font-semibold uppercase tracking-wider bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </motion.button>
              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}
