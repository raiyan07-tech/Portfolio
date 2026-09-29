import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, Sparkles, Flame, Clock } from 'lucide-react';

export default function Contact() {
  const [copiedType, setCopiedType] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Indian Standard Time (IST)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Compose mailto link with encoded parameters
    const subject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name} via Draconic Portfolio`
    );
    const body = encodeURIComponent(
      `Sender: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:mdraiyaniqbal097@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      {/* Glow Backdrop */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-gradient-to-t from-[#ffd700]/5 to-[#00d4ff]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0f1d] border border-[#ffd700]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Flame className="w-4 h-4 text-[#ffd700]" />
            <span className="text-xs uppercase tracking-widest font-mono text-[#ffd700] font-semibold">
              The Dragon's Portal
            </span>
          </div>

          <h2 className="font-dragon text-3xl sm:text-5xl font-bold tracking-tight">
            <span className="gold-gradient-text">SUMMON</span>{' '}
            <span className="blue-gradient-text">RAIYAN</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Ready to initiate communication? Whether you have an internship opportunity, technical inquiry,
            or collaborative idea, send a message through the dragonfire portal.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & Location */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0e1628]/90 to-[#070b14]/95 border border-[#d4af37]/25 backdrop-blur-xl shadow-lg hover:border-[#ffd700]/50 transition-all group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#ffd700]/10 border border-[#ffd700]/30 flex items-center justify-center text-[#ffd700] shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Direct Email
                    </span>
                    <a
                      href="mailto:mdraiyaniqbal097@gmail.com"
                      className="block font-mono text-sm sm:text-base font-semibold text-white group-hover:text-[#ffd700] transition-colors"
                    >
                      mdraiyaniqbal097@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('mdraiyaniqbal097@gmail.com', 'email')}
                  className="p-2.5 rounded-lg bg-[#050508] border border-white/10 text-slate-300 hover:text-[#ffd700] transition-colors"
                  title="Copy email address"
                  aria-label="Copy email"
                >
                  {copiedType === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0e1628]/90 to-[#070b14]/95 border border-[#00d4ff]/25 backdrop-blur-xl shadow-lg hover:border-[#00d4ff]/50 transition-all group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff] shadow-[0_0_15px_rgba(0,212,255,0.2)]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Telephone / WhatsApp
                    </span>
                    <a
                      href="tel:+916291023900"
                      className="block font-mono text-sm sm:text-base font-semibold text-white group-hover:text-[#00d4ff] transition-colors"
                    >
                      +91 6291023900
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy('+916291023900', 'phone')}
                  className="p-2.5 rounded-lg bg-[#050508] border border-white/10 text-slate-300 hover:text-[#00d4ff] transition-colors"
                  title="Copy telephone number"
                  aria-label="Copy phone"
                >
                  {copiedType === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location & Live Clock Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0e1628]/90 to-[#070b14]/95 border border-white/10 backdrop-blur-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-slate-300">
                    <MapPin className="w-6 h-6 text-[#ffd700]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Citadel / Location
                    </span>
                    <div className="font-semibold text-white text-base">
                      Kolkata, West Bengal, India
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-slate-400 flex items-center justify-end gap-1">
                    <Clock className="w-3 h-3 text-[#00d4ff]" />
                    <span>IST (UTC+5:30)</span>
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-[#00d4ff] font-bold">
                    {currentTime || '15:24 IST'}
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Download Box */}
            <div className="p-6 rounded-2xl bg-[#090e1c] border border-[#d4af37]/30 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-dragon text-base font-bold text-white">
                  Offline Dossier / Resume
                </h4>
                <p className="text-xs text-slate-400 font-light mt-0.5">
                  Download a PDF copy of my full academic &amp; technical credentials.
                </p>
              </div>
              <a
                href="/assets/Md_Raiyan_Iqbal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#00d4ff] text-black font-semibold text-xs whitespace-nowrap shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:scale-105 transition-transform"
              >
                Download PDF
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Dispatch Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-[#0c1426]/95 to-[#070b14]/98 border border-[#d4af37]/30 shadow-2xl backdrop-blur-xl relative">
              
              <h3 className="font-dragon text-2xl font-bold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#ffd700]" />
                <span>Send a Dispatch</span>
              </h3>
              <p className="text-slate-400 text-sm font-light mb-8">
                Fills directly to my inbox with a single click.
              </p>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-sm flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    Your mail client has been opened! If it didn't open automatically, write directly to{' '}
                    <strong className="text-white">mdraiyaniqbal097@gmail.com</strong>.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#050508]/90 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff] transition-all text-sm font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#050508]/90 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#00d4ff] focus:ring-1 focus:ring-[#00d4ff] transition-all text-sm font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Internship Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#050508]/90 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700] transition-all text-sm font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message, role inquiry, or discussion topic here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#050508]/90 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700] transition-all text-sm font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-sm text-black bg-gradient-to-r from-[#ffd700] via-[#d4af37] to-[#00d4ff] shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] hover:brightness-110 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Portal</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
