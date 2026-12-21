import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, ShieldCheck, ChevronLeft, ChevronRight, Info, RotateCw, Calendar, KeyRound, Eye } from 'lucide-react';
import CertificationsBackground from './backgrounds/CertificationsBackground';
import CertificateModal from './CertificateModal';

export default function Certifications() {
  const [flippedCards, setFlippedCards] = useState({});
  const [selectedCert, setSelectedCert] = useState(null);
  const scrollRef = useRef(null);

  const certs = [
    {
      id: 'genai',
      title: 'Introduction to Generative AI',
      issuer: 'Technical Credential Authority',
      issueDate: '4th Aug 2026',
      certCode: '10557708',
      summary:
        'Fundamental concepts of generative AI models, transformer architectures, large language models (LLMs), and practical generative implementations.',
      curriculum: [
        'Architecture and mechanics of generative artificial intelligence',
        'Large Language Models (LLMs) and transformer foundation models',
        'Practical considerations for model deployment and ethical AI safety',
        'Application design leveraging generative inference services'
      ],
      tags: ['Generative AI', 'LLMs', 'Transformer Models', 'Deep Learning'],
      fileUrl: '/assets/certificates/introduction-to-generative-ai.pdf',
      fileType: 'pdf',
      downloadName: 'Md_Raiyan_Iqbal_Introduction_to_Generative_AI_Certificate.pdf',
    },
    {
      id: 'copilot',
      title: 'Introduction to Prompt Engineering with GitHub Copilot',
      issuer: 'GitHub / Developer Productivity Certification',
      issueDate: '11th Aug 2026',
      certCode: '10589109',
      summary:
        'Advanced prompt engineering techniques, zero-shot and few-shot formatting, AI-assisted code generation, and IDE copilot workflows.',
      curriculum: [
        'Structured prompt construction and context framing techniques',
        'Zero-shot, one-shot, and few-shot prompt formulation',
        'AI-assisted software design, testing, and algorithmic refactoring',
        'Developer velocity and pair-programming best practices'
      ],
      tags: ['Prompt Engineering', 'GitHub Copilot', 'Dev Productivity', 'Context Framing'],
      fileUrl: '/assets/certificates/prompt-engineering-github-copilot.pdf',
      fileType: 'pdf',
      downloadName: 'Md_Raiyan_Iqbal_Prompt_Engineering_GitHub_Copilot_Certificate.pdf',
    },
    {
      id: 'awsdevops',
      title: 'Fundamentals of DevOps on AWS',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: '17th Aug 2026',
      certCode: '10612202',
      summary:
        'Core concepts of cloud deployment pipelines, CI/CD automation, AWS cloud services, and infrastructure reliability standards.',
      curriculum: [
        'Continuous Integration and Continuous Deployment (CI/CD) pipelines',
        'AWS cloud infrastructure components and core services',
        'Containerization basics, build automation, and environment consistency',
        'Monitoring, logging, and operational excellence in the cloud'
      ],
      tags: ['AWS Cloud', 'DevOps', 'CI/CD Pipelines', 'Cloud Infrastructure'],
      fileUrl: '/assets/certificates/fundamentals-of-devops-aws.pdf',
      fileType: 'pdf',
      downloadName: 'Md_Raiyan_Iqbal_Fundamentals_of_DevOps_on_AWS_Certificate.pdf',
    },
  ];

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="certifications"
      className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f] relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Dedicated Subtle Certifications Background */}
      <CertificationsBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
              <Award className="w-4 h-4" />
              <span>Verified Qualifications</span>
            </div>
            <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
              CERTIFICATIONS &amp; CREDENTIALS
            </h2>
            <div className="w-12 h-1 bg-[#2563eb] mt-3" />
          </motion.div>

          {/* Navigation Scroll Buttons */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-xs text-[#94a3b8] font-body hidden sm:inline mr-2">
              Scroll or swipe credentials
            </span>
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded bg-[#121520] border border-[#1e2433] text-[#cbd5e1] hover:text-white hover:border-[#3b82f6] transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Flash Cards Container */}
        <div
          ref={scrollRef}
          className="flashcard-scroll-container pb-4 focus:outline-none"
          tabIndex={0}
          role="region"
          aria-label="Scrollable certifications flash cards"
        >
          {certs.map((cert, idx) => {
            const isFlipped = !!flippedCards[cert.id];

            return (
              <motion.div
                key={cert.id}
                className="flashcard-scroll-item min-h-[360px]"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`w-full h-full rounded-lg bg-[#121520] border border-[#1e2433] p-6 flex flex-col justify-between transition-colors hover:border-[#3b82f6] ${
                    isFlipped ? 'bg-[#161a26] border-[#3b82f6]' : ''
                  }`}
                >
                  {!isFlipped ? (
                    /* Front side */
                    <div className="flex flex-col h-full justify-between space-y-4">
                      <div>
                        {/* Header badge & icon */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 rounded bg-[#090a0f] border border-[#1e2433] flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-[#3b82f6]" />
                          </div>
                          <span className="text-[11px] font-body font-medium uppercase tracking-wider text-[#3b82f6] px-2.5 py-0.5 rounded bg-[#090a0f] border border-[#1e2433]">
                            Verified
                          </span>
                        </div>

                        {/* Title in Lovelo */}
                        <h3 className="font-lovelo text-xl font-bold text-white tracking-wide mb-2 leading-snug">
                          {cert.title}
                        </h3>

                        {/* Metadata */}
                        <div className="space-y-1 mb-3 font-body text-xs text-[#94a3b8]">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#3b82f6]" />
                            <span>Issued: {cert.issueDate}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <KeyRound className="w-3.5 h-3.5 text-[#3b82f6]" />
                            <span>Code: <strong className="text-white">{cert.certCode}</strong></span>
                          </div>
                        </div>

                        {/* Summary */}
                        <p className="font-body text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                          {cert.summary}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-4 border-t border-[#1e2433] space-y-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#2563eb] text-white hover:bg-[#1d4ed8] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFlip(cert.id)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#090a0f] border border-[#1e2433] hover:border-[#3b82f6] text-xs font-semibold text-[#3b82f6] hover:text-white transition-colors cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>View Curriculum Details</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Back side */
                    <div className="flex flex-col h-full justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-[#3b82f6] uppercase tracking-wider font-body">
                            Curriculum Breakdown
                          </span>
                          <span className="text-[11px] font-body text-[#94a3b8]">
                            Code: {cert.certCode}
                          </span>
                        </div>

                        <ul className="space-y-2 mt-3 font-body text-xs text-[#cbd5e1]">
                          {cert.curriculum.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#1e2433]">
                          {cert.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-body px-2 py-0.5 rounded bg-[#090a0f] text-[#cbd5e1] border border-[#1e2433]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#1e2433] space-y-2">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#090a0f] border border-[#1e2433] hover:border-[#3b82f6] text-xs font-semibold text-[#3b82f6] hover:text-white transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFlip(cert.id)}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded bg-[#2563eb] text-white hover:bg-[#1d4ed8] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Return to Summary</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </motion.section>
  );
}
