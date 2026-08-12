import { motion } from 'framer-motion';

const SectionHeader = ({
  title,
  subtitle,
  label,
  align = 'center',
  light = false,
  className = ''
}) => {
  const alignClass = align === 'left' ? 'text-left' : 'text-center items-center justify-center';
  const labelColor = light ? 'text-accent-light' : 'text-accent-teal';
  const titleColor = light ? 'text-white' : 'text-navy-900';
  const subtitleColor = light ? 'text-slate-300' : 'text-slate-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col max-w-3xl ${alignClass} ${className} mb-12 md:mb-16`}
    >
      {label && (
        <span className={`text-xs md:text-sm font-display font-bold tracking-widest uppercase mb-3 ${labelColor}`}>
          {label}
        </span>
      )}
      <h2 className={`text-2xl md:text-4xl font-display font-bold tracking-tight ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg font-light leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
