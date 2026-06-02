'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Cpu, BarChart3, Code2, TrendingUp } from 'lucide-react';

export default function HeroAnimation() {
  // Define float animation variants for cards
  const floatVariant = (delay: number) => ({
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut' as const,
        delay: delay,
      },
    },
  });

  return (
    <div className="w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[360px] xl:max-w-[400px] 2xl:max-w-[420px] aspect-square bg-transparent relative overflow-hidden flex flex-col items-center justify-center p-4 select-none">
      {/* Inline styles for keyframe animations (dash scrolling, custom pulses) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes lineDash {
          to {
            stroke-dashoffset: -40;
          }
        }
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.08);
          }
        }
        .animate-pulse-glow {
          animation: pulseGlow 6s ease-in-out infinite;
        }
        .animate-dash {
          animation: lineDash 2.5s linear infinite;
        }
        .glow-overlay-light {
          background: radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08) 0%, rgba(168, 85, 247, 0.04) 50%, transparent 100%);
        }
        .grid-bg-light {
          background-size: 24px 24px;
          background-image: 
            linear-gradient(to right, rgba(0, 0, 0, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
        }
      `}} />

      {/* Grid Pattern and Glow matching off-white background */}
      <div className="absolute inset-0 grid-bg-light opacity-80 z-0 pointer-events-none" />
      <div className="absolute inset-0 glow-overlay-light z-0 pointer-events-none" />
      
      {/* Soft glows in corners matching page theme */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none animate-pulse-glow" />

      {/* Subtle telemetry indicators */}
      <div className="absolute top-4 left-4 flex items-center gap-1.5 opacity-30">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping" />
        <span className="text-[9px] font-mono tracking-wider uppercase text-indigo-900 font-bold">SYS_ACTIVE_1.0.8</span>
      </div>
      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 opacity-25 font-mono text-[9px] text-purple-900 tracking-wider font-bold">
        <span>RUNNING_60FPS</span>
      </div>

      {/* SVG Neural Connections Network */}
      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="glowGrad1" x1="200" y1="200" x2="80" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="glowGrad2" x1="200" y1="200" x2="310" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="glowGrad3" x1="200" y1="200" x2="70" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="glowGrad4" x1="200" y1="200" x2="320" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Connection 1: Top-Left (AI Agents) */}
        <path d="M 200 200 Q 120 160, 80 115" stroke="url(#glowGrad1)" strokeWidth="1.2" />
        <path d="M 200 200 Q 120 160, 80 115" stroke="#818CF8" strokeWidth="1.8" strokeDasharray="6 30" strokeDashoffset="0" className="animate-dash" opacity="0.6" />
        
        {/* Connection 2: Top-Right (AI Automation) */}
        <path d="M 200 200 Q 280 150, 310 120" stroke="url(#glowGrad2)" strokeWidth="1.2" />
        <path d="M 200 200 Q 280 150, 310 120" stroke="#EC4899" strokeWidth="1.8" strokeDasharray="6 30" strokeDashoffset="0" className="animate-dash" opacity="0.6" />
        
        {/* Connection 3: Bottom-Left (AI Analytics) */}
        <path d="M 200 200 Q 120 260, 75 300" stroke="url(#glowGrad3)" strokeWidth="1.2" />
        <path d="M 200 200 Q 120 260, 75 300" stroke="#06B6D4" strokeWidth="1.8" strokeDasharray="6 30" strokeDashoffset="0" className="animate-dash" opacity="0.6" />

        {/* Connection 4: Bottom-Right (Web Dev) */}
        <path d="M 200 200 Q 280 250, 320 295" stroke="url(#glowGrad4)" strokeWidth="1.2" />
        <path d="M 200 200 Q 280 250, 320 295" stroke="#10B981" strokeWidth="1.8" strokeDasharray="6 30" strokeDashoffset="0" className="animate-dash" opacity="0.6" />

        {/* Connection 5: Bottom-Center (Business Growth) */}
        <path d="M 200 200 L 200 330" stroke="rgba(0, 0, 0, 0.05)" strokeWidth="1.2" />
        <path d="M 200 200 L 200 330" stroke="#6366F1" strokeWidth="2" strokeDasharray="8 25" strokeDashoffset="0" className="animate-dash" opacity="0.6" />
      </svg>

      {/* Central Pulsing AI Core */}
      <div className="relative z-20 flex items-center justify-center w-32 h-32">
        {/* Outer rotating orbit 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute w-32 h-32 border border-dashed border-indigo-500/15 rounded-full"
        />

        {/* Outer rotating orbit 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute w-26 h-26 border border-dashed border-purple-500/10 rounded-full"
        />

        {/* Soft core glow */}
        <div className="absolute w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500/10 to-purple-600/10 blur-xl opacity-60 animate-pulse-glow" />

        {/* Floating AI Sphere */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-[0_10px_35px_rgba(99,102,241,0.12)] border border-black/10"
        >
          <Brain size={22} className="text-indigo-600 animate-pulse" />
          
          {/* Beacon point */}
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-cyan-400 border-2 border-white flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </span>
        </motion.div>
      </div>

      {/* Floating Holographic Glassmorphism Cards */}

      {/* Card 1: AI Agents (Top-Left) */}
      <motion.div
        variants={floatVariant(0)}
        animate="animate"
        className="absolute left-[2%] top-[10%] z-20"
      >
        <div className="px-3 py-2 rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-2 hover:border-purple-400/40 hover:bg-white/95 transition-all duration-300 group cursor-default">
          <div className="w-6 h-6 rounded-lg bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-600 group-hover:scale-105 transition-transform">
            <Sparkles size={12} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10.5px] font-bold text-[#191919] font-sans tracking-wide">AI Agents</span>
            <span className="text-[7.5px] text-purple-600 font-mono font-bold">AUTONOMOUS</span>
          </div>
        </div>
      </motion.div>

      {/* Card 2: AI Automation (Top-Right) */}
      <motion.div
        variants={floatVariant(0.8)}
        animate="animate"
        className="absolute right-[2%] top-[12%] z-20"
      >
        <div className="px-3 py-2 rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-2 hover:border-pink-400/40 hover:bg-white/95 transition-all duration-300 group cursor-default">
          <div className="w-6 h-6 rounded-lg bg-pink-500/10 flex items-center justify-center border border-pink-500/20 text-pink-600 group-hover:scale-105 transition-transform">
            <Cpu size={12} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10.5px] font-bold text-[#191919] font-sans tracking-wide">Automation</span>
            <span className="text-[7.5px] text-pink-600 font-mono font-bold">FLOW_ACTIVE</span>
          </div>
        </div>
      </motion.div>

      {/* Card 3: AI Analytics (Bottom-Left) */}
      <motion.div
        variants={floatVariant(1.6)}
        animate="animate"
        className="absolute left-[1%] bottom-[18%] z-20"
      >
        <div className="px-3 py-2 rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-2 hover:border-cyan-400/40 hover:bg-white/95 transition-all duration-300 group cursor-default">
          <div className="w-6 h-6 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-600 group-hover:scale-105 transition-transform">
            <BarChart3 size={12} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10.5px] font-bold text-[#191919] font-sans tracking-wide">AI Analytics</span>
            <span className="text-[7.5px] text-cyan-600 font-mono font-bold">98.4% RATE</span>
          </div>
        </div>
      </motion.div>

      {/* Card 4: Web Dev (Bottom-Right) */}
      <motion.div
        variants={floatVariant(2.4)}
        animate="animate"
        className="absolute right-[1%] bottom-[20%] z-20"
      >
        <div className="px-3 py-2 rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-2 hover:border-emerald-400/40 hover:bg-white/95 transition-all duration-300 group cursor-default">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-600 group-hover:scale-105 transition-transform">
            <Code2 size={12} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10.5px] font-bold text-[#191919] font-sans tracking-wide">Web Dev</span>
            <span className="text-[7.5px] text-emerald-600 font-mono font-bold">PROD_READY</span>
          </div>
        </div>
      </motion.div>

      {/* Card 5: Business Growth (Bottom-Center) */}
      <motion.div
        variants={floatVariant(1.2)}
        animate="animate"
        className="absolute bottom-[6%] z-20"
      >
        <div className="px-3.5 py-2 rounded-2xl border border-black/10 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex items-center gap-2 hover:border-indigo-400/40 hover:bg-white/95 transition-all duration-300 group cursor-default">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-600 group-hover:scale-105 transition-transform">
            <TrendingUp size={12} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10.5px] font-bold text-[#191919] font-sans tracking-wide">Business Growth</span>
            <span className="text-[7.5px] text-indigo-600 font-mono font-bold">SCALE_ACTIVE</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
