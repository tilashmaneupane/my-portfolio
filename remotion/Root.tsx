import React from 'react';
import { Composition } from 'remotion';
import { InstaPromo } from './InstaPromo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="InstaPromo"
      component={InstaPromo}
      durationInFrames={600}
      fps={60}
      width={1080}
      height={1920}
    />
  );
};
