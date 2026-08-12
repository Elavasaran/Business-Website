import { motion } from 'framer-motion';
import { BookOpen, Users, TrendingUp, HelpCircle, GraduationCap, CheckCircle2, MessageCircle, Star, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import AnimatedCard from '../components/AnimatedCard';

// Floating Badge Component for Hero Section
const FloatingBadge = ({ text, icon, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ 
      opacity: 1, 
      y: [0, -10, 0],
    }}
    transition={{
      initial: { duration: 0.6, delay },
      y: {
        duration: 4,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
        delay: delay
      }
    }}
    className={`absolute z-10 flex items-center gap-2.5 px-4 py-2.5 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100/50 ${className}`}
  >
    <div className="w-8 h-8 rounded-lg bg-accent-teal/10 flex items-center justify-center text-accent-teal shrink-0">
      {icon}
    </div>
    <span className="font-display font-semibold text-xs md:text-sm text-navy-900">{text}</span>
  </motion.div>
);

const Home = () => {
  // Timeline steps for Section 3
  const timelineSteps = [
    { number: '01', title: 'Understand', desc: 'Get to know the business model, operations, and structure.', icon: <HelpCircle className="w-6 h-6" /> },
    { number: '02', title: 'Learn', desc: 'Participate in detailed product and skill training sessions.', icon: <GraduationCap className="w-6 h-6" /> },
    { number: '03', title: 'Experience', desc: 'Use and understand the value of quality products.', icon: <Star className="w-6 h-6" /> },
    { number: '04', title: 'Share', desc: 'Build genuine customer relationships and share opportunities.', icon: <Users className="w-6 h-6" /> },
    { number: '05', title: 'Build', desc: 'Grow a community and take up leadership roles.', icon: <TrendingUp className="w-6 h-6" /> },
  ];

  // More than an Opportunity Cards (Section 2)
  const oppCards = [
    { number: '01', title: 'Learn', desc: 'Acquire practical business principles, product knowledge, and modern digital sales techniques.', icon: <BookOpen className="w-6 h-6 text-accent-teal" /> },
    { number: '02', title: 'Connect', desc: 'Engage with a diverse, supportive community of young professionals and mentors.', icon: <Users className="w-6 h-6 text-accent-teal" /> },
    { number: '03', title: 'Grow', desc: 'Develop confidence, presentation skills, leadership qualities, and a professional mindset.', icon: <TrendingUp className="w-6 h-6 text-accent-teal" /> }
  ];

  // Skills cards (Section 4)
  const skillCards = [
    { title: 'Business Skills', desc: 'Learn market dynamics, customer analysis, product placement, and modern sales strategies.', icon: <TrendingUp className="w-8 h-8" /> },
    { title: 'Communication', desc: 'Master public speaking, active listening, relationship building, and team collaboration.', icon: <MessageCircle className="w-8 h-8" /> },
    { title: 'Leadership', desc: 'Learn to mentor, guide, manage teams, and take responsibility for community growth.', icon: <Users className="w-8 h-8" /> },
    { title: 'Personal Growth', desc: 'Cultivate confidence, problem-solving, consistency, and a growth-focused mindset.', icon: <Star className="w-8 h-8" /> }
  ];

  return (
    <div className="pt-20">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-12 md:py-24 bg-gradient-to-b from-navy-50/50 via-white to-slate-50">
        {/* Subtle Background Elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-teal/5 rounded-full filter blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-navy-500/5 rounded-full filter blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 flex flex-col text-left">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-teal uppercase mb-4"
            >
              NR Ventures Pvt Ltd
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-navy-900 leading-tight"
            >
              Build Skills.<br />
              Build Connections.<br />
              <span className="gradient-text">Build Your Business.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base md:text-lg text-slate-600 font-light leading-relaxed max-w-xl"
            >
              Discover a business development opportunity where you can learn, build meaningful connections, develop professional skills and grow together with a supportive team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Button to="/business-opportunity" variant="primary" className="flex items-center gap-2 justify-center">
                Explore the Opportunity
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" variant="secondary" className="justify-center">
                I'm Interested
              </Button>
            </motion.div>
          </div>

          {/* Hero Right Visual */}
          <div className="lg:col-span-6 relative mt-6 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-full max-w-lg aspect-square sm:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            >
              <img
                src="/src/assets/hero_collaboration.png"
                alt="Young Indian business professionals collaborating on work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 via-transparent to-transparent" />
            </motion.div>

            {/* Floating UI Elements */}
            <FloatingBadge
              text="Learn"
              icon={<BookOpen className="w-4 h-4" />}
              className="-top-4 -left-4 md:-left-8"
              delay={0.5}
            />
            <FloatingBadge
              text="Connect"
              icon={<Users className="w-4 h-4" />}
              className="top-1/3 -right-4 md:-right-8"
              delay={1.2}
            />
            <FloatingBadge
              text="Grow"
              icon={<TrendingUp className="w-4 h-4" />}
              className="-bottom-4 left-6 md:left-12"
              delay={2.0}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: MORE THAN AN OPPORTUNITY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="More Than an Opportunity"
            subtitle="This journey is about learning business skills, understanding products, developing communication, building relationships and creating a strong professional mindset."
            label="Empowering Individuals"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {oppCards.map((card, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.15} className="flex flex-col gap-5 relative group overflow-hidden">
                {/* Accent line on hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-teal to-accent-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                
                <div className="w-12 h-12 rounded-xl bg-accent-teal/5 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div>
                  <span className="text-4xl font-display font-extrabold text-slate-100 block mb-2 leading-none">{card.number}</span>
                  <h3 className="text-lg md:text-xl font-display font-bold text-navy-900 mb-3">{card.title}</h3>
                  <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed">{card.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TIMELINE (YOUR JOURNEY STARTS WITH ONE DECISION) */}
      <section className="py-20 bg-slate-50 border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Your Journey Starts With One Decision"
            subtitle="A clear structured path from first understanding the model to building a sustainable business development community."
            label="The Growth Timeline"
          />

          {/* Timeline Wrapper */}
          <div className="relative mt-8">
            {/* Connection Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 transform lg:-translate-x-1/2 -z-10" />

            <div className="flex flex-col gap-12 md:gap-16">
              {timelineSteps.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`flex flex-col lg:flex-row items-start lg:items-center ${isEven ? 'lg:flex-row-reverse' : ''} relative`}>
                    {/* Left/Right content */}
                    <div className="w-full lg:w-1/2 pl-16 lg:pl-0 lg:px-12">
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm flex flex-col gap-3 relative hover:shadow-md transition-shadow duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs md:text-sm font-display font-bold text-accent-teal tracking-widest uppercase">Step {step.number}</span>
                        </div>
                        <h4 className="text-lg md:text-xl font-display font-bold text-navy-900">{step.title}</h4>
                        <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed">{step.desc}</p>
                      </motion.div>
                    </div>

                    {/* Circle Node on Center Line */}
                    <div className="absolute left-4 lg:left-1/2 top-6 lg:top-1/2 w-8 h-8 rounded-full bg-white border-4 border-accent-teal shadow-md flex items-center justify-center transform -translate-x-1/2 lg:-translate-y-1/2 z-10">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent-teal" />
                    </div>

                    {/* Empty placeholder for grid on desktop */}
                    <div className="hidden lg:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LEARN GROW BUILD TOGETHER */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Learn. Grow. Build Together."
            subtitle="The business development program is designed around four key growth pillars that prepare you for entrepreneurial success."
            label="Focus Areas"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCards.map((skill, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.1} className="flex flex-col gap-4 text-left group">
                <div className="w-14 h-14 rounded-2xl bg-navy-50 flex items-center justify-center text-navy-800 transition-colors group-hover:bg-accent-teal group-hover:text-white shrink-0">
                  {skill.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-navy-900 mt-2">{skill.title}</h3>
                <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed">{skill.desc}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY BUILD WITH A TEAM */}
      <section className="py-20 bg-navy-950 text-white relative overflow-hidden">
        {/* Subtle lights */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-teal/10 rounded-full filter blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-navy-500/10 rounded-full filter blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Split Left Image */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden border border-navy-850 shadow-2xl"
            >
              <img
                src="/src/assets/about_team.png"
                alt="NR Ventures Team training session"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
            </motion.div>
          </div>

          {/* Split Right Content */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-light uppercase mb-4 block">
              Professional Collaboration
            </span>
            <h2 className="text-2xl md:text-4xl font-display font-bold tracking-tight text-white mb-6">
              Why Build With a Team?
            </h2>
            <p className="text-slate-400 font-light leading-relaxed mb-8 text-sm md:text-base">
              Success in business development is not a solo journey. By working with our active community, you accelerate your growth and unlock structural learning opportunities.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                'Learn from experienced team members',
                'Improve communication',
                'Understand products and customers',
                'Develop business skills',
                'Work toward personal and professional growth',
                'Build meaningful connections'
              ].map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent-light shrink-0 mt-0.5" />
                  <span className="text-slate-300 font-light text-sm leading-relaxed">{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="self-start">
              <Button to="/our-team" variant="accent" className="flex items-center gap-2 group">
                Meet Our Team
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: PREMIUM CTA */}
      <section className="py-24 bg-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="gradient-bg-primary rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl border border-navy-800"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent-teal/5 rounded-full filter blur-3xl -z-10" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-navy-500/5 rounded-full filter blur-3xl -z-10" />

            <span className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-light uppercase mb-4 block">
              Take The Next Step
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight max-w-2xl mx-auto leading-tight">
              Ready to Explore Your Next Opportunity?
            </h2>
            <p className="mt-4 text-slate-300 font-light text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              If you are genuinely interested in learning more, connect with our team and understand the opportunity before taking your next step.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Button to="/contact" variant="accent" className="w-full sm:w-auto">
                I'm Interested
              </Button>
              <Button to="/contact" variant="secondary" className="w-full sm:w-auto border-navy-800 text-navy-900 bg-white">
                Contact Our Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
