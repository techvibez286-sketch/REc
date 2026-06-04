'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export function HeroVisual() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = clientX - window.innerWidth / 2;
      const moveY = clientY - window.innerHeight / 2;
      mouseX.set(moveX);
      mouseY.set(moveY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const springX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const moveX = useTransform(springX, (value) => value / 25);
  const moveY = useTransform(springY, (value) => value / 25);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      style={{ x: moveX, y: moveY }}
      className="relative rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow"
    >
      <div className="absolute -left-24 top-8 h-52 w-52 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute right-[-2rem] top-16 h-24 w-24 rounded-full bg-white/5 blur-3xl" />
      <div className="relative grid gap-6 rounded-[2rem] border border-white/10 bg-[#0c1426]/90 p-6">
      </div>
    </motion.div>
  );
}
