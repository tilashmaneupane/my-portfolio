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

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame(); // Local frames 0..215 (global 385..600)
  const { fps } = useVideoConfig();

  // Clean zoom-in into the interactive card
  const zoomIn = interpolate(frame, [0, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Subtle continuous camera push throughout Scene 3
  const microPush = interpolate(frame, [34, 215], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const cardScale = interpolate(zoomIn, [0, 1], [0.76, 1]) * microPush;
  const cardOpacity = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Staggered typography inside the interactive card
  const badgeSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const line1Spring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.85 },
  });

  const line2Spring = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.85 },
  });

  const line3Spring = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.85 },
  });

  // Pill button entrance
  const buttonEntrance = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });

  // Shimmer sweep across pill button (frames 88 -> 132)
  const shimmerX = interpolate(frame, [88, 132], [-220, 740], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  // Cursor glide toward button (frames 102 -> 150)
  const cursorGlide = interpolate(frame, [102, 150], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorOpacity = interpolate(frame, [102, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(cursorGlide, [0, 1], [230, 0]);
  const cursorY = interpolate(cursorGlide, [0, 1], [210, 0]);

  // Click moment at frame 154
  const clickDown = interpolate(frame, [152, 158, 174], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const buttonClickScale = 1 - clickDown * 0.055;
  const cursorClickScale = 1 - clickDown * 0.16;

  // Click ripple expansion (frames 155 -> 208)
  const ripple1 = interpolate(frame, [155, 202], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const ripple2 = interpolate(frame, [162, 208], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Button glow boost on click
  const clickGlowBoost = interpolate(frame, [154, 165, 205], [0, 1, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 64px',
      }}
    >
      {/* Interactive Glassmorphism CTA Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          borderRadius: 36,
          padding: '68px 56px 72px',
          position: 'relative',
          overflow: 'hidden',
          opacity: cardOpacity,
          transform: `scale(${cardScale})`,
          background:
            'linear-gradient(155deg, rgba(28, 28, 35, 0.86) 0%, rgba(12, 12, 16, 0.94) 100%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow:
            '0 42px 110px rgba(0, 0, 0, 0.78), 0 0 80px rgba(220, 38, 38, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 38,
        }}
      >
        {/* Ambient Inner Card Spotlight */}
        <div
          style={{
            position: 'absolute',
            top: -160,
            left: '50%',
            width: 680,
            height: 420,
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(circle, rgba(220, 38, 38, 0.24) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Badge inside Card */}
        <div
          style={{
            opacity: badgeSpring,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [24, 0])}px)`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 9999,
            backgroundColor: 'rgba(220, 38, 38, 0.14)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#FCA5A5',
          }}
        >
          <span>&gt;_ TEE.DEV</span>
          <span style={{ opacity: 0.45 }}>•</span>
          <span>AVAILABLE FOR WORK</span>
        </div>

        {/* Main CTA Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            lineHeight: 1.08,
          }}
        >
          <div style={{ overflow: 'hidden', padding: '4px 8px' }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: COLORS.textPrimary,
                opacity: line1Spring,
                transform: `translateY(${interpolate(line1Spring, [0, 1], [80, 0])}px)`,
              }}
            >
              Let&apos;s build
            </div>
          </div>

          <div style={{ overflow: 'hidden', padding: '4px 8px' }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: COLORS.textPrimary,
                opacity: line2Spring,
                transform: `translateY(${interpolate(line2Spring, [0, 1], [80, 0])}px)`,
              }}
            >
              something{' '}
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #FFFFFF 0%, #FCA5A5 45%, #EF4444 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 6px 26px rgba(239, 68, 68, 0.45))',
                }}
              >
                brilliant
              </span>
            </div>
          </div>

          <div style={{ overflow: 'hidden', padding: '4px 8px' }}>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: COLORS.textPrimary,
                opacity: line3Spring,
                transform: `translateY(${interpolate(line3Spring, [0, 1], [80, 0])}px)`,
              }}
            >
              together
            </div>
          </div>
        </div>

        {/* Glowing Pill Button + Click Ripple + Cursor */}
        <div
          style={{
            position: 'relative',
            marginTop: 14,
            opacity: buttonEntrance,
            transform: `scale(${buttonEntrance * buttonClickScale})`,
          }}
        >
          {/* Glowing Pill Button */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 18,
              padding: '26px 46px',
              borderRadius: 9999,
              background:
                'linear-gradient(135deg, #DC2626 0%, #EF4444 52%, #B91C1C 100%)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: `
                0 18px 48px rgba(0, 0, 0, 0.6),
                0 0 ${44 + clickGlowBoost * 34}px rgba(239, 68, 68, ${0.58 + clickGlowBoost * 0.32}),
                inset 0 1px 1px rgba(255, 255, 255, 0.45)
              `,
            }}
          >
            {/* Shimmer Sweep */}
            <div
              style={{
                position: 'absolute',
                top: -40,
                bottom: -40,
                left: shimmerX,
                width: 110,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.38) 50%, transparent 100%)',
                transform: 'skewX(-24deg)',
                pointerEvents: 'none',
              }}
            />

            {/* Globe Icon */}
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              style={{ color: '#FFFFFF', flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
              <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.8" />
              <line x1="3.5" y1="9" x2="20.5" y2="9" stroke="currentColor" strokeWidth="1.8" />
              <line x1="3.5" y1="15" x2="20.5" y2="15" stroke="currentColor" strokeWidth="1.8" />
            </svg>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '0.01em',
                color: '#FFFFFF',
              }}
            >
              tilashmaneupane.com.np
            </span>

            {/* Arrow Icon */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              style={{ color: '#FFFFFF', flexShrink: 0 }}
            >
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Click Anchor Point (right-center of pill button) */}
          <div
            style={{
              position: 'absolute',
              right: 84,
              bottom: 18,
              width: 0,
              height: 0,
              pointerEvents: 'none',
            }}
          >
            {/* Subtle Click Ripple Ring 1 */}
            {frame >= 155 ? (
              <div
                style={{
                  position: 'absolute',
                  left: -10,
                  top: -10,
                  width: 20,
                  height: 20,
                  borderRadius: '9999px',
                  border: '2.5px solid rgba(255, 255, 255, 0.9)',
                  boxShadow: '0 0 22px rgba(239, 68, 68, 0.9)',
                  transform: `scale(${interpolate(ripple1, [0, 1], [0.4, 7.5])})`,
                  opacity: interpolate(ripple1, [0, 0.25, 1], [0.9, 0.7, 0]),
                }}
              />
            ) : null}

            {/* Subtle Click Ripple Ring 2 */}
            {frame >= 162 ? (
              <div
                style={{
                  position: 'absolute',
                  left: -10,
                  top: -10,
                  width: 20,
                  height: 20,
                  borderRadius: '9999px',
                  border: '2px solid rgba(252, 165, 165, 0.8)',
                  transform: `scale(${interpolate(ripple2, [0, 1], [0.4, 9.8])})`,
                  opacity: interpolate(ripple2, [0, 0.2, 1], [0.75, 0.5, 0]),
                }}
              />
            ) : null}

            {/* Animated Vector Mouse Cursor */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                opacity: cursorOpacity,
                transform: `translate3d(${cursorX}px, ${cursorY}px, 0) scale(${cursorClickScale})`,
                filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.75))',
              }}
            >
              <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
                <path
                  d="M6 4L25 16.5L16.2 18.4L12.6 27L6 4Z"
                  fill="#FFFFFF"
                  stroke="#09090B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Subtle Sub-caption */}
        <div
          style={{
            marginTop: 8,
            fontFamily: FONTS.mono,
            fontSize: 19,
            letterSpacing: '0.08em',
            color: COLORS.textSecondary,
            opacity: buttonEntrance * 0.85,
          }}
        >
          PORTFOLIO • PROJECTS • CONTACT
        </div>
      </div>
    </AbsoluteFill>
  );
};
