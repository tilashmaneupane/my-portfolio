import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AmbientBackground } from './components/AmbientBackground';
import { HookScene } from './components/HookScene';
import { ShowcaseScene } from './components/ShowcaseScene';
import { CtaScene } from './components/CtaScene';

export const InstaPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#07070A' }}>
      {/* Persistent dark-mode tech grid & glowing ambient background */}
      <AmbientBackground />

      {/* 0s – 2.5s: Hook (TEE.DEV terminal + kinetic intro) */}
      <Sequence from={0} durationInFrames={154}>
        <HookScene />
      </Sequence>

      {/* 2.5s – 6.5s: Website Showcase (3D Browser + Phone + Spring Badges) */}
      <Sequence from={140} durationInFrames={256}>
        <ShowcaseScene />
      </Sequence>

      {/* 6.5s – 10s: Call to Action (Interactive Card + Glowing Pill + Click Ripple) */}
      <Sequence from={385} durationInFrames={215}>
        <CtaScene />
      </Sequence>
    </AbsoluteFill>
  );
};
