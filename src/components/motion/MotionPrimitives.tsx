import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const QUICK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  text,
  className = '',
  delay = 0,
  as = 'h2',
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const prefersReduced = useReducedMotion();
  const Tag = as;
  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: '100%' }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, delay, ease: CINEMATIC_EASE }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    </div>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  intensity = 38,
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.08]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${containerClassName}`}>
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        style={prefersReduced ? undefined : { y, scale }}
        className={`w-full h-full object-cover will-change-transform ${className}`}
      />
    </div>
  );
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 4,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={prefersReduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 24 });
  const sy = useSpring(y, { stiffness: 320, damping: 24 });

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.14);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.14);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.97 }}
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  className = '',
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function IntroCurtain({ onDone }: { onDone: () => void }) {
  const prefersReduced = useReducedMotion();
  useEffect(() => {
    if (prefersReduced) {
      onDone();
      return;
    }
    const t = window.setTimeout(onDone, 980);
    return () => window.clearTimeout(t);
  }, [onDone, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', opacity: 0.96 }}
      transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1220] text-white"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.28em' }}
          transition={{ duration: 0.62, ease: CINEMATIC_EASE }}
          className="text-3xl sm:text-4xl font-semibold tracking-[0.28em]"
        >
          RENTIFY
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.58, delay: 0.14, ease: CINEMATIC_EASE }}
          className="h-[1px] w-36 origin-left bg-[#D6B36A]"
        />
      </div>
    </motion.div>
  );
}
