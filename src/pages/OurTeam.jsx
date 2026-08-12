import { motion } from 'framer-motion';
import { HeartHandshake, BookOpen, RefreshCw, Star, ZoomIn } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import AnimatedCard from '../components/AnimatedCard';

const OurTeam = () => {
  // Team members list (using clean initials/SVG mock avatars that look extremely premium)
  const teamMembers = [
    { name: 'Amit Sharma', role: 'Team Leader', desc: 'Amit manages community development and guides overall strategy and training programs.', initials: 'AS' },
    { name: 'Priya Patel', role: 'Team Mentor', desc: 'Priya conducts our communication coaching classes and product knowledge seminars.', initials: 'PP' },
    { name: 'Rahul Verma', role: 'Business Development Executive', desc: 'Rahul supports student induction, relationship building, and customer follow-up pipelines.', initials: 'RV' },
    { name: 'Kirti Sen', role: 'Team Member', desc: 'Kirti coordinates group presentations, event scheduling, and active learning circles.', initials: 'KS' }
  ];

  // Team culture cards
  const cultureCards = [
    { title: 'Support', desc: 'We encourage active peer mentoring, where experienced members guide newcomers at every step.', icon: <HeartHandshake className="w-6 h-6 text-accent-teal" /> },
    { title: 'Learning', desc: 'Our weekly seminars, mock roleplays, and review panels ensure continuous skill upscaling.', icon: <BookOpen className="w-6 h-6 text-accent-teal" /> },
    { title: 'Consistency', desc: 'We believe regular daily commitment yields much stronger growth than irregular efforts.', icon: <RefreshCw className="w-6 h-6 text-accent-teal" /> },
    { title: 'Growth', desc: 'We measure success not just by business results, but by confidence and communication improvements.', icon: <Star className="w-6 h-6 text-accent-teal" /> }
  ];

  // Team Activities Gallery Items (Mock categories using premium gradient styles & category icons)
  const activities = [
    { title: 'Training', desc: 'Detailed skill tutorials & seminars.', color: 'from-blue-600 to-indigo-700' },
    { title: 'Team Meeting', desc: 'Weekly reviews & path alignments.', color: 'from-cyan-600 to-teal-700' },
    { title: 'Learning Session', desc: 'Public speaking & mock sales drills.', color: 'from-violet-600 to-purple-700' },
    { title: 'Business Discussion', desc: 'Product features & feedback analysis.', color: 'from-emerald-600 to-teal-700' },
    { title: 'Team Event', desc: 'Celebrating milestones & community building.', color: 'from-amber-600 to-orange-700' },
    { title: 'Achievement', desc: 'Honoring consistent leaders & organizers.', color: 'from-pink-600 to-rose-700' }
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
            Our Community
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-navy-900 leading-tight"
          >
            Grow Together. <span className="gradient-text">Build Together.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-slate-600 font-light leading-relaxed max-w-2xl"
          >
            Meet the people who learn, support and grow together. We work as a unified community to achieve personal development and professional milestones.
          </motion.p>
        </div>
      </section>

      {/* SECTION: MEET OUR TEAM (PROFILE CARDS) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Meet Our Team"
            subtitle="Guidance from active community mentors. Ready to be updated with real names and photos."
            label="Community Leadership"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="flex flex-col gap-5 text-center items-center group relative overflow-hidden">
                {/* Visual Avatar Placeholder */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center text-white border-4 border-slate-100 shadow-inner group-hover:from-accent-teal group-hover:to-accent-cyan transition-all duration-300 relative">
                  <span className="font-display font-extrabold text-2xl tracking-tighter select-none">{member.initials}</span>
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-navy-900 mb-1">{member.name}</h3>
                  <span className="text-xs font-semibold text-accent-teal uppercase tracking-wider block mb-3">{member.role}</span>
                  <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">{member.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: TEAM CULTURE */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Team Culture"
            subtitle="The operational pillars that define our daily collaboration and learning modules."
            label="How We Operate"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureCards.map((culture, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="flex flex-col gap-4 text-left group">
                <div className="w-12 h-12 rounded-xl bg-accent-teal/5 flex items-center justify-center shrink-0">
                  {culture.icon}
                </div>
                <h3 className="text-base md:text-lg font-display font-bold text-navy-900 group-hover:text-accent-teal transition-colors">
                  {culture.title}
                </h3>
                <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">
                  {culture.desc}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: TOGETHER WE GROW (SPLIT SECTION) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col"
          >
            <span className="text-xs md:text-sm font-display font-bold text-accent-teal uppercase tracking-widest mb-3">Community Alignment</span>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-navy-900 mb-6">Together We Grow</h2>
            <p className="text-slate-600 font-light leading-relaxed text-sm md:text-base mb-6">
              We believe that individual growth becomes stronger when people learn, support and grow together. By leveraging peer groups and team mentoring, we minimize initial friction and make business learning fun.
            </p>
            <blockquote className="border-l-4 border-accent-teal pl-5 italic text-slate-700 font-light text-sm md:text-base mb-2">
              "Working alongside motivated peers creates healthy accountability and speeds up critical skill development by 2x."
            </blockquote>
          </motion.div>

          {/* Right image */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden border border-slate-100 shadow-2xl"
            >
              <img
                src="/src/assets/team_collaboration.png"
                alt="NR Ventures Team smiling and collaborating"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION: TEAM ACTIVITIES GALLERY */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Team Activities"
            subtitle="A premium visual showcase of how our team works, learns, and develops skills together."
            label="Life at NR Ventures"
            light={true}
          />

          {/* Gallery grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((act, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br ${act.color} flex flex-col justify-end p-6 border border-white/5 cursor-pointer shadow-md`}
              >
                {/* Hover overlay filter */}
                <div className="absolute inset-0 bg-navy-950/20 group-hover:bg-navy-950/40 transition-colors duration-300" />
                
                {/* Tiny interactive icons */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="relative z-10 flex flex-col gap-1 text-left transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-semibold text-accent-light uppercase tracking-wider">{act.title}</span>
                  <h4 className="text-lg font-display font-bold text-white leading-tight">{act.title} Session</h4>
                  <p className="text-xs text-slate-350 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1 leading-normal">
                    {act.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurTeam;
