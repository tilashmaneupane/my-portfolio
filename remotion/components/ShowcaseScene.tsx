import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { COLORS, FONTS } from '../styles/fonts';
import { PortfolioPreviewContent } from './PortfolioPreviewContent';

interface FloatingBadgeProps {
  label: string;
  sublabel?: string;
  accentColor: string;
  icon: React.ReactNode;
  springProgress: number;
  floatPhase: number;
  style: React.CSSProperties;
}

const FloatingBadge: React.FC<FloatingBadgeProps> = ({
  label,
  sublabel,
  accentColor,
  icon,
  springProgress,
  floatPhase,
  style,
}) => {
  const floatY = Math.sin(floatPhase) * 8;
  const scale = interpolate(springProgress, [0, 1], [0.65, 1]);
  const translateY = interpolate(springProgress, [0, 1], [34, 0]) + floatY;

  return (
    <div
      style={{
        position: 'absolute',
        opacity: Math.min(1, springProgress * 1.15),
        transform: `translateY(${translateY}px) scale(${scale})`,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '18px 26px',
        borderRadius: 20,
        background:
          'linear-gradient(135deg, rgba(28, 28, 35, 0.86) 0%, rgba(12, 12, 16, 0.92) 100%)',
        backdropFilter: 'blur(22px)',
        WebkitBackdropFilter: 'blur(22px)',
        border: `1px solid ${accentColor}55`,
        boxShadow: `0 22px 50px rgba(0, 0, 0, 0.65), 0 0 28px ${accentColor}28, inset 0 1px 0 rgba(255, 255, 255, 0.2)`,
        zIndex: 30,
        ...style,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: `${accentColor}22`,
          border: `1px solid ${accentColor}66`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accentColor,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {sublabel ? (
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              letterSpacing: '0.1em',
              color: COLORS.textSecondary,
              textTransform: 'uppercase',
            }}
          >
            {sublabel}
          </span>
        ) : null}
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 25,
            fontWeight: 700,
            color: COLORS.textPrimary,
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

export const ShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame(); // Local frame 0..255 (global 140..395)
  const { fps } = useVideoConfig();

  // Entrance (frames 0 -> 32)
  const enterProgress = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Exit (frames 232 -> 254)
  const exitProgress = interpolate(frame, [232, 254], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const sceneOpacity = Math.min(enterProgress * 1.2, 1) * (1 - exitProgress);
  const sceneScale =
    interpolate(enterProgress, [0, 1], [0.9, 1]) *
    interpolate(exitProgress, [0, 1], [1, 1.08]);

  // Browser 3D glide-in + subtle continuous orbital tilt
  const browserSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 120, mass: 1 },
  });
  const browserSlideX = interpolate(browserSpring, [0, 1], [-120, 0]);
  const browserSlideY = interpolate(browserSpring, [0, 1], [180, 0]);
  const browserRotateY = interpolate(frame, [0, 255], [16, 8]);
  const browserRotateX = interpolate(frame, [0, 255], [8, 4]);

  // Smartphone 3D glide-in (staggered slightly after browser)
  const phoneSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 15, stiffness: 130, mass: 0.95 },
  });
  const phoneSlideX = interpolate(phoneSpring, [0, 1], [140, 0]);
  const phoneSlideY = interpolate(phoneSpring, [0, 1], [240, 0]);
  const phoneRotateY = interpolate(frame, [0, 255], [-18, -11]);
  const phoneRotateX = interpolate(frame, [0, 255], [7, 3]);

  // Synchronized smooth portfolio scroll (frames 32 -> 225)
  const scrollProgress = interpolate(frame, [32, 225], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const desktopScrollY = interpolate(scrollProgress, [0, 1], [0, 320]);
  const mobileScrollY = interpolate(scrollProgress, [0, 1], [0, 460]);

  // Floating glassmorphism badges spring physics
  const badge1Spring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 11, stiffness: 185, mass: 0.78 },
  });
  const badge2Spring = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: { damping: 11, stiffness: 185, mass: 0.78 },
  });
  const badge3Spring = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: { damping: 11, stiffness: 185, mass: 0.78 },
  });

  // Top section label entrance
  const headerSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        transform: `scale(${sceneScale})`,
        perspective: 1800,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Subtle Showcase Header Tag */}
      <div
        style={{
          position: 'absolute',
          top: 154,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 9999,
          backgroundColor: 'rgba(24, 24, 27, 0.75)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(16px)',
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-24, 0])}px)`,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 99,
            backgroundColor: COLORS.primaryBright,
            boxShadow: '0 0 12px #EF4444',
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            letterSpacing: '0.1em',
            color: '#E4E4E7',
          }}
        >
          LIVE PORTFOLIO SHOWCASE
        </span>
      </div>

      {/* 3D Browser Frame (Desktop View) */}
      <div
        style={{
          position: 'absolute',
          top: 390,
          left: 68,
          width: 790,
          height: 610,
          borderRadius: 22,
          backgroundColor: '#121216',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow:
            '0 45px 95px rgba(0, 0, 0, 0.8), 0 0 55px rgba(220, 38, 38, 0.18)',
          overflow: 'hidden',
          opacity: browserSpring,
          transform: `
            translate3d(${browserSlideX}px, ${browserSlideY}px, 0)
            rotateY(${browserRotateY}deg)
            rotateX(${browserRotateX}deg)
            rotateZ(-2.2deg)
          `,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Browser Chrome Bar */}
        <div
          style={{
            height: 48,
            padding: '0 18px',
            background:
              'linear-gradient(180deg, rgba(39, 39, 46, 0.96) 0%, rgba(24, 24, 29, 0.96) 100%)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', gap: 7 }}>
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: '#EF4444' }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: '#F59E0B' }} />
            <span style={{ width: 11, height: 11, borderRadius: 99, backgroundColor: '#10B981' }} />
          </div>

          <div
            style={{
              flex: 1,
              height: 28,
              borderRadius: 8,
              backgroundColor: 'rgba(9, 9, 11, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: '#D4D4D8',
            }}
          >
            <span style={{ color: COLORS.accentEmerald, fontSize: 12 }}>●</span>
            <span>https://tilashmaneupane.com.np</span>
          </div>
        </div>

        {/* Browser Viewport */}
        <div style={{ height: 562, overflow: 'hidden', position: 'relative' }}>
          <PortfolioPreviewContent variant="desktop" scrollY={desktopScrollY} />
        </div>
      </div>

      {/* 3D Smartphone Frame (Mobile Responsive View) */}
      <div
        style={{
          position: 'absolute',
          top: 720,
          right: 76,
          width: 390,
          height: 790,
          borderRadius: 52,
          padding: 13,
          background:
            'linear-gradient(145deg, #3F3F46 0%, #18181B 45%, #27272A 100%)',
          border: '1px solid rgba(255, 255, 255, 0.24)',
          boxShadow:
            '0 50px 110px rgba(0, 0, 0, 0.88), 0 0 60px rgba(220, 38, 38, 0.25), inset 0 0 0 2px rgba(0, 0, 0, 0.7)',
          opacity: phoneSpring,
          transform: `
            translate3d(${phoneSlideX}px, ${phoneSlideY}px, 80px)
            rotateY(${phoneRotateY}deg)
            rotateX(${phoneRotateX}deg)
            rotateZ(2.5deg)
          `,
          transformStyle: 'preserve-3d',
          zIndex: 20,
        }}
      >
        {/* Phone Screen */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 40,
            backgroundColor: '#09090B',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Dynamic Island & Status Bar */}
          <div
            style={{
              height: 44,
              padding: '10px 22px 0',
              backgroundColor: '#18181B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                fontWeight: 600,
                color: '#F4F4F5',
              }}
            >
              9:41
            </span>
            <div
              style={{
                width: 104,
                height: 24,
                borderRadius: 99,
                backgroundColor: '#000000',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: '#A1A1AA',
              }}
            >
              5G
            </span>
          </div>

          {/* Mobile URL Pill */}
          <div
            style={{
              padding: '6px 14px 8px',
              backgroundColor: '#18181B',
              borderBottom: '1px solid #27272A',
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '4px 10px',
                borderRadius: 99,
                backgroundColor: '#09090B',
                border: '1px solid #27272A',
                textAlign: 'center',
                fontFamily: FONTS.mono,
                fontSize: 11,
                color: '#A1A1AA',
              }}
            >
              tilashmaneupane.com.np
            </div>
          </div>

          {/* Scrolling Mobile Content */}
          <div style={{ height: 684, overflow: 'hidden' }}>
            <PortfolioPreviewContent variant="mobile" scrollY={mobileScrollY} />
          </div>

          {/* Glass Glare Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 38%, transparent 100%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Floating Glassmorphism Badge 1: Tech Stack */}
      <FloatingBadge
        label="HTML5 • CSS3 • JavaScript"
        sublabel="Core Stack"
        accentColor={COLORS.primaryBright}
        springProgress={badge1Spring}
        floatPhase={frame * 0.055}
        style={{
          top: 268,
          left: 58,
        }}
        icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M8 9L4 12L8 15M16 9L20 12L16 15M13.5 6L10.5 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
      />

      {/* Floating Glassmorphism Badge 2: Responsive Web */}
      <FloatingBadge
        label="Responsive Web"
        sublabel="Mobile & Desktop"
        accentColor={COLORS.accentCyan}
        springProgress={badge2Spring}
        floatPhase={frame * 0.055 + 1.8}
        style={{
          top: 595,
          right: 54,
        }}
        icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="14"
              height="11"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="14"
              y="9"
              width="7"
              height="11"
              rx="1.5"
              fill="#09090B"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        }
      />

      {/* Floating Glassmorphism Badge 3: Open to Internships & Roles */}
      <FloatingBadge
        label="Open to Internships & Roles"
        sublabel="Availability"
        accentColor={COLORS.accentEmerald}
        springProgress={badge3Spring}
        floatPhase={frame * 0.055 + 3.4}
        style={{
          bottom: 245,
          left: 58,
        }}
        icon={
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              backgroundColor: COLORS.accentEmerald,
              boxShadow: '0 0 16px rgba(52, 211, 153, 0.95)',
            }}
          />
        }
      />
    </AbsoluteFill>
  );
};
