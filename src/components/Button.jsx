import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  to,
  type = 'button',
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-display font-medium text-sm md:text-base rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-teal/50 px-6 py-2.5 md:px-8 md:py-3 cursor-pointer select-none';
  
  const variants = {
    primary: 'bg-accent-teal text-white shadow-md hover:shadow-lg hover:bg-accent-darkorange border border-accent-teal/10',
    secondary: 'bg-white text-navy-950 shadow-sm hover:shadow-md hover:bg-navy-950 hover:text-white border border-navy-950',
    outline: 'bg-transparent text-navy-950 border-2 border-navy-950 hover:bg-navy-950 hover:text-white',
    accent: 'bg-gradient-to-r from-accent-teal to-accent-cyan text-white shadow-md hover:shadow-lg hover:brightness-105 border border-accent-teal/10',
    text: 'bg-transparent text-navy-950 hover:text-accent-teal px-0 py-0 rounded-none'
  };

  const buttonClass = `${baseStyle} ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02, y: -1 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 15 }
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={buttonClass} onClick={onClick} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={buttonClass}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
