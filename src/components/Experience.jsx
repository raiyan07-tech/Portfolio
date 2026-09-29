import { Briefcase, Calendar, MapPin, CheckCircle, ArrowRight } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Aspiring Software Engineer / Candidate for Internship Roles',
      organization: 'Open to Software Engineering Opportunities',
      type: 'Internship / Entry-Level Placement',
      location: 'Kolkata, West Bengal, India',
      period: 'Present (2024 – Present)',
      summary:
        'Actively applying computer science fundamentals to develop full-stack applications, robust backend architectures, and database-driven solutions.',
      points: [
        'Building scalable RESTful web APIs and layered server architectures with Java, Spring Boot, and Python.',
        'Developing responsive, modern user interfaces with React.js and modern JavaScript (ES6+).',
        'Designing relational database schemas, executing complex SQL queries, and optimizing relational transactions.',
        'Practicing collaborative Git version control workflows, semantic coding conventions, and API testing with Postman.',
        'Actively seeking a software engineering internship or entry-level position to contribute to a production team.'
      ],
      current: true,
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-24 border-b border-[#1e2433] bg-[#090a0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Career History</span>
          </div>
          <h2 className="font-lovelo text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide">
            WORK EXPERIENCE
          </h2>
          <div className="w-12 h-1 bg-[#2563eb] mt-3" />
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-lg bg-[#121520] border border-[#1e2433] relative"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#3b82f6] font-body block mb-1">
                    {exp.type}
                  </span>
                  <h3 className="font-lovelo text-xl sm:text-2xl font-bold text-white tracking-wide">
                    {exp.role}
                  </h3>
                  <div className="font-body text-base text-[#cbd5e1] font-medium mt-1">
                    {exp.organization}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-body text-xs text-[#94a3b8]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#090a0f] border border-[#1e2433] text-white">
                    <Calendar className="w-3.5 h-3.5 text-[#3b82f6]" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#3b82f6]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Summary Statement */}
              <p className="font-body text-sm sm:text-base text-[#f1f5f9] leading-relaxed mb-5">
                {exp.summary}
              </p>

              {/* Key Bullet Points */}
              <div className="space-y-2.5 pt-4 border-t border-[#1e2433] font-body text-xs sm:text-sm text-[#cbd5e1]">
                {exp.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </div>
                ))}
              </div>

              {/* Recruiter Call to Action */}
              <div className="mt-6 pt-4 border-t border-[#1e2433] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#94a3b8] font-body">
                  Looking to hire? I am available for immediate interviews.
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3b82f6] hover:text-white transition-colors font-body"
                >
                  <span>Initiate Contact</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
