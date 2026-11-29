import React from 'react';

/**
 * Lightweight CSS + SVG Fallback Background used when:
 * - WebGL is unavailable
 * - User prefers reduced motion
 * - Device is constrained
 */
export default function FallbackTechBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden bg-[#050B18]"
    >
      {/* Ambient Radial Lighting */}
      <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-royal-blue/20 blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] rounded-full bg-cyan-electric/12 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-soft-purple/15 blur-3xl" />

      {/* PCB Grid */}
      <div className="absolute inset-0 pcb-grid-bg opacity-65" />

      {/* Animated SVG Circuit Nodes */}
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full opacity-30"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 80 220 H 360 L 440 300 H 820 L 920 200 H 1340"
          stroke="#00E5FF"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <path
          d="M 120 640 H 460 L 540 560 H 980 L 1080 660 H 1360"
          stroke="#2563EB"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <circle cx="360" cy="220" r="4" fill="#00E5FF" className="fallback-node-pulse" />
        <circle cx="820" cy="300" r="4" fill="#2563EB" className="fallback-node-pulse" />
        <circle cx="540" cy="560" r="4" fill="#8B5CF6" className="fallback-node-pulse" />
        <circle cx="1080" cy="660" r="4" fill="#00E5FF" className="fallback-node-pulse" />
      </svg>
    </div>
  );
}
