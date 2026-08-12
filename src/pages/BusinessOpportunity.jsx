import { motion } from 'framer-motion';
import { Star, Users, CheckSquare, MessageSquare, Lightbulb, UserCheck, Mail } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import AnimatedCard from '../components/AnimatedCard';

const BusinessOpportunity = () => {
  // Timeline Steps
  const journeySteps = [
    { number: '01', title: 'Understand', desc: 'Learn about the business model, products and overall opportunity.' },
    { number: '02', title: 'Experience', desc: 'Understand the products and customer experience.' },
    { number: '03', title: 'Learn', desc: 'Develop communication, product knowledge and business skills.' },
    { number: '04', title: 'Share', desc: 'Communicate with interested people and build genuine relationships.' },
    { number: '05', title: 'Build', desc: 'Develop a community, improve leadership skills and continue learning.' }
  ];

  // Business Development Skills
  const skillsList = [
    { title: 'Communication', desc: 'Articulate ideas clearly, write professional updates, and listen actively.' },
    { title: 'Customer Interaction', desc: 'Understand consumer preferences, needs, and feedback mechanics.' },
    { title: 'Product Knowledge', desc: 'Learn to analyze features, quality metrics, and value propositions.' },
    { title: 'Presentation', desc: 'Deliver business opportunity slides and lead seminars with confidence.' },
    { title: 'Relationship Building', desc: 'Foster authentic, trust-based connections with team partners.' },
    { title: 'Follow-up', desc: 'Support inquiries and provide consistent support pipelines.' },
    { title: 'Leadership', desc: 'Manage training programs, lead events, and guide newer participants.' },
    { title: 'Team Development', desc: 'Help others coordinate workloads, build culture, and achieve growth.' }
  ];

  // Who can explore
  const targets = [
    { title: 'Students & Graduates', desc: 'Acquire practical corporate experience alongside your formal studies.' },
    { title: 'Working Professionals', desc: 'Expand your business skillset, presentation range, and communication skills.' },
    { title: 'Aspiring Entrepreneurs', desc: 'Learn how to manage networks, build communities, and understand sales pipelines.' },
    { title: 'Business Enthusiasts', desc: 'Get hands-on exposure to sales dynamics and direct co-commerce models.' },
    { title: 'Skill Seekers', desc: 'Focus strictly on public speaking, active mentoring, and project coordination.' }
  ];

  // What you can learn
  const learnPillars = [
    { title: 'Communication', icon: <MessageSquare className="w-5 h-5 text-accent-teal" /> },
    { title: 'Sales & Customer Understanding', icon: <UserCheck className="w-5 h-5 text-accent-teal" /> },
    { title: 'Business Basics', icon: <Lightbulb className="w-5 h-5 text-accent-teal" /> },
    { title: 'Leadership', icon: <Users className="w-5 h-5 text-accent-teal" /> },
    { title: 'Networking', icon: <GlobeIcon className="w-5 h-5 text-accent-teal" /> },
    { title: 'Personal Development', icon: <Star className="w-5 h-5 text-accent-teal" /> }
  ];

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-navy-50/50 via-white to-slate-50 py-20 overflow-hidden border-b border-slate-100">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-teal/5 rounded-full filter blur-3xl -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-teal uppercase mb-4"
          >
            The Opportunity
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-navy-900 leading-tight"
          >
            Explore the <span className="gradient-text">Business Opportunity</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-slate-600 font-light leading-relaxed max-w-2xl"
          >
            Understand the journey. Learn the skills. Build with confidence. Discover an independent collaborative path designed to cultivate real-world experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <Button to="/contact" variant="accent">
              I'm Interested
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SECTION: HOW THE JOURNEY WORKS (TIMELINE) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="How The Journey Works"
            subtitle="Explore our detailed step-by-step roadmap tailored to build your experience and confidence progressively."
            label="The Growth Roadmap"
          />

          <div className="relative mt-12 flex flex-col md:flex-row gap-6 md:gap-4 items-stretch justify-between">
            {/* Connecting Horizontal Line for MD+ */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-slate-300 -z-10" />

            {journeySteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex-1 bg-slate-50/50 border border-slate-100 rounded-2xl p-6 relative hover:shadow-md transition-shadow duration-300 flex flex-col gap-3 text-center items-center"
              >
                {/* Step Node */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-accent-teal shadow-md flex items-center justify-center font-display font-extrabold text-navy-900 text-lg z-10 shrink-0">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy-900 text-base md:text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: BUSINESS DEVELOPMENT SKILLS */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Business Development Skills"
            subtitle="The practical capabilities you will acquire and polish during your interaction with our community."
            label="Practical Curriculum"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillsList.map((skill, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.08} className="flex flex-col gap-3 group text-left">
                <h3 className="text-base md:text-lg font-display font-bold text-navy-900 group-hover:text-accent-teal transition-colors">
                  {skill.title}
                </h3>
                <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">
                  {skill.desc}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: WHO CAN EXPLORE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Who Can Explore This Opportunity?"
            subtitle="This program is structured to accommodate individuals from diverse backgrounds seeking business development exposure."
            label="Target Audience"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {targets.map((target, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.08} className="flex flex-col gap-4 text-center items-center justify-between p-6 md:p-6">
                <div>
                  <h3 className="text-base font-display font-bold text-navy-900 mb-2">{target.title}</h3>
                  <p className="text-slate-600 font-light text-xs leading-relaxed">{target.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: WHAT YOU CAN LEARN */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What You Can Learn"
            subtitle="A quick summary of the personal and professional tools you gain as part of this community."
            label="Core Skillsets"
            light={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {learnPillars.map((pill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-navy-900/50 border border-navy-850 rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-800 flex items-center justify-center shrink-0">
                  {pill.icon}
                </div>
                <span className="font-display font-medium text-sm md:text-base text-white">{pill.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: IS THIS RIGHT FOR YOU? */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-navy-50 to-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl"
          >
            <div className="text-center mb-8">
              <span className="text-xs md:text-sm font-display font-bold text-accent-teal tracking-widest uppercase mb-2 block">Self Assessment</span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900">Is This Right For You?</h2>
              <p className="mt-2 text-slate-600 font-light text-xs md:text-sm">Review this simple checklist to assess if your goals align with our team community values.</p>
            </div>

            <div className="flex flex-col gap-4 mb-8">
              {[
                'You enjoy learning',
                'You are willing to communicate',
                'You want to develop business skills',
                'You enjoy meeting people',
                'You are consistent',
                'You want to grow with a team'
              ].map((point, idx) => (
                <div key={idx} className="flex items-start gap-3.5 bg-white p-3.5 rounded-xl border border-slate-100">
                  <CheckSquare className="w-5 h-5 text-accent-teal shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-display font-medium text-sm md:text-base leading-none">{point}</span>
                </div>
              ))}
            </div>

            <div className="text-center flex justify-center">
              <Button to="/contact" variant="accent" className="flex items-center gap-2">
                Talk To Our Team
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Simple globe icon fallback since Lucide doesn't always load correctly
const GlobeIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default BusinessOpportunity;
