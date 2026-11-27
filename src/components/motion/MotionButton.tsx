import React from 'react';
import { motion } from 'framer-motion';

interface MotionButtonProps {
  href?: string;
  variant?: 'primary' | 'secondary' | 'gold' | 'glass';
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export default function MotionButton({
  href,
  variant = 'gold',
  className = '',
  children,
  onClick
}: MotionButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3 rounded-full font-medium text-[11px] sm:text-xs tracking-[0.16em] uppercase transition-all duration-300 no-underline select-none cursor-pointer";
  
  // Timeless 4-Star International Hotel Palette
  const variants = {
    // Accent Gold with White text
    gold: "bg-[#354839] hover:bg-[#1E261E] text-[#FFFFFF] border border-[#354839] shadow-sm font-semibold",
    // Primary Deep Navy with White text
    primary: "bg-[#1E261E] hover:bg-[#354839] text-[#FFFFFF] border border-[#1E261E] shadow-sm font-semibold",
    // Warm Linen Glass
    glass: "bg-[#E7E1D6]/90 hover:bg-[#FFFFFF] text-[#1E261E] backdrop-blur-md border border-[#C4BAA8] shadow-sm font-medium",
    secondary: "bg-[#D6CFC2] hover:bg-[#1E261E] text-[#1E261E] hover:text-[#FFFFFF] border border-[#C4BAA8] shadow-sm font-semibold"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.025, y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={combinedClasses}
      whileHover={{ scale: 1.025, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
