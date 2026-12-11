import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';

interface IntroCurtainProps {
  storeName: string;
  city: string;
  onFinish: () => void;
}

export function IntroCurtain({
  storeName,
  city,
  onFinish,
}: IntroCurtainProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onFinish();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-[100] bg-[#0D1310] text-[#F4F2EE] flex flex-col items-center justify-center overflow-hidden select-none print:hidden"
      role="dialog"
      aria-label={`Bienvenida a ${storeName}`}
    >
      <motion.img
        src={HERO_IMAGE.src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 0.2, scale: 1.03 }}
        transition={{ duration: 4.2, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-[2px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(27,59,43,0.48) 0%, rgba(13,19,16,0.88) 58%, rgba(10,14,12,0.97) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
        <svg
          viewBox="0 0 260 112"
          fill="none"
          className="w-52 sm:w-64 h-24 mb-4 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="homeRoof" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E6D5B8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#F5E9D3" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E6D5B8" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <motion.path
            d="M 22 72 L 130 16 L 238 72"
            stroke="url(#homeRoof)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.path
            d="M 62 66 L 62 98 L 198 98 L 198 66"
            stroke="#E6D5B8"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.55, duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.rect
            x="116"
            y="54"
            width="28"
            height="28"
            rx="3"
            stroke="#F5E9D3"
            strokeWidth="1.5"
            fill="rgba(245, 233, 211, 0.14)"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />

          <motion.path
            d="M 130 54 L 130 82 M 116 68 L 144 68"
            stroke="#F5E9D3"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.45, duration: 0.7 }}
          />
        </svg>

        <motion.h2
          initial={{ opacity: 0, scale: 0.88, letterSpacing: '0.18em' }}
          animate={{ opacity: 1, scale: 1, letterSpacing: '-0.025em' }}
          transition={{
            delay: 0.85,
            duration: 1.35,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="font-serif font-normal text-5xl sm:text-7xl tracking-[-0.025em] text-[#F8F6F2]"
        >
          {storeName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 0.92, y: 0 }}
          transition={{ delay: 1.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-sm sm:text-base tracking-wide text-[#E5E0D5]"
        >
          Menos cosas. Mejor hogar · Muebles hechos para vivirlos
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.68 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-1.5 text-xs tracking-widest uppercase text-[#C9C4B8]"
        >
          {city} y envíos a todo el Perú
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.8, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 h-[2px] w-44 origin-left rounded-full bg-gradient-to-r from-[#E6D5B8] to-[#74A088]"
        />
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="absolute bottom-8 right-8 z-20 inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium text-[#E5E2DC] bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-md transition-colors cursor-pointer whitespace-nowrap"
      >
        <Play className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Entrar al catálogo</span>
      </button>
    </motion.div>
  );
}
