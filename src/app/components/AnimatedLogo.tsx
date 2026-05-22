'use client';

import React, { useEffect, useRef } from 'react';

interface AnimatedLogoProps {
  size?: number;
  className?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ size = 220, className = '' }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Add advanced animations via JS for morphing glow and orbiting particles
    const outerRing = svg.querySelector('#outer-ring') as SVGElement;
    const innerHex = svg.querySelector('#inner-hex') as SVGElement;
    const centerText = svg.querySelector('#center-text') as SVGElement;
    const orbits = svg.querySelectorAll('.orbit');

    let angle = 0;
    const animate = () => {
      angle += 0.8;

      // Pulsing glow on outer ring
      if (outerRing) {
        const scale = 1 + Math.sin(angle * 0.05) * 0.04;
        outerRing.setAttribute('transform', `scale(${scale})`);
      }

      // Slight morph on hex (scale + rotate for "quantum" feel)
      if (innerHex) {
        const rot = Math.sin(angle * 0.03) * 4;
        innerHex.setAttribute('transform', `rotate(${rot} 100 100)`);
      }

      // Orbiting dots for Quantum Routing visual
      orbits.forEach((orbit, i) => {
        const r = 55 + i * 12;
        const x = 100 + Math.cos((angle + i * 60) * 0.04) * r;
        const y = 100 + Math.sin((angle + i * 60) * 0.04) * r;
        orbit.setAttribute('cx', x.toString());
        orbit.setAttribute('cy', y.toString());
      });

      // Breathing text scale
      if (centerText) {
        const s = 1 + Math.sin(angle * 0.06) * 0.03;
        centerText.setAttribute('transform', `scale(${s})`);
      }

      requestAnimationFrame(animate);
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={{ filter: 'drop-shadow(0 0 30px #00ff88)' }}
    >
      <defs>
        <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00cc6a" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Outer ring - breathing + pulse */}
      <circle
        id="outer-ring"
        cx="100"
        cy="100"
        r="88"
        fill="none"
        stroke="#00ff88"
        strokeWidth="5"
        strokeOpacity="0.95"
      />

      {/* Inner vault hex - morphing */}
      <path
        id="inner-hex"
        d="M100 28 L162 58 L162 122 L100 152 L38 122 L38 58 Z"
        fill="none"
        stroke="#00ff88"
        strokeWidth="5"
      />

      {/* Orbit paths for quantum routing */}
      <circle cx="100" cy="100" r="52" fill="none" stroke="#00ff88" strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="#00ff88" strokeWidth="1" opacity="0.2" />

      {/* Orbiting particles (quantum dots) */}
      <circle className="orbit" cx="152" cy="100" r="4" fill="#00ff88" />
      <circle className="orbit" cx="48" cy="100" r="3.5" fill="#00ff88" />
      <circle className="orbit" cx="100" cy="152" r="3" fill="#00ff88" />

      {/* Central 2 with glow */}
      <text
        id="center-text"
        x="100"
        y="112"
        textAnchor="middle"
        fill="#00ff88"
        fontSize="68"
        fontWeight="900"
        fontFamily="monospace"
        letterSpacing="-4"
      >
        2
      </text>

      {/* Extra accent rings for premium feel */}
      <circle cx="100" cy="100" r="95" fill="none" stroke="#00ff88" strokeWidth="1.5" opacity="0.15" />
    </svg>
  );
};
