"use client";

import { AnimatePresence, motion } from "framer-motion"

export function RightArrowAnimation({children}: {children: React.ReactNode}) {
  return (
    <AnimatePresence>
      <motion.div
        whileHover={{ translateX: 10 }}
        transition={{ duration: 0.2 }}
        className="absolute bottom-[50%] right-10 flex flex-row translate-y-[50%]"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
