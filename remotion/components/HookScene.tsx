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

const TERMINAL_TEXT = 'TEE.DEV';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Overall scene exit (frames 132 -> 152)
  const exitProgress = interpolate(frame, [132, 152], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const sceneOpacity = 1 - exitProgress;
  const sceneScale = interpolate(exitProgress, [0, 1], [1, 0.92]);
  const sceneTranslateY = interpolate(exitProgress, [0, 1], [0, -70]);

  // Terminal container entrance
  const terminalEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.85 },
  });

  // Typewriter progress for "TEE.DEV" (frames 12 -> 42)
  const typedCount = Math.floor(
    interpolate(frame, [12, 42], [0, TERMINAL_TEXT.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedText = TERMINAL_TEXT.slice(0, typedCount);

  // Glowing cursor blink (solid while typing, blinking after)
  const isTyping = frame >= 12 && frame <= 44;
  const cursorOpacity = isTyping
    ? 1
    : Math.sin((frame - 44) * 0.25) > -0.2
      ? 1
      : 0.2;

  // Terminal glides up to header position once typing finishes (frames 46 -> 68)
  const terminalLift = interpolate(frame, [46, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const terminalY = interpolate(terminalLift, [0, 1], [140, -18]);
  const terminalScale = interpolate(terminalLift, [0, 1], [1.12, 0.92]);

  // Kinetic pop-ins
  const hiSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.75 },
  });

  const firstNameSpring = spring({
    frame: Math.max(0, frame - 61),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.8 },
  });

  const lastNameSpring = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.8 },
  });

  const subtitleSpring = spring({
    frame: Math.max(0, frame - 84),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.85 },
  });

  // Underline accent bar sweep
  const accentWidth = interpolate(frame, [76, 108], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 72px',
        opacity: sceneOpacity,
        transform: `translateY(${sceneTranslateY}px) scale(${sceneScale})`,
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 36,
        }}
      >
        {/* Glowing Terminal Typing Card */}
        <div
          style={{
            transform: `translateY(${terminalY}px) scale(${terminalEntrance * terminalScale})`,
            opacity: terminalEntrance,
            background:
              'linear-gradient(145deg, rgba(24, 24, 30, 0.84) 0%, rgba(12, 12, 16, 0.92) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 24,
            padding: '22px 38px 26px',
            boxShadow:
              '0 24px 64px rgba(0, 0, 0, 0.65), 0 0 42px rgba(220, 38, 38, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
            minWidth: 480,
          }}
        >
          {/* Mini Terminal Top Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 16,
              paddingBottom: 12,
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '9999px',
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 10px rgba(239, 68, 68, 0.8)',
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '9999px',
                  backgroundColor: '#3F3F46',
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '9999px',
                  backgroundColor: '#3F3F46',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                letterSpacing: '0.1em',
                color: COLORS.textMuted,
              }}
            >
              zsh — ~/init
            </span>
          </div>

          {/* Typed Prompt */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              fontFamily: FONTS.mono,
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            <span style={{ color: COLORS.primaryBright }}>&gt;_</span>
            <span
              style={{
                color: COLORS.textPrimary,
                textShadow: '0 0 24px rgba(255, 255, 255, 0.25)',
              }}
            >
              {typedText}
            </span>
            {/* Glowing Terminal Cursor */}
            <span
              style={{
                display: 'inline-block',
                width: 22,
                height: 52,
                borderRadius: 4,
                backgroundColor: COLORS.primaryBright,
                opacity: cursorOpacity,
                boxShadow:
                  '0 0 18px #EF4444, 0 0 38px rgba(239, 68, 68, 0.85), inset 0 0 8px rgba(255, 255, 255, 0.75)',
              }}
            />
          </div>
        </div>

        {/* Bold Kinetic Headline Pop-In */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{ overflow: 'hidden', padding: '6px 12px' }}>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 44,
                fontWeight: 600,
                color: COLORS.textSecondary,
                letterSpacing: '-0.01em',
                opacity: hiSpring,
                transform: `translateY(${interpolate(hiSpring, [0, 1], [64, 0])}px) scale(${interpolate(hiSpring, [0, 1], [0.9, 1])})`,
              }}
            >
              Hi, I&apos;m
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              lineHeight: 1.02,
            }}
          >
            <div style={{ overflow: 'hidden', padding: '4px 16px' }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 108,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  color: COLORS.textPrimary,
                  textShadow: '0 12px 44px rgba(0, 0, 0, 0.7)',
                  opacity: firstNameSpring,
                  transform: `translateY(${interpolate(firstNameSpring, [0, 1], [110, 0])}px) scale(${interpolate(firstNameSpring, [0, 1], [0.85, 1])})`,
                }}
              >
                Tilashma
              </div>
            </div>

            <div style={{ overflow: 'hidden', padding: '4px 16px 10px' }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 108,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  background:
                    'linear-gradient(135deg, #FFFFFF 20%, #FCA5A5 68%, #EF4444 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 8px 32px rgba(220, 38, 38, 0.35))',
                  opacity: lastNameSpring,
                  transform: `translateY(${interpolate(lastNameSpring, [0, 1], [110, 0])}px) scale(${interpolate(lastNameSpring, [0, 1], [0.85, 1])})`,
                }}
              >
                Neupane
              </div>
            </div>
          </div>

          {/* Glowing Divider Bar */}
          <div
            style={{
              width: accentWidth,
              height: 4,
              borderRadius: 9999,
              marginTop: 10,
              background:
                'linear-gradient(90deg, transparent 0%, #EF4444 50%, transparent 100%)',
              boxShadow: '0 0 22px rgba(239, 68, 68, 0.85)',
            }}
          />
        </div>

        {/* Subtitle Glassmorphism Pill */}
        <div
          style={{
            marginTop: 14,
            opacity: subtitleSpring,
            transform: `translateY(${interpolate(subtitleSpring, [0, 1], [44, 0])}px) scale(${interpolate(subtitleSpring, [0, 1], [0.88, 1])})`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            padding: '20px 36px',
            borderRadius: 9999,
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(24, 24, 27, 0.72) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow:
              '0 18px 46px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '9999px',
              backgroundColor: COLORS.accentEmerald,
              boxShadow: '0 0 14px rgba(52, 211, 153, 0.9)',
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 27,
              fontWeight: 500,
              letterSpacing: '0.02em',
              color: '#F4F4F5',
            }}
          >
            Frontend Developer • Kathmandu, Nepal
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
