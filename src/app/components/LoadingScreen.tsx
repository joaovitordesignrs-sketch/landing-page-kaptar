import { motion } from "motion/react";
import React from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  // Paths for the "K" logo icon
  const greenArrowPath = "M16.56 33.12C16.67 33.06 16.99 33.12 17.25 32.98C23.5 29.7 29.2 24.3 32.63 18.11L26.15 15.72V15.24L55.2 0L53.04 24.96L45.77 23.07C43.58 25.38 41.36 27.7 38.93 29.75C35.9 32.29 31.98 35.39 28.56 37.2C24.95 39.11 18.13 41.52 14.05 41.77C10.49 41.99 5.27 41.42 3.6 37.68C2.44 35.09 3.24 31.12 4.8 28.8C4.54 31.63 4.3 34.85 8.04 35.28C11.55 35.68 13.69 34.54 16.56 33.12Z";
  const kPart1 = "M28.56 37.2L51.84 64.08H34.68L15.48 41.76L12.24 64.08H0L3.6 37.68C5.27 41.42 10.49 41.99 14.05 41.77C18.13 41.52 24.95 39.11 28.56 37.2Z";
  const kPart2 = "M4.8 28.8C5.5 21.1 7.05 13.44 7.92 5.76H19.92L16.56 33.12C13.69 34.54 11.55 35.68 8.04 35.28C4.3 34.85 4.54 31.63 4.8 28.8Z";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      onAnimationComplete={() => {
        // Optional: trigger onComplete logic here if purely animation-driven
      }}
    >
      <div className="relative w-32 h-32 md:w-48 md:h-48">
        <svg
          viewBox="0 0 56 65"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Green Arrow Animation */}
          <motion.path
            d={greenArrowPath}
            stroke="#CCFF00"
            strokeWidth="1"
            fill="#CCFF00"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
              pathLength: { duration: 1.5, ease: "easeInOut" },
              fillOpacity: { delay: 1, duration: 0.5 }
            }}
          />
          
          {/* K Part 1 Animation */}
          <motion.path
            d={kPart1}
            stroke="white"
            strokeWidth="1"
            fill="white"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
              pathLength: { duration: 1.2, ease: "easeInOut", delay: 0.3 },
              fillOpacity: { delay: 1.2, duration: 0.5 }
            }}
          />

          {/* K Part 2 Animation */}
          <motion.path
            d={kPart2}
            stroke="white"
            strokeWidth="1"
            fill="white"
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
              pathLength: { duration: 1, ease: "easeInOut", delay: 0.6 },
              fillOpacity: { delay: 1.4, duration: 0.5 }
            }}
          />
        </svg>

        {/* Glow Effect behind the logo */}
        <motion.div 
          className="absolute inset-0 bg-[#CCFF00] rounded-full blur-[80px]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.2, scale: 1.2 }}
          transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

    </motion.div>
  );
}
