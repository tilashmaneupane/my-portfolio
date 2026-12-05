import React from 'react';
import { Img, staticFile } from 'remotion';
import { COLORS, FONTS } from '../styles/fonts';

interface PortfolioPreviewContentProps {
  variant: 'desktop' | 'mobile';
  scrollY: number;
}

const FOCUS_DOMAINS = [
  { title: 'Systems & Logic Programming', tag: 'C / C++' },
  { title: 'Frontend & Web Foundations', tag: 'HTML / CSS' },
  { title: 'Linux & Virtualized Labs', tag: 'KVM / NETS' },
  { title: 'Full-Stack Builds', tag: 'HARDENED APPS' },
];

export const PortfolioPreviewContent: React.FC<PortfolioPreviewContentProps> = ({
  variant,
  scrollY,
}) => {
  const isMobile = variant === 'mobile';

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: '#09090B',
        color: '#F4F4F5',
        fontFamily: FONTS.body,
        transform: `translateY(-${scrollY}px)`,
      }}
    >
      {/* Navbar */}
      <div
        style={{
          height: isMobile ? 42 : 52,
          padding: isMobile ? '0 14px' : '0 26px',
          borderBottom: '1px solid #27272A',
          backgroundColor: '#18181B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isMobile ? 20 : 24,
              height: isMobile ? 20 : 24,
              backgroundColor: '#F4F4F5',
              color: '#09090B',
              fontFamily: FONTS.mono,
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
            }}
          >
            &gt;_
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: isMobile ? 11 : 13,
              fontWeight: 600,
              color: '#F4F4F5',
            }}
          >
            Tilashma Neupane
          </span>
        </div>

        {isMobile ? (
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span
              style={{
                width: 22,
                height: 22,
                border: '1px solid #3F3F46',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                color: '#A1A1AA',
              }}
            >
              ≡
            </span>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontFamily: FONTS.mono,
              fontSize: 11,
              color: '#A1A1AA',
            }}
          >
            <span>Projects</span>
            <span>Achievements</span>
            <span>Blog</span>
            <span>Education</span>
            <span
              style={{
                padding: '4px 10px',
                border: '1px solid #DC2626',
                color: '#F87171',
                borderRadius: 4,
              }}
            >
              Contact
            </span>
          </div>
        )}
      </div>

      {/* Hero Section */}
      <div
        style={{
          padding: isMobile ? '22px 16px' : '32px 28px',
          borderBottom: '1px solid #27272A',
          backgroundImage: `
            linear-gradient(to right, rgba(39, 39, 42, 0.55) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(39, 39, 42, 0.55) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? 18 : 24,
          alignItems: isMobile ? 'stretch' : 'center',
        }}
      >
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              alignSelf: 'flex-start',
              padding: '4px 8px',
              backgroundColor: 'rgba(69, 10, 10, 0.9)',
              border: '1px solid #DC2626',
              borderRadius: 3,
              fontFamily: FONTS.mono,
              fontSize: isMobile ? 8 : 10,
              color: '#FCA5A5',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '9999px',
                backgroundColor: '#EF4444',
              }}
            />
            <span>[ STATUS: CYBERSECURITY &amp; DEVELOPMENT ]</span>
          </div>

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: isMobile ? 24 : 34,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#FAFAFA',
            }}
          >
            Tilashma Neupane
          </div>

          <div
            style={{
              fontSize: isMobile ? 10.5 : 12,
              lineHeight: 1.5,
              color: '#A1A1AA',
            }}
          >
            Cybersecurity learner and developer building core foundations in
            systems programming, frontend web, and isolated Linux labs.
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <div
              style={{
                padding: isMobile ? '7px 12px' : '8px 16px',
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                fontFamily: FONTS.mono,
                fontSize: isMobile ? 10 : 11,
                fontWeight: 600,
                borderRadius: 3,
              }}
            >
              Explore Projects →
            </div>
            <div
              style={{
                padding: isMobile ? '7px 10px' : '8px 12px',
                backgroundColor: '#18181B',
                border: '1px solid #3F3F46',
                color: '#E4E4E7',
                fontFamily: FONTS.mono,
                fontSize: isMobile ? 10 : 11,
                borderRadius: 3,
              }}
            >
              GitHub
            </div>
          </div>
        </div>

        {/* Recon Terminal Card */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#18181B',
            border: '1px solid #3F3F46',
            position: 'relative',
          }}
        >
          <div
            style={{
              padding: '7px 12px',
              backgroundColor: '#27272A',
              borderBottom: '1px solid #3F3F46',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: FONTS.mono,
              fontSize: isMobile ? 9 : 10,
            }}
          >
            <div style={{ display: 'flex', gap: 4 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: '#DC2626' }} />
              <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: '#52525B' }} />
              <span style={{ width: 7, height: 7, borderRadius: 99, backgroundColor: '#52525B' }} />
            </div>
            <span style={{ color: '#A1A1AA' }}>recon_profile.sh</span>
            <span style={{ color: '#FCA5A5' }}>ACTIVE</span>
          </div>

          <div style={{ padding: isMobile ? 12 : 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: isMobile ? 9 : 10,
                paddingBottom: 6,
                borderBottom: '1px solid #27272A',
              }}
            >
              <span style={{ color: '#EF4444' }}>root@tilashma:~#</span> ./list-domains
            </div>

            {FOCUS_DOMAINS.map((item) => (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 99,
                      backgroundColor: '#EF4444',
                    }}
                  />
                  <span style={{ fontSize: isMobile ? 9.5 : 11, fontWeight: 600 }}>
                    {item.title}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: isMobile ? 8.5 : 9.5,
                    color: '#A1A1AA',
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}

            <div
              style={{
                marginTop: 4,
                paddingTop: 6,
                borderTop: '1px solid #27272A',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: FONTS.mono,
                fontSize: isMobile ? 8.5 : 9.5,
              }}
            >
              <span style={{ color: '#A1A1AA' }}>KATHMANDU, NP</span>
              <span style={{ color: '#EF4444' }}>ONLINE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div
        style={{
          padding: isMobile ? '20px 16px' : '26px 28px',
          borderBottom: '1px solid #27272A',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: isMobile ? 9 : 10,
            color: '#EF4444',
            letterSpacing: '0.12em',
            marginBottom: 4,
          }}
        >
          // ACHIEVEMENTS &amp; RECOGNITION
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: isMobile ? 17 : 22,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          Competitive Milestones
        </div>

        <div
          style={{
            backgroundColor: '#18181B',
            border: '1px solid #27272A',
            padding: isMobile ? 12 : 16,
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: 14,
            alignItems: 'center',
          }}
        >
          <Img
            src={staticFile('images/achievements/she-codes.jpg')}
            style={{
              width: isMobile ? '100%' : 170,
              height: isMobile ? 110 : 115,
              objectFit: 'cover',
              borderRadius: 4,
              border: '1px solid #3F3F46',
            }}
          />
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span
                style={{
                  padding: '2px 8px',
                  backgroundColor: 'rgba(220, 38, 38, 0.2)',
                  border: '1px solid #DC2626',
                  color: '#FCA5A5',
                  fontFamily: FONTS.mono,
                  fontSize: 9,
                  fontWeight: 600,
                }}
              >
                1st Place Winner
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 9,
                  color: '#A1A1AA',
                }}
              >
                C++
              </span>
            </div>
            <div style={{ fontFamily: FONTS.display, fontSize: isMobile ? 13 : 15, fontWeight: 700 }}>
              SHE Codes — Logical Problem Solving
            </div>
            <div style={{ fontSize: isMobile ? 10 : 11, color: '#A1A1AA', lineHeight: 1.45 }}>
              Team Code Red • CSITAN &amp; PK IT Club — algorithmic and logic
              challenges solved in C++.
            </div>
          </div>
        </div>
      </div>

      {/* Education & Stack Preview */}
      <div
        style={{
          padding: isMobile ? '20px 16px' : '26px 28px',
          borderBottom: '1px solid #27272A',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: isMobile ? 9 : 10,
            color: COLORS.primaryBright,
            letterSpacing: '0.12em',
            marginBottom: 4,
          }}
        >
          // ACADEMIC PATH
        </div>
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: isMobile ? 17 : 22,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          Education &amp; Foundations
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              backgroundColor: '#18181B',
              border: '1px solid rgba(220, 38, 38, 0.5)',
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: isMobile ? 12 : 14, fontWeight: 700 }}>
                BSc. CSIT (3rd Semester)
              </div>
              <div style={{ fontSize: isMobile ? 10 : 11, color: '#A1A1AA' }}>
                Texas International College
              </div>
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 9,
                color: '#4ADE80',
                padding: '3px 8px',
                backgroundColor: 'rgba(34, 197, 94, 0.12)',
                borderRadius: 4,
              }}
            >
              CURRENT
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#18181B',
              border: '1px solid #27272A',
              padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: isMobile ? 12 : 14, fontWeight: 600 }}>
              Higher Secondary (+2 / Grade 12)
            </div>
            <div style={{ fontSize: isMobile ? 10 : 11, color: '#A1A1AA' }}>
              Kathmandu Model College, Bagbazar
            </div>
          </div>
        </div>
      </div>

      {/* Footer Band */}
      <div
        style={{
          padding: isMobile ? '18px 16px' : '22px 28px',
          backgroundColor: '#111115',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONTS.mono,
          fontSize: isMobile ? 9 : 11,
          color: '#71717A',
        }}
      >
        <span>tilashmaneupane.com.np</span>
        <span style={{ color: '#EF4444' }}>[ OPEN TO COLLAB ]</span>
      </div>
    </div>
  );
};
