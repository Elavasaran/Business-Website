import { motion } from 'framer-motion';
import { ShieldCheck, GraduationCap, RefreshCw, Users, TrendingUp, Star, BookOpen, Globe, Award, Heart } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import AnimatedCard from '../components/AnimatedCard';

const About = () => {
  // Mission Cards
  const missionCards = [
    { title: 'Learn', desc: 'Provide structural knowledge in modern sales techniques, business development basics, and product value.', icon: <BookOpen className="w-6 h-6 text-accent-teal" /> },
    { title: 'Connect', desc: 'Foster collaboration across a community of young business-minded people to network and share insights.', icon: <Users className="w-6 h-6 text-accent-teal" /> },
    { title: 'Develop', desc: 'Instill key professional skills like communication, public presentation, problem solving, and planning.', icon: <GraduationCap className="w-6 h-6 text-accent-teal" /> },
    { title: 'Grow', desc: 'Help people unlock their full confidence, business mindset, and long-term leadership potential.', icon: <TrendingUp className="w-6 h-6 text-accent-teal" /> }
  ];

  // Values Cards
  const valuesCards = [
    { title: 'Integrity', desc: 'Honesty and transparent communication define all customer, team, and business interactions.', icon: <ShieldCheck className="w-6 h-6 text-white" /> },
    { title: 'Learning', desc: 'A continuous appetite for feedback, knowledge sharing, and professional upskilling.', icon: <GraduationCap className="w-6 h-6 text-white" /> },
    { title: 'Consistency', desc: 'Creating lasting success through persistent effort and everyday commitment.', icon: <RefreshCw className="w-6 h-6 text-white" /> },
    { title: 'Teamwork', desc: 'Supporting other team members, celebrating mutual success, and growing collaboratively.', icon: <Users className="w-6 h-6 text-white" /> },
    { title: 'Leadership', desc: 'Empowering others, taking responsibility, and modeling positive business standards.', icon: <Award className="w-6 h-6 text-white" /> },
    { title: 'Growth Mindset', desc: 'Viewing challenges as opportunities to improve skills, mindset, and results.', icon: <TrendingUp className="w-6 h-6 text-white" /> }
  ];

  // Why People Explore
  const exploreCards = [
    { title: 'Skill Development', desc: 'Gain real-world experience in communication, networking, and presentation.', icon: <BookOpen className="w-8 h-8 text-navy-800" /> },
    { title: 'Business Exposure', desc: 'Understand consumer behavior, product positioning, and community building.', icon: <Globe className="w-8 h-8 text-navy-800" /> },
    { title: 'Community', desc: 'Surround yourself with young, optimistic, and growth-oriented professionals.', icon: <Users className="w-8 h-8 text-navy-800" /> },
    { title: 'Training', desc: 'Receive structured, modular guidance from experienced team mentors.', icon: <GraduationCap className="w-8 h-8 text-navy-800" /> },
    { title: 'Leadership', desc: 'Progress into coordination and community leading roles.', icon: <Award className="w-8 h-8 text-navy-800" /> },
    { title: 'Personal Growth', desc: 'Build lasting confidence, self-reliance, and executive capabilities.', icon: <Star className="w-8 h-8 text-navy-800" /> }
  ];

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative bg-navy-950 text-white py-20 md:py-32 overflow-hidden">
        {/* Lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-teal/15 rounded-full filter blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-navy-500/10 rounded-full filter blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col text-left">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-light uppercase mb-4"
            >
              Learn. Connect. Grow.
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight"
            >
              About <span className="gradient-text-light">NR Ventures Pvt Ltd</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base md:text-lg text-slate-300 font-light leading-relaxed max-w-xl"
            >
              Building people, skills, connections and opportunities. Discover who we are and what we stand for.
            </motion.p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden border border-navy-800 shadow-2xl"
            >
              <img
                src="/src/assets/about_team.png"
                alt="NR Ventures team photo"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION: WHO WE ARE & VISION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Who We Are */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-xs md:text-sm font-display font-bold text-accent-teal uppercase tracking-widest mb-3">Our Identity</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900 mb-6">Who We Are</h2>
            <p className="text-slate-600 font-light leading-relaxed text-sm md:text-base mb-4">
              NR Ventures Pvt Ltd is a team-focused business community where interested individuals can learn about business development, product understanding, communication, relationship building and personal growth.
            </p>
            <p className="text-slate-600 font-light leading-relaxed text-sm md:text-base">
              We operate on realistic and ethical business development standards. We believe that by creating a structured learning pipeline, we help young minds explore entrepreneurship in a collaborative, professional, and low-risk environment.
            </p>
          </motion.div>

          {/* Our Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 bg-gradient-to-br from-navy-50 to-white rounded-3xl p-8 border border-slate-100 flex flex-col justify-center relative overflow-hidden"
          >
            {/* Visual element */}
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-accent-teal/5 rounded-full filter blur-xl" />

            <div className="w-12 h-12 rounded-xl bg-accent-teal/10 flex items-center justify-center text-accent-teal mb-6 shrink-0">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-xs md:text-sm font-display font-bold text-navy-600 uppercase tracking-widest mb-2">Our Aspiration</span>
            <h3 className="text-xl md:text-2xl font-display font-bold text-navy-900 mb-4">Our Vision</h3>
            <p className="text-slate-700 font-light leading-relaxed text-sm md:text-base italic">
              "To create a learning-driven environment where people can develop confidence, business skills and leadership abilities while growing together."
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION: OUR MISSION */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Mission"
            subtitle="Providing a clear, dynamic framework for individuals to master the four core steps of business growth."
            label="What We Focus On"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {missionCards.map((card, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="flex flex-col gap-4 text-left group">
                <div className="w-12 h-12 rounded-xl bg-accent-teal/5 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-navy-900">{card.title}</h3>
                <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed">{card.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: OUR VALUES */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="absolute top-10 left-10 w-72 h-72 bg-navy-500/5 rounded-full filter blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Values"
            subtitle="The fundamental core principles that guide our interactions, training methods, and team environment."
            label="Corporate Culture"
            light={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valuesCards.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-navy-900/60 border border-navy-850 rounded-2xl p-6 md:p-8 flex flex-col gap-4 hover:border-accent-teal/30 hover:bg-navy-900/80 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center text-white border border-navy-750 shrink-0 group-hover:from-accent-teal group-hover:to-accent-cyan">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: WHY PEOPLE EXPLORE THIS OPPORTUNITY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why People Explore This Opportunity"
            subtitle="NR Ventures offers a low-risk, supportive learning space designed to help you prepare for modern business dynamics."
            label="Key Advantages"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {exploreCards.map((card, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="flex gap-5 items-start text-left">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base md:text-lg font-display font-bold text-navy-900">{card.title}</h3>
                  <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">{card.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
