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
import { Cmrp22Masterclass } from './lessons/cmrp-2-2/Cmrp22Masterclass';
import { ShortCmrp22 } from './lessons/cmrp-2-2/ShortCmrp22';
import { ThumbnailCmrp22 } from './lessons/cmrp-2-2/ThumbnailCmrp22';
import { Cmrp23Masterclass } from './lessons/cmrp-2-3/Cmrp23Masterclass';
import { ShortCmrp23 } from './lessons/cmrp-2-3/ShortCmrp23';
import { ThumbnailCmrp23 } from './lessons/cmrp-2-3/ThumbnailCmrp23';
import { Cmrp24Masterclass } from './lessons/cmrp-2-4/Cmrp24Masterclass';
import { ShortCmrp24 } from './lessons/cmrp-2-4/ShortCmrp24';
import { ThumbnailCmrp24 } from './lessons/cmrp-2-4/ThumbnailCmrp24';
import { Cmrp31Masterclass } from './lessons/cmrp-3-1/Cmrp31Masterclass';
import { ShortCmrp31 } from './lessons/cmrp-3-1/ShortCmrp31';
import { ThumbnailCmrp31 } from './lessons/cmrp-3-1/ThumbnailCmrp31';
import { Cmrp32Masterclass } from './lessons/cmrp-3-2/Cmrp32Masterclass';
import { ShortCmrp32 } from './lessons/cmrp-3-2/ShortCmrp32';
import { ThumbnailCmrp32 } from './lessons/cmrp-3-2/ThumbnailCmrp32';
import masterTimings32 from './data/cmrp32MasterTimings.json';
import { CmrpCoursePromoBanner } from './design/CmrpCoursePromoBanner';
import { GridFixChannelBanner } from './design/GridFixChannelBanner';
import { Cfm03Masterclass } from './lessons/cfm-0-3/Cfm03Masterclass';
import { ShortCfm03 } from './lessons/cfm-0-3/ShortCfm03';
import { ThumbnailCfm03 } from './lessons/cfm-0-3/ThumbnailCfm03';
import draftTimingsCfm03 from './data/cfm03DraftTimings.json';
import { Cfm02Masterclass } from './lessons/cfm-0-2/Cfm02Masterclass';
import { ShortCfm02 } from './lessons/cfm-0-2/ShortCfm02';
import { ThumbnailCfm02 } from './lessons/cfm-0-2/ThumbnailCfm02';
import draftTimingsCfm02 from './data/cfm02DraftTimings.json';
import { Cfm01Masterclass } from './lessons/cfm-0-1/Cfm01Masterclass';
import { ShortCfm01 } from './lessons/cfm-0-1/ShortCfm01';
import { ThumbnailCfm01 } from './lessons/cfm-0-1/ThumbnailCfm01';
import draftTimingsCfm01 from './data/cfm01DraftTimings.json';
import { Cmrp71Masterclass } from './lessons/cmrp-7-1/Cmrp71Masterclass';
import { ShortCmrp71 } from './lessons/cmrp-7-1/ShortCmrp71';
import { ThumbnailCmrp71 } from './lessons/cmrp-7-1/ThumbnailCmrp71';
import masterTimings71 from './data/cmrp71MasterTimings.json';
import { Cmrp63Masterclass } from './lessons/cmrp-6-3/Cmrp63Masterclass';
import { ShortCmrp63 } from './lessons/cmrp-6-3/ShortCmrp63';
import { ThumbnailCmrp63 } from './lessons/cmrp-6-3/ThumbnailCmrp63';
import masterTimings63 from './data/cmrp63MasterTimings.json';
import { Cmrp62Masterclass } from './lessons/cmrp-6-2/Cmrp62Masterclass';
import { ShortCmrp62 } from './lessons/cmrp-6-2/ShortCmrp62';
import { ThumbnailCmrp62 } from './lessons/cmrp-6-2/ThumbnailCmrp62';
import masterTimings62 from './data/cmrp62MasterTimings.json';
import { Cmrp61Masterclass } from './lessons/cmrp-6-1/Cmrp61Masterclass';
import { ShortCmrp61 } from './lessons/cmrp-6-1/ShortCmrp61';
import { ThumbnailCmrp61 } from './lessons/cmrp-6-1/ThumbnailCmrp61';
import masterTimings61 from './data/cmrp61MasterTimings.json';
import { Cmrp53Masterclass } from './lessons/cmrp-5-3/Cmrp53Masterclass';
import { ShortCmrp53 } from './lessons/cmrp-5-3/ShortCmrp53';
import { ThumbnailCmrp53 } from './lessons/cmrp-5-3/ThumbnailCmrp53';
import masterTimings53 from './data/cmrp53MasterTimings.json';
import { Cmrp52Masterclass } from './lessons/cmrp-5-2/Cmrp52Masterclass';
import { ShortCmrp52 } from './lessons/cmrp-5-2/ShortCmrp52';
import { ThumbnailCmrp52 } from './lessons/cmrp-5-2/ThumbnailCmrp52';
import masterTimings52 from './data/cmrp52MasterTimings.json';
import { Cmrp51Masterclass } from './lessons/cmrp-5-1/Cmrp51Masterclass';
import { ShortCmrp51 } from './lessons/cmrp-5-1/ShortCmrp51';
import { ThumbnailCmrp51 } from './lessons/cmrp-5-1/ThumbnailCmrp51';
import masterTimings51 from './data/cmrp51MasterTimings.json';
import { Cmrp45Masterclass } from './lessons/cmrp-4-5/Cmrp45Masterclass';
import { ShortCmrp45 } from './lessons/cmrp-4-5/ShortCmrp45';
import { ThumbnailCmrp45 } from './lessons/cmrp-4-5/ThumbnailCmrp45';
import masterTimings45 from './data/cmrp45MasterTimings.json';
import { Cmrp44Masterclass } from './lessons/cmrp-4-4/Cmrp44Masterclass';
import { ShortCmrp44 } from './lessons/cmrp-4-4/ShortCmrp44';
import { ThumbnailCmrp44 } from './lessons/cmrp-4-4/ThumbnailCmrp44';
import masterTimings44 from './data/cmrp44MasterTimings.json';
import { Cmrp43Masterclass } from './lessons/cmrp-4-3/Cmrp43Masterclass';
import { ShortCmrp43 } from './lessons/cmrp-4-3/ShortCmrp43';
import { ThumbnailCmrp43 } from './lessons/cmrp-4-3/ThumbnailCmrp43';
import masterTimings43 from './data/cmrp43MasterTimings.json';
import { Cmrp42Masterclass } from './lessons/cmrp-4-2/Cmrp42Masterclass';
import { ShortCmrp42 } from './lessons/cmrp-4-2/ShortCmrp42';
import { ThumbnailCmrp42 } from './lessons/cmrp-4-2/ThumbnailCmrp42';
import masterTimings42 from './data/cmrp42MasterTimings.json';
import { Cmrp41Masterclass } from './lessons/cmrp-4-1/Cmrp41Masterclass';
import { ShortCmrp41 } from './lessons/cmrp-4-1/ShortCmrp41';
import { ThumbnailCmrp41 } from './lessons/cmrp-4-1/ThumbnailCmrp41';
import masterTimings41 from './data/cmrp41MasterTimings.json';
import { Cmrp33Masterclass } from './lessons/cmrp-3-3/Cmrp33Masterclass';
import { ShortCmrp33 } from './lessons/cmrp-3-3/ShortCmrp33';
import { ThumbnailCmrp33 } from './lessons/cmrp-3-3/ThumbnailCmrp33';
import masterTimings33 from './data/cmrp33MasterTimings.json';
import masterTimings31 from './data/cmrp31MasterTimings.json';
import masterTimings24 from './data/cmrp24MasterTimings.json';
import masterTimings23 from './data/cmrp23MasterTimings.json';
import masterTimings22 from './data/cmrp22MasterTimings.json';
import masterTimings21 from './data/cmrp21MasterTimings.json';
import masterTimings12 from './data/cmrp12MasterTimings.json';
import masterTimings from './data/cmrp11MasterTimings.json';
import manifest from './data/cmrp11Timings.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still
        id="CmrpCoursePromoBanner"
        component={CmrpCoursePromoBanner}
        width={1200}
        height={628}
      />
      <Still
        id="GridFixChannelBanner"
        component={GridFixChannelBanner}
        width={2560}
        height={1440}
      />
      <Composition
        id="Cfm03Masterclass"
        component={Cfm03Masterclass}
        durationInFrames={draftTimingsCfm03.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShortCfm03"
        component={ShortCfm03}
        durationInFrames={1500}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="ThumbnailCfm03"
        component={ThumbnailCfm03}
        width={1280}
        height={720}
        defaultProps={{ variant: 'landscape' as const }}
      />
      <Still
        id="ThumbnailShortCfm03"
        component={ThumbnailCfm03}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'vertical' as const }}
      />
      <Composition
        id="Cfm02Masterclass"
        component={Cfm02Masterclass}
        durationInFrames={draftTimingsCfm02.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShortCfm02"
        component={ShortCfm02}
        durationInFrames={1500}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="ThumbnailCfm02"
        component={ThumbnailCfm02}
        width={1280}
        height={720}
        defaultProps={{ variant: 'landscape' as const }}
      />
      <Still
        id="ThumbnailShortCfm02"
        component={ThumbnailCfm02}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'vertical' as const }}
      />
      <Composition
        id="Cfm01Masterclass"
        component={Cfm01Masterclass}
        durationInFrames={draftTimingsCfm01.totalFrames}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShortCfm01"
        component={ShortCfm01}
        durationInFrames={1500}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="ThumbnailCfm01"
        component={ThumbnailCfm01}
        width={1280}
        height={720}
        defaultProps={{ variant: 'landscape' as const }}
      />
      <Still
        id="ThumbnailShortCfm01"
        component={ThumbnailCfm01}
        width={1080}
        height={1920}
        defaultProps={{ variant: 'vertical' as const }}
      />
      <Composition
        id="Cmrp71Masterclass"
        component={Cmrp71Masterclass}
        durationInFrames={masterTimings71.totalFrames}
        fps={masterTimings71.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp71"
        component={ThumbnailCmrp71}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp71"
        component={ShortCmrp71}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp63Masterclass"
        component={Cmrp63Masterclass}
        durationInFrames={masterTimings63.totalFrames}
        fps={masterTimings63.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp63"
        component={ThumbnailCmrp63}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp63"
        component={ShortCmrp63}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp62Masterclass"
        component={Cmrp62Masterclass}
        durationInFrames={masterTimings62.totalFrames}
        fps={masterTimings62.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp62"
        component={ThumbnailCmrp62}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp62"
        component={ShortCmrp62}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp61Masterclass"
        component={Cmrp61Masterclass}
        durationInFrames={masterTimings61.totalFrames}
        fps={masterTimings61.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp61"
        component={ThumbnailCmrp61}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp61"
        component={ShortCmrp61}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp53Masterclass"
        component={Cmrp53Masterclass}
        durationInFrames={masterTimings53.totalFrames}
        fps={masterTimings53.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp53"
        component={ThumbnailCmrp53}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp53"
        component={ShortCmrp53}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp52Masterclass"
        component={Cmrp52Masterclass}
        durationInFrames={masterTimings52.totalFrames}
        fps={masterTimings52.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp52"
        component={ThumbnailCmrp52}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp52"
        component={ShortCmrp52}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp51Masterclass"
        component={Cmrp51Masterclass}
        durationInFrames={masterTimings51.totalFrames}
        fps={masterTimings51.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp51"
        component={ThumbnailCmrp51}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp51"
        component={ShortCmrp51}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp45Masterclass"
        component={Cmrp45Masterclass}
        durationInFrames={masterTimings45.totalFrames}
        fps={masterTimings45.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp45"
        component={ThumbnailCmrp45}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp45"
        component={ShortCmrp45}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp44Masterclass"
        component={Cmrp44Masterclass}
        durationInFrames={masterTimings44.totalFrames}
        fps={masterTimings44.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp44"
        component={ThumbnailCmrp44}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp44"
        component={ShortCmrp44}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp43Masterclass"
        component={Cmrp43Masterclass}
        durationInFrames={masterTimings43.totalFrames}
        fps={masterTimings43.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp43"
        component={ThumbnailCmrp43}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp43"
        component={ShortCmrp43}
        durationInFrames={542}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp42Masterclass"
        component={Cmrp42Masterclass}
        durationInFrames={masterTimings42.totalFrames}
        fps={masterTimings42.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp42"
        component={ThumbnailCmrp42}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp42"
        component={ShortCmrp42}
        durationInFrames={913}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp41Masterclass"
        component={Cmrp41Masterclass}
        durationInFrames={masterTimings41.totalFrames}
        fps={masterTimings41.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp41"
        component={ThumbnailCmrp41}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp41"
        component={ShortCmrp41}
        durationInFrames={966}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp33Masterclass"
        component={Cmrp33Masterclass}
        durationInFrames={masterTimings33.totalFrames}
        fps={masterTimings33.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp33"
        component={ThumbnailCmrp33}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp33"
        component={ShortCmrp33}
        durationInFrames={802}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp32Masterclass"
        component={Cmrp32Masterclass}
        durationInFrames={masterTimings32.totalFrames}
        fps={masterTimings32.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp32"
        component={ThumbnailCmrp32}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp32"
        component={ShortCmrp32}
        durationInFrames={912}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp31Masterclass"
        component={Cmrp31Masterclass}
        durationInFrames={masterTimings31.totalFrames}
        fps={masterTimings31.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp31"
        component={ThumbnailCmrp31}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp31"
        component={ShortCmrp31}
        durationInFrames={823}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp24Masterclass"
        component={Cmrp24Masterclass}
        durationInFrames={masterTimings24.totalFrames}
        fps={masterTimings24.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp24"
        component={ThumbnailCmrp24}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp24"
        component={ShortCmrp24}
        durationInFrames={761}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp23Masterclass"
        component={Cmrp23Masterclass}
        durationInFrames={masterTimings23.totalFrames}
        fps={masterTimings23.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp23"
        component={ThumbnailCmrp23}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp23"
        component={ShortCmrp23}
        durationInFrames={869}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Cmrp22Masterclass"
        component={Cmrp22Masterclass}
        durationInFrames={masterTimings22.totalFrames}
        fps={masterTimings22.fps}
        width={1920}
        height={1080}
      />
      <Still
        id="ThumbnailCmrp22"
        component={ThumbnailCmrp22}
        width={1280}
        height={720}
      />
      <Composition
        id="ShortCmrp22"
        component={ShortCmrp22}
        durationInFrames={951}
        fps={30}
        width={1080}
        height={1920}
      />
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
