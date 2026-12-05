import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../styles/fonts';

export const AmbientBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle diagonal background grid motion across all 600 frames
  const gridOffsetX = interpolate(frame, [0, 600], [0, -144], {
    easing: Easing.linear,
  });
  const gridOffsetY = interpolate(frame, [0, 600], [0, -192], {
    easing: Easing.linear,
  });

  // Gentle ambient orb motion
  const orb1X = Math.sin(frame * 0.015) * 90;
  const orb1Y = Math.cos(frame * 0.012) * 110;
  const orb2X = Math.cos(frame * 0.013) * 110;
  const orb2Y = Math.sin(frame * 0.018) * 90;
  const orbPulse = 0.85 + 0.15 * Math.sin(frame * 0.04);

  // Subtle radar sweep rotation
  const radarAngle = interpolate(frame, [0, 600], [0, 180]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        overflow: 'hidden',
      }}
    >
      {/* Base radial depth gradient */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 42%, rgba(28, 12, 16, 0.72) 0%, rgba(9, 9, 13, 0.94) 55%, #050507 100%)',
        }}
      />

      {/* Glowing Ambient Orbs */}
      <div
        style={{
          position: 'absolute',
          top: 260 + orb1Y,
          left: -140 + orb1X,
          width: 760,
          height: 760,
          borderRadius: '9999px',
          background:
            'radial-gradient(circle, rgba(220, 38, 38, 0.24) 0%, rgba(220, 38, 38, 0.06) 45%, transparent 72%)',
          filter: 'blur(64px)',
          transform: `scale(${orbPulse})`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: 180 + orb2Y,
          right: -180 + orb2X,
          width: 820,
          height: 820,
          borderRadius: '9999px',
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(220, 38, 38, 0.12) 42%, transparent 72%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Moving Tactical Grid */}
      <div
        style={{
          position: 'absolute',
          inset: -240,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          transform: `translate3d(${gridOffsetX}px, ${gridOffsetY}px, 0)`,
          maskImage:
            'radial-gradient(ellipse 82% 76% at 50% 50%, rgba(0,0,0,0.95) 25%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 76% at 50% 50%, rgba(0,0,0,0.95) 25%, transparent 92%)',
        }}
      />

      {/* Secondary Micro Dot Grid */}
      <div
        style={{
          position: 'absolute',
          inset: -240,
          backgroundImage:
            'radial-gradient(rgba(239, 68, 68, 0.22) 1.2px, transparent 1.2px)',
          backgroundSize: '96px 96px',
          transform: `translate3d(${gridOffsetX * 0.5}px, ${gridOffsetY * 0.5}px, 0)`,
          opacity: 0.45,
          maskImage:
            'radial-gradient(ellipse 75% 68% at 50% 50%, black 20%, transparent 88%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 68% at 50% 50%, black 20%, transparent 88%)',
        }}
      />

      {/* Subtle Tactical Radar Motif (echoing HeroSection.tsx) */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.16,
          pointerEvents: 'none',
        }}
      >
        <g transform={`translate(540, 960) rotate(${radarAngle})`}>
          <circle
            cx="0"
            cy="0"
            r="340"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="0"
            cy="0"
            r="560"
            fill="none"
            stroke="rgba(239,68,68,0.28)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <line
            x1="-620"
            y1="0"
            x2="620"
            y2="0"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="-620"
            x2="0"
            y2="620"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Subtle Scanline Overlay */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
          opacity: 0.55,
        }}
      />

      {/* Minimal Top & Bottom Technical HUD Framing */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONTS.mono,
          fontSize: 18,
          letterSpacing: '0.12em',
          color: 'rgba(161, 161, 170, 0.55)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '9999px',
              backgroundColor: COLORS.primaryBright,
              boxShadow: '0 0 12px rgba(239, 68, 68, 0.9)',
              opacity: 0.65 + 0.35 * Math.sin(frame * 0.14),
            }}
          />
          <span>TEE.DEV // PORTFOLIO</span>
        </div>
        <span>27.7172° N, 85.3240° E</span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONTS.mono,
          fontSize: 16,
          letterSpacing: '0.14em',
          color: 'rgba(161, 161, 170, 0.4)',
        }}
      >
        <span>TILASHMANEUPANE.COM.NP</span>
        <span>UTC+05:45</span>
      </div>
    </AbsoluteFill>
  );
};
