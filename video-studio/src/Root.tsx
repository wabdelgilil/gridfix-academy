import React from 'react';
import { Composition, Still } from 'remotion';
import { Cmrp11Showcase } from './compositions/Cmrp11Showcase';
import { GridFixBrandDemo } from './compositions/GridFixBrandDemo';
import { Cmrp11Masterclass } from './lessons/cmrp-1-1/Cmrp11Masterclass';
import { ShortCmrp11 } from './lessons/cmrp-1-1/ShortCmrp11';
import { ThumbnailCmrp11 } from './lessons/cmrp-1-1/ThumbnailCmrp11';
import { Cmrp12Masterclass } from './lessons/cmrp-1-2/Cmrp12Masterclass';
import { ShortCmrp12 } from './lessons/cmrp-1-2/ShortCmrp12';
import { ThumbnailCmrp12 } from './lessons/cmrp-1-2/ThumbnailCmrp12';
import { Cmrp21Masterclass } from './lessons/cmrp-2-1/Cmrp21Masterclass';
import { ShortCmrp21 } from './lessons/cmrp-2-1/ShortCmrp21';
import { ThumbnailCmrp21 } from './lessons/cmrp-2-1/ThumbnailCmrp21';
import masterTimings21 from './data/cmrp21MasterTimings.json';
import masterTimings12 from './data/cmrp12MasterTimings.json';
import masterTimings from './data/cmrp11MasterTimings.json';
import manifest from './data/cmrp11Timings.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Cmrp21Masterclass"
        component={Cmrp21Masterclass}
        durationInFrames={masterTimings21.totalFrames}
        fps={masterTimings21.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp21"
        component={ThumbnailCmrp21}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp21"
        component={ShortCmrp21}
        durationInFrames={981}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp12Masterclass"
        component={Cmrp12Masterclass}
        durationInFrames={masterTimings12.totalFrames}
        fps={masterTimings12.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp12"
        component={ThumbnailCmrp12}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp12"
        component={ShortCmrp12}
        durationInFrames={1126}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp11Masterclass"
        component={Cmrp11Masterclass}
        durationInFrames={masterTimings.totalFrames}
        fps={masterTimings.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp11"
        component={ThumbnailCmrp11}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp11"
        component={ShortCmrp11}
        durationInFrames={1303}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GridFixBrandDemo"
        component={GridFixBrandDemo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Cmrp11Showcase"
        component={Cmrp11Showcase}
        durationInFrames={manifest.totalFrames}
        fps={manifest.fps}
        width={1920}
        height={1080}
        defaultProps={{
          scenes: manifest.scenes,
        }}
      />
    </>
  );
};
