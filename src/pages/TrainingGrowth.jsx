import { motion } from 'framer-motion';
import { BookOpen, MessageSquare, ShieldCheck, Users, Award, TrendingUp, Sparkles } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import AnimatedCard from '../components/AnimatedCard';

const TrainingGrowth = () => {
  // Learning Journey Timeline
  const journeySteps = [
    { title: 'Orientation', desc: 'Introduction to community values, basic operations, and opportunity outline.' },
    { title: 'Training', desc: 'Deep dive into product benefits, consumer safety, and customer communication.' },
    { title: 'Practical Learning', desc: 'Roleplaying sessions, hands-on presentations, and collaborative practice.' },
    { title: 'Evaluation', desc: 'Interactive review of skills, presentation quality, and product understanding.' },
    { title: 'Team Growth', desc: 'Induction into team coordination, project organization, and mentor roles.' }
  ];

  // Training Areas Cards
  const trainingAreas = [
    { title: 'Product Knowledge', desc: 'Understand specifications, testing parameters, customer values, and quality assurance.', icon: <ShieldCheck className="w-6 h-6 text-accent-teal" /> },
    { title: 'Communication Skills', desc: 'Build presentation skills, group facilitation, public speaking, and active listening.', icon: <MessageSquare className="w-6 h-6 text-accent-teal" /> },
    { title: 'Customer Interaction', desc: 'Analyze client preferences, handle inquiries, and collect structural feedback.', icon: <Users className="w-6 h-6 text-accent-teal" /> },
    { title: 'Business Development', desc: 'Understand co-commerce, sales funnels, relationship assets, and networking baselines.', icon: <TrendingUp className="w-6 h-6 text-accent-teal" /> },
    { title: 'Presentation Skills', desc: 'Create slide confidence, outline structures, and address audiences effectively.', icon: <BookOpen className="w-6 h-6 text-accent-teal" /> },
    { title: 'Leadership', desc: 'Coordinate team pipelines, organize training events, and provide peer reviews.', icon: <Award className="w-6 h-6 text-accent-teal" /> },
    { title: 'Team Building', desc: 'Inspire trust, coordinate collective efforts, and resolve community bottlenecks.', icon: <Users className="w-6 h-6 text-accent-teal" /> },
    { title: 'Personal Development', desc: 'Set smart goals, establish consistent work habits, and build an entrepreneurial mindset.', icon: <Sparkles className="w-6 h-6 text-accent-teal" /> }
  ];

  // Large Visual Journey Stages
  const visualStages = [
    { name: 'Learn', desc: 'Grasp the core curriculum, products, and theoretical business outlines through seminars.' },
    { name: 'Practice', desc: 'Simulate conversations, mock presentations, and execute team training exercises.' },
    { name: 'Improve', desc: 'Collect feedback from mentors, self-analyze outputs, and refine your pitch.' },
    { name: 'Evaluate', desc: 'Validate business development capability and ethical compliance through reviews.' },
    { name: 'Grow', desc: 'Apply refined skills in live environments and start coordinating newer community circles.' }
  ];

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-b from-navy-50/50 via-white to-slate-50 py-20 overflow-hidden border-b border-slate-100">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-navy-500/5 rounded-full filter blur-3xl -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-teal uppercase mb-4"
          >
            Education & Skill Acquisition
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-navy-900 leading-tight"
          >
            Learn Today. <span className="gradient-text">Lead Tomorrow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-slate-600 font-light leading-relaxed max-w-2xl"
          >
            Training is the foundation for developing confidence, communication and business skills. We provide structured learning pathways to empower your personal development.
          </motion.p>
        </div>
      </section>

      {/* SECTION: YOUR LEARNING JOURNEY (VERTICAL/HORIZONTAL FLOW) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Your Learning Journey"
            subtitle="The five major progressive phases you go through as you upskill with the NR Ventures team."
            label="Curriculum Pipeline"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start relative mt-8">
            {journeySteps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center relative">
                {/* Arrow indicator for next card */}
                {idx < 4 && (
                  <div className="hidden lg:block absolute top-[44px] -right-[15%] w-[30%] h-0.5 border-t-2 border-dashed border-slate-300" />
                )}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow duration-300 w-full flex flex-col gap-3 min-h-[220px]"
                >
                  <div className="w-10 h-10 rounded-full bg-accent-teal text-white flex items-center justify-center font-display font-bold text-sm mx-auto">
                    {idx + 1}
                  </div>
                  <h3 className="font-display font-bold text-navy-900 text-base md:text-lg">{step.title}</h3>
                  <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">{step.desc}</p>
                </motion.div>

                {/* Vertical arrow for mobile */}
                {idx < 4 && (
                  <div className="lg:hidden text-slate-350 my-4">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: TRAINING AREAS */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Training Areas"
            subtitle="Gain functional experience across key focus tracks essential for direct co-commerce and leadership coordination."
            label="Course Syllabus"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingAreas.map((area, idx) => (
              <AnimatedCard key={idx} delay={idx * 0.08} className="flex flex-col gap-4 text-left group">
                <div className="w-12 h-12 rounded-xl bg-accent-teal/5 flex items-center justify-center shrink-0">
                  {area.icon}
                </div>
                <h3 className="text-base md:text-lg font-display font-bold text-navy-900 group-hover:text-accent-teal transition-colors">
                  {area.title}
                </h3>
                <p className="text-slate-600 font-light text-xs md:text-sm leading-relaxed">
                  {area.desc}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: FROM TRAINING TO TEAM GROWTH */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="From Training To Team Growth"
            subtitle="Understand our developmental philosophy. We do not provide quick fixes; we foster consistent skill development."
            label="Skills Progression"
          />

          {/* Flow cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {visualStages.map((stage, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-gradient-to-b from-white to-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-sm relative group hover:border-accent-teal/20 transition-all duration-300"
              >
                <span className="text-3xl font-display font-extrabold text-slate-200 block mb-2 group-hover:text-accent-teal/10 transition-colors">0{idx + 1}</span>
                <div>
                  <h3 className="font-display font-bold text-navy-900 text-sm md:text-base mb-1.5">{stage.name}</h3>
                  <p className="text-slate-500 font-light text-[11px] md:text-xs leading-relaxed">{stage.desc}</p>
                </div>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-[40%] -right-3.5 w-6 h-6 rounded-full bg-white border border-slate-150 flex items-center justify-center text-slate-400 text-xs z-10">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Disclaimer Alert */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-navy-50/50 border border-navy-100 rounded-2xl p-6 md:p-8 text-center max-w-4xl mx-auto"
          >
            <p className="text-sm md:text-base text-slate-700 leading-relaxed font-light">
              <span className="font-semibold text-navy-900">Please Note:</span> We do not offer a conventional job placement or guaranteed salary scheme. Interested participants can understand the opportunity, complete the relevant learning process and connect with the team regarding the next steps.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION: GROWTH MINDSET */}
      <section className="py-24 relative overflow-hidden">
        {/* Visual Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/training_growth.png"
            alt="Professional training seminar growth"
            className="w-full h-full object-cover brightness-[0.22] saturate-50"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white flex flex-col items-center">
          <span className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-light uppercase mb-4">
            Our Philosophy
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold tracking-tight max-w-3xl leading-tight">
            "Your growth depends on what you learn, how consistently you apply it and how willing you are to improve."
          </h2>
          <div className="mt-8 w-20 h-1 bg-accent-teal rounded-full" />
        </div>
      </section>
    </div>
  );
};

export default TrainingGrowth;
