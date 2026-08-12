import { motion } from 'framer-motion';

const AnimatedCard = ({
  children,
  className = '',
  delay = 0,
  hoverEffect = true,
  ...props
}) => {
  const cardStyle = `bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm transition-all duration-300 ${className}`;

  const animationProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: {
      duration: 0.6,
      delay: delay,
      ease: 'easeOut'
    }
  };

  const hoverProps = hoverEffect
    ? {
        whileHover: { 
          y: -8, 
          boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
          borderColor: 'rgba(0, 180, 216, 0.2)'
        }
      }
    : {};

  return (
    <motion.div
      className={cardStyle}
      {...animationProps}
      {...hoverProps}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
