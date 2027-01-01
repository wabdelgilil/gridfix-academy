import React from 'react';
import { Composition, Folder, Still } from 'remotion';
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
import { Pmp43Masterclass } from './lessons/pmp-4-3/Pmp43Masterclass';
import { ShortPmp43 } from './lessons/pmp-4-3/ShortPmp43';
import { ThumbnailPmp43 } from './lessons/pmp-4-3/ThumbnailPmp43';
import draftTimingsPmp43 from './data/pmp43DraftTimings.json';
import { Pmp01Masterclass } from './lessons/pmp-0-1/Pmp01Masterclass';
import { ShortPmp01 } from './lessons/pmp-0-1/ShortPmp01';
import { ThumbnailPmp01 } from './lessons/pmp-0-1/ThumbnailPmp01';
import draftTimingsPmp01 from './data/pmp01DraftTimings.json';
import { Pmp02Masterclass } from './lessons/pmp-0-2/Pmp02Masterclass';
import { ShortPmp02 } from './lessons/pmp-0-2/ShortPmp02';
import { ThumbnailPmp02 } from './lessons/pmp-0-2/ThumbnailPmp02';
import draftTimingsPmp02 from './data/pmp02DraftTimings.json';
import { Pmp03Masterclass } from './lessons/pmp-0-3/Pmp03Masterclass';
import { ShortPmp03 } from './lessons/pmp-0-3/ShortPmp03';
import { ThumbnailPmp03 } from './lessons/pmp-0-3/ThumbnailPmp03';
import draftTimingsPmp03 from './data/pmp03DraftTimings.json';
import { Pmp04Masterclass } from './lessons/pmp-0-4/Pmp04Masterclass';
import { ShortPmp04 } from './lessons/pmp-0-4/ShortPmp04';
import { ThumbnailPmp04 } from './lessons/pmp-0-4/ThumbnailPmp04';
import draftTimingsPmp04 from './data/pmp04DraftTimings.json';
import { Pmp05Masterclass } from './lessons/pmp-0-5/Pmp05Masterclass';
import { ShortPmp05 } from './lessons/pmp-0-5/ShortPmp05';
import { ThumbnailPmp05 } from './lessons/pmp-0-5/ThumbnailPmp05';
import draftTimingsPmp05 from './data/pmp05DraftTimings.json';
import { Pmp11Masterclass } from './lessons/pmp-1-1/Pmp11Masterclass';
import { ShortPmp11 } from './lessons/pmp-1-1/ShortPmp11';
import { ThumbnailPmp11 } from './lessons/pmp-1-1/ThumbnailPmp11';
import draftTimingsPmp11 from './data/pmp11DraftTimings.json';
import { Pmp12Masterclass } from './lessons/pmp-1-2/Pmp12Masterclass';
import { ShortPmp12 } from './lessons/pmp-1-2/ShortPmp12';
import { ThumbnailPmp12 } from './lessons/pmp-1-2/ThumbnailPmp12';
import draftTimingsPmp12 from './data/pmp12DraftTimings.json';
import { Pmp13Masterclass } from './lessons/pmp-1-3/Pmp13Masterclass';
import { ShortPmp13 } from './lessons/pmp-1-3/ShortPmp13';
import { ThumbnailPmp13 } from './lessons/pmp-1-3/ThumbnailPmp13';
import draftTimingsPmp13 from './data/pmp13DraftTimings.json';
import { Pmp14Masterclass } from './lessons/pmp-1-4/Pmp14Masterclass';
import { ShortPmp14 } from './lessons/pmp-1-4/ShortPmp14';
import { ThumbnailPmp14 } from './lessons/pmp-1-4/ThumbnailPmp14';
import draftTimingsPmp14 from './data/pmp14DraftTimings.json';
import { Pmp15Masterclass } from './lessons/pmp-1-5/Pmp15Masterclass';
import { ShortPmp15 } from './lessons/pmp-1-5/ShortPmp15';
import { ThumbnailPmp15 } from './lessons/pmp-1-5/ThumbnailPmp15';
import draftTimingsPmp15 from './data/pmp15DraftTimings.json';
import { Pmp21Masterclass } from './lessons/pmp-2-1/Pmp21Masterclass';
import { ShortPmp21 } from './lessons/pmp-2-1/ShortPmp21';
import { ThumbnailPmp21 } from './lessons/pmp-2-1/ThumbnailPmp21';
import draftTimingsPmp21 from './data/pmp21DraftTimings.json';
import { Pmp22Masterclass } from './lessons/pmp-2-2/Pmp22Masterclass';
import { ShortPmp22 } from './lessons/pmp-2-2/ShortPmp22';
import { ThumbnailPmp22 } from './lessons/pmp-2-2/ThumbnailPmp22';
import draftTimingsPmp22 from './data/pmp22DraftTimings.json';
import { Pmp23Masterclass } from './lessons/pmp-2-3/Pmp23Masterclass';
import { ShortPmp23 } from './lessons/pmp-2-3/ShortPmp23';
import { ThumbnailPmp23 } from './lessons/pmp-2-3/ThumbnailPmp23';
import draftTimingsPmp23 from './data/pmp23DraftTimings.json';
import { Pmp24Masterclass } from './lessons/pmp-2-4/Pmp24Masterclass';
import { ShortPmp24 } from './lessons/pmp-2-4/ShortPmp24';
import { ThumbnailPmp24 } from './lessons/pmp-2-4/ThumbnailPmp24';
import draftTimingsPmp24 from './data/pmp24DraftTimings.json';
import { Pmp25Masterclass } from './lessons/pmp-2-5/Pmp25Masterclass';
import { ShortPmp25 } from './lessons/pmp-2-5/ShortPmp25';
import { ThumbnailPmp25 } from './lessons/pmp-2-5/ThumbnailPmp25';
import draftTimingsPmp25 from './data/pmp25DraftTimings.json';
import { Pmp26Masterclass } from './lessons/pmp-2-6/Pmp26Masterclass';
import { ShortPmp26 } from './lessons/pmp-2-6/ShortPmp26';
import { ThumbnailPmp26 } from './lessons/pmp-2-6/ThumbnailPmp26';
import draftTimingsPmp26 from './data/pmp26DraftTimings.json';
import { Pmp31Masterclass } from './lessons/pmp-3-1/Pmp31Masterclass';
import { ShortPmp31 } from './lessons/pmp-3-1/ShortPmp31';
import { ThumbnailPmp31 } from './lessons/pmp-3-1/ThumbnailPmp31';
import draftTimingsPmp31 from './data/pmp31DraftTimings.json';
import { Pmp32Masterclass } from './lessons/pmp-3-2/Pmp32Masterclass';
import { ShortPmp32 } from './lessons/pmp-3-2/ShortPmp32';
import { ThumbnailPmp32 } from './lessons/pmp-3-2/ThumbnailPmp32';
import draftTimingsPmp32 from './data/pmp32DraftTimings.json';
import { Pmp33Masterclass } from './lessons/pmp-3-3/Pmp33Masterclass';
import { ShortPmp33 } from './lessons/pmp-3-3/ShortPmp33';
import { ThumbnailPmp33 } from './lessons/pmp-3-3/ThumbnailPmp33';
import draftTimingsPmp33 from './data/pmp33DraftTimings.json';
import { Pmp34Masterclass } from './lessons/pmp-3-4/Pmp34Masterclass';
import { ShortPmp34 } from './lessons/pmp-3-4/ShortPmp34';
import { ThumbnailPmp34 } from './lessons/pmp-3-4/ThumbnailPmp34';
import draftTimingsPmp34 from './data/pmp34DraftTimings.json';
import { Pmp41Masterclass } from './lessons/pmp-4-1/Pmp41Masterclass';
import draftTimingsPmp41 from './data/pmp41DraftTimings.json';
import { Pmp42Masterclass } from './lessons/pmp-4-2/Pmp42Masterclass';
import draftTimingsPmp42 from './data/pmp42DraftTimings.json';
import { Pmp44Masterclass } from './lessons/pmp-4-4/Pmp44Masterclass';
import draftTimingsPmp44 from './data/pmp44DraftTimings.json';
import { Pmp51Masterclass } from './lessons/pmp-5-1/Pmp51Masterclass';
import draftTimingsPmp51 from './data/pmp51DraftTimings.json';
import { Pmp52Masterclass } from './lessons/pmp-5-2/Pmp52Masterclass';
import draftTimingsPmp52 from './data/pmp52DraftTimings.json';
import { Pmp53Masterclass } from './lessons/pmp-5-3/Pmp53Masterclass';
import draftTimingsPmp53 from './data/pmp53DraftTimings.json';
import { Pmp54Masterclass } from './lessons/pmp-5-4/Pmp54Masterclass';
import draftTimingsPmp54 from './data/pmp54DraftTimings.json';
import { Pmp55Masterclass } from './lessons/pmp-5-5/Pmp55Masterclass';
import draftTimingsPmp55 from './data/pmp55DraftTimings.json';
import { Pmp61Masterclass } from './lessons/pmp-6-1/Pmp61Masterclass';
import draftTimingsPmp61 from './data/pmp61DraftTimings.json';
import { Pmp62Masterclass } from './lessons/pmp-6-2/Pmp62Masterclass';
import draftTimingsPmp62 from './data/pmp62DraftTimings.json';
import { Pmp63Masterclass } from './lessons/pmp-6-3/Pmp63Masterclass';
import draftTimingsPmp63 from './data/pmp63DraftTimings.json';
import { Pmp64Masterclass } from './lessons/pmp-6-4/Pmp64Masterclass';
import draftTimingsPmp64 from './data/pmp64DraftTimings.json';
import { Pmp71Masterclass } from './lessons/pmp-7-1/Pmp71Masterclass';
import draftTimingsPmp71 from './data/pmp71DraftTimings.json';
import { Pmp72Masterclass } from './lessons/pmp-7-2/Pmp72Masterclass';
import draftTimingsPmp72 from './data/pmp72DraftTimings.json';
import { Pmp73Masterclass } from './lessons/pmp-7-3/Pmp73Masterclass';
import draftTimingsPmp73 from './data/pmp73DraftTimings.json';
import { Pmp74Masterclass } from './lessons/pmp-7-4/Pmp74Masterclass';
import draftTimingsPmp74 from './data/pmp74DraftTimings.json';
import { Pmp75Masterclass } from './lessons/pmp-7-5/Pmp75Masterclass';
import draftTimingsPmp75 from './data/pmp75DraftTimings.json';
import { Pmp81Masterclass } from './lessons/pmp-8-1/Pmp81Masterclass';
import draftTimingsPmp81 from './data/pmp81DraftTimings.json';
import { Pmp82Masterclass } from './lessons/pmp-8-2/Pmp82Masterclass';
import draftTimingsPmp82 from './data/pmp82DraftTimings.json';
import { Pmp83Masterclass } from './lessons/pmp-8-3/Pmp83Masterclass';
import draftTimingsPmp83 from './data/pmp83DraftTimings.json';
import { Pmp84Masterclass } from './lessons/pmp-8-4/Pmp84Masterclass';
import draftTimingsPmp84 from './data/pmp84DraftTimings.json';
import { Pmp91Masterclass } from './lessons/pmp-9-1/Pmp91Masterclass';
import draftTimingsPmp91 from './data/pmp91DraftTimings.json';
import { Pmp92Masterclass } from './lessons/pmp-9-2/Pmp92Masterclass';
import draftTimingsPmp92 from './data/pmp92DraftTimings.json';
import { Pmp93Masterclass } from './lessons/pmp-9-3/Pmp93Masterclass';
import draftTimingsPmp93 from './data/pmp93DraftTimings.json';
import { Pmp94Masterclass } from './lessons/pmp-9-4/Pmp94Masterclass';
import draftTimingsPmp94 from './data/pmp94DraftTimings.json';
import { Pmp95Masterclass } from './lessons/pmp-9-5/Pmp95Masterclass';
import draftTimingsPmp95 from './data/pmp95DraftTimings.json';
import { Pmp96Masterclass } from './lessons/pmp-9-6/Pmp96Masterclass';
import draftTimingsPmp96 from './data/pmp96DraftTimings.json';
import { Pmp101Masterclass } from './lessons/pmp-10-1/Pmp101Masterclass';
import draftTimingsPmp101 from './data/pmp101DraftTimings.json';
import { Pmp102Masterclass } from './lessons/pmp-10-2/Pmp102Masterclass';
import draftTimingsPmp102 from './data/pmp102DraftTimings.json';
import { Pmp103Masterclass } from './lessons/pmp-10-3/Pmp103Masterclass';
import draftTimingsPmp103 from './data/pmp103DraftTimings.json';
import { Pmp104Masterclass } from './lessons/pmp-10-4/Pmp104Masterclass';
import draftTimingsPmp104 from './data/pmp104DraftTimings.json';
import { Pmp105Masterclass } from './lessons/pmp-10-5/Pmp105Masterclass';
import draftTimingsPmp105 from './data/pmp105DraftTimings.json';
import { Pmp111Masterclass } from './lessons/pmp-11-1/Pmp111Masterclass';
import draftTimingsPmp111 from './data/pmp111DraftTimings.json';
import { Pmp112Masterclass } from './lessons/pmp-11-2/Pmp112Masterclass';
import draftTimingsPmp112 from './data/pmp112DraftTimings.json';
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
import { Cmrp42V3Masterclass } from './lessons/cmrp-4-2-v3/Cmrp42V3Masterclass';
import { ShortCmrp42V3 } from './lessons/cmrp-4-2-v3/ShortCmrp42V3';
import { ThumbnailCmrp42V3 } from './lessons/cmrp-4-2-v3/ThumbnailCmrp42V3';
import draftTimings42V3 from './data/cmrp42V3DraftTimings.json';
import { Cmrp23V3Masterclass } from './lessons/cmrp-2-3-v3/Cmrp23V3Masterclass';
import { ShortCmrp23V3 } from './lessons/cmrp-2-3-v3/ShortCmrp23V3';
import { ThumbnailCmrp23V3 } from './lessons/cmrp-2-3-v3/ThumbnailCmrp23V3';
import draftTimings23V3 from './data/cmrp23V3DraftTimings.json';
import { Cmrp24V3Masterclass } from './lessons/cmrp-2-4-v3/Cmrp24V3Masterclass';
import { ShortCmrp24V3 } from './lessons/cmrp-2-4-v3/ShortCmrp24V3';
import { ThumbnailCmrp24V3 } from './lessons/cmrp-2-4-v3/ThumbnailCmrp24V3';
import draftTimings24V3 from './data/cmrp24V3DraftTimings.json';
import { Cmrp31V3Masterclass } from './lessons/cmrp-3-1-v3/Cmrp31V3Masterclass';
import { ShortCmrp31V3 } from './lessons/cmrp-3-1-v3/ShortCmrp31V3';
import { ThumbnailCmrp31V3 } from './lessons/cmrp-3-1-v3/ThumbnailCmrp31V3';
import draftTimings31V3 from './data/cmrp31V3DraftTimings.json';
import { Cmrp22V3Masterclass } from './lessons/cmrp-2-2-v3/Cmrp22V3Masterclass';
import { ShortCmrp22V3 } from './lessons/cmrp-2-2-v3/ShortCmrp22V3';
import { ThumbnailCmrp22V3 } from './lessons/cmrp-2-2-v3/ThumbnailCmrp22V3';
import draftTimings22V3 from './data/cmrp22V3DraftTimings.json';
import { Cmrp21V3Masterclass } from './lessons/cmrp-2-1-v3/Cmrp21V3Masterclass';
import { ShortCmrp21V3 } from './lessons/cmrp-2-1-v3/ShortCmrp21V3';
import { ThumbnailCmrp21V3 } from './lessons/cmrp-2-1-v3/ThumbnailCmrp21V3';
import draftTimings21V3 from './data/cmrp21V3DraftTimings.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="CMRP-V3-Benchmark">
        <Folder name="CMRP-2-1-V3">
          <Composition
            id="Cmrp21V3Masterclass"
            component={Cmrp21V3Masterclass}
            durationInFrames={draftTimings21V3.totalFrames}
            fps={draftTimings21V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp21V3"
            component={ShortCmrp21V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp21V3"
            component={ThumbnailCmrp21V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
        <Folder name="CMRP-2-2-V3">
          <Composition
            id="Cmrp22V3Masterclass"
            component={Cmrp22V3Masterclass}
            durationInFrames={draftTimings22V3.totalFrames}
            fps={draftTimings22V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp22V3"
            component={ShortCmrp22V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp22V3"
            component={ThumbnailCmrp22V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
        <Folder name="CMRP-2-3-V3">
          <Composition
            id="Cmrp23V3Masterclass"
            component={Cmrp23V3Masterclass}
            durationInFrames={draftTimings23V3.totalFrames}
            fps={draftTimings23V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp23V3"
            component={ShortCmrp23V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp23V3"
            component={ThumbnailCmrp23V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
        <Folder name="CMRP-2-4-V3">
          <Composition
            id="Cmrp24V3Masterclass"
            component={Cmrp24V3Masterclass}
            durationInFrames={draftTimings24V3.totalFrames}
            fps={draftTimings24V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp24V3"
            component={ShortCmrp24V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp24V3"
            component={ThumbnailCmrp24V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
        <Folder name="CMRP-3-1-V3">
          <Composition
            id="Cmrp31V3Masterclass"
            component={Cmrp31V3Masterclass}
            durationInFrames={draftTimings31V3.totalFrames}
            fps={draftTimings31V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp31V3"
            component={ShortCmrp31V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp31V3"
            component={ThumbnailCmrp31V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
        <Folder name="CMRP-4-2-V3">
          <Composition
            id="Cmrp42V3Masterclass"
            component={Cmrp42V3Masterclass}
            durationInFrames={draftTimings42V3.totalFrames}
            fps={draftTimings42V3.fps}
            width={1920}
            height={1080}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Composition
            id="ShortCmrp42V3"
            component={ShortCmrp42V3}
            durationInFrames={1350}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ lang: 'ar' as const }}
          />
          <Still
            id="ThumbnailCmrp42V3"
            component={ThumbnailCmrp42V3}
            width={1280}
            height={720}
            defaultProps={{ lang: 'ar' as const }}
          />
        </Folder>
      </Folder>
      <Folder name="Brand-And-Banners">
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
      </Folder>
      <Folder name="PMP-Course">
        <Folder name="Station-0-Foundations">
        <Folder name="PMP-0-1">
          <Composition
            id="Pmp01Masterclass"
            component={Pmp01Masterclass}
            durationInFrames={draftTimingsPmp01.totalFrames}
            fps={draftTimingsPmp01.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp01"
            component={ShortPmp01}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp01"
            component={ThumbnailPmp01}
            width={1280}
            height={720}
          />
        </Folder>
        <Folder name="PMP-0-2">
          <Composition
            id="Pmp02Masterclass"
            component={Pmp02Masterclass}
            durationInFrames={draftTimingsPmp02.totalFrames}
            fps={draftTimingsPmp02.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp02"
            component={ShortPmp02}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp02"
            component={ThumbnailPmp02}
            width={1280}
            height={720}
          />
        </Folder>
        <Folder name="PMP-0-3">
          <Composition
            id="Pmp03Masterclass"
            component={Pmp03Masterclass}
            durationInFrames={draftTimingsPmp03.totalFrames}
            fps={draftTimingsPmp03.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp03"
            component={ShortPmp03}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp03"
            component={ThumbnailPmp03}
            width={1280}
            height={720}
          />
        </Folder>
        <Folder name="PMP-0-4">
          <Composition
            id="Pmp04Masterclass"
            component={Pmp04Masterclass}
            durationInFrames={draftTimingsPmp04.totalFrames}
            fps={draftTimingsPmp04.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp04"
            component={ShortPmp04}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp04"
            component={ThumbnailPmp04}
            width={1280}
            height={720}
          />
        </Folder>
        <Folder name="PMP-0-5">
          <Composition
            id="Pmp05Masterclass"
            component={Pmp05Masterclass}
            durationInFrames={draftTimingsPmp05.totalFrames}
            fps={draftTimingsPmp05.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp05"
            component={ShortPmp05}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp05"
            component={ThumbnailPmp05}
            width={1280}
            height={720}
          />
        </Folder>
        </Folder>
        <Folder name="Station-1-Fundamentals">
        <Folder name="PMP-1-1">
          <Composition id="Pmp11Masterclass" component={Pmp11Masterclass} durationInFrames={draftTimingsPmp11.totalFrames} fps={draftTimingsPmp11.fps} width={1920} height={1080} />
          <Composition id="ShortPmp11" component={ShortPmp11} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp11" component={ThumbnailPmp11} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-1-2">
          <Composition id="Pmp12Masterclass" component={Pmp12Masterclass} durationInFrames={draftTimingsPmp12.totalFrames} fps={draftTimingsPmp12.fps} width={1920} height={1080} />
          <Composition id="ShortPmp12" component={ShortPmp12} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp12" component={ThumbnailPmp12} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-1-3">
          <Composition id="Pmp13Masterclass" component={Pmp13Masterclass} durationInFrames={draftTimingsPmp13.totalFrames} fps={draftTimingsPmp13.fps} width={1920} height={1080} />
          <Composition id="ShortPmp13" component={ShortPmp13} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp13" component={ThumbnailPmp13} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-1-4">
          <Composition id="Pmp14Masterclass" component={Pmp14Masterclass} durationInFrames={draftTimingsPmp14.totalFrames} fps={draftTimingsPmp14.fps} width={1920} height={1080} />
          <Composition id="ShortPmp14" component={ShortPmp14} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp14" component={ThumbnailPmp14} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-1-5">
          <Composition id="Pmp15Masterclass" component={Pmp15Masterclass} durationInFrames={draftTimingsPmp15.totalFrames} fps={draftTimingsPmp15.fps} width={1920} height={1080} />
          <Composition id="ShortPmp15" component={ShortPmp15} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp15" component={ThumbnailPmp15} width={1280} height={720} />
        </Folder>
        </Folder>
        <Folder name="Station-2-People-Team">
        <Folder name="PMP-2-1">
          <Composition id="Pmp21Masterclass" component={Pmp21Masterclass} durationInFrames={draftTimingsPmp21.totalFrames} fps={draftTimingsPmp21.fps} width={1920} height={1080} />
          <Composition id="ShortPmp21" component={ShortPmp21} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp21" component={ThumbnailPmp21} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-2-2">
          <Composition id="Pmp22Masterclass" component={Pmp22Masterclass} durationInFrames={draftTimingsPmp22.totalFrames} fps={draftTimingsPmp22.fps} width={1920} height={1080} />
          <Composition id="ShortPmp22" component={ShortPmp22} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp22" component={ThumbnailPmp22} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-2-3">
          <Composition id="Pmp23Masterclass" component={Pmp23Masterclass} durationInFrames={draftTimingsPmp23.totalFrames} fps={draftTimingsPmp23.fps} width={1920} height={1080} />
          <Composition id="ShortPmp23" component={ShortPmp23} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp23" component={ThumbnailPmp23} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-2-4">
          <Composition id="Pmp24Masterclass" component={Pmp24Masterclass} durationInFrames={draftTimingsPmp24.totalFrames} fps={draftTimingsPmp24.fps} width={1920} height={1080} />
          <Composition id="ShortPmp24" component={ShortPmp24} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp24" component={ThumbnailPmp24} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-2-5">
          <Composition id="Pmp25Masterclass" component={Pmp25Masterclass} durationInFrames={draftTimingsPmp25.totalFrames} fps={draftTimingsPmp25.fps} width={1920} height={1080} />
          <Composition id="ShortPmp25" component={ShortPmp25} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp25" component={ThumbnailPmp25} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-2-6">
          <Composition id="Pmp26Masterclass" component={Pmp26Masterclass} durationInFrames={draftTimingsPmp26.totalFrames} fps={draftTimingsPmp26.fps} width={1920} height={1080} />
          <Composition id="ShortPmp26" component={ShortPmp26} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp26" component={ThumbnailPmp26} width={1280} height={720} />
        </Folder>
        </Folder>
        <Folder name="Station-3-Scope-Value">
        <Folder name="PMP-3-1">
          <Composition id="Pmp31Masterclass" component={Pmp31Masterclass} durationInFrames={draftTimingsPmp31.totalFrames} fps={draftTimingsPmp31.fps} width={1920} height={1080} />
          <Composition id="ShortPmp31" component={ShortPmp31} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp31" component={ThumbnailPmp31} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-3-2">
          <Composition id="Pmp32Masterclass" component={Pmp32Masterclass} durationInFrames={draftTimingsPmp32.totalFrames} fps={draftTimingsPmp32.fps} width={1920} height={1080} />
          <Composition id="ShortPmp32" component={ShortPmp32} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp32" component={ThumbnailPmp32} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-3-3">
          <Composition id="Pmp33Masterclass" component={Pmp33Masterclass} durationInFrames={draftTimingsPmp33.totalFrames} fps={draftTimingsPmp33.fps} width={1920} height={1080} />
          <Composition id="ShortPmp33" component={ShortPmp33} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp33" component={ThumbnailPmp33} width={1280} height={720} />
        </Folder>
        <Folder name="PMP-3-4">
          <Composition id="Pmp34Masterclass" component={Pmp34Masterclass} durationInFrames={draftTimingsPmp34.totalFrames} fps={draftTimingsPmp34.fps} width={1920} height={1080} />
          <Composition id="ShortPmp34" component={ShortPmp34} durationInFrames={900} fps={30} width={1080} height={1920} />
          <Still id="ThumbnailPmp34" component={ThumbnailPmp34} width={1280} height={720} />
        </Folder>
        </Folder>
        <Folder name="Station-4-Schedule-EVM">
          <Folder name="PMP-4-1">
            <Composition
              id="Pmp41Masterclass"
              component={Pmp41Masterclass}
              durationInFrames={draftTimingsPmp41.totalFrames}
              fps={draftTimingsPmp41.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-4-2">
            <Composition
              id="Pmp42Masterclass"
              component={Pmp42Masterclass}
              durationInFrames={draftTimingsPmp42.totalFrames}
              fps={draftTimingsPmp42.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        <Folder name="PMP-4-3">
          <Composition
            id="Pmp43Masterclass"
            component={Pmp43Masterclass}
            durationInFrames={draftTimingsPmp43.totalFrames}
            fps={draftTimingsPmp43.fps}
            width={1920}
            height={1080}
          />
          <Composition
            id="ShortPmp43"
            component={ShortPmp43}
            durationInFrames={900}
            fps={30}
            width={1080}
            height={1920}
          />
          <Still
            id="ThumbnailPmp43"
            component={ThumbnailPmp43}
            width={1280}
            height={720}
          />
        </Folder>
          <Folder name="PMP-4-4">
            <Composition
              id="Pmp44Masterclass"
              component={Pmp44Masterclass}
              durationInFrames={draftTimingsPmp44.totalFrames}
              fps={draftTimingsPmp44.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        </Folder>
        <Folder name="Station-5-Resources-Quality-Procurement">
          <Folder name="PMP-5-1">
            <Composition
              id="Pmp51Masterclass"
              component={Pmp51Masterclass}
              durationInFrames={draftTimingsPmp51.totalFrames}
              fps={draftTimingsPmp51.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-5-2">
            <Composition
              id="Pmp52Masterclass"
              component={Pmp52Masterclass}
              durationInFrames={draftTimingsPmp52.totalFrames}
              fps={draftTimingsPmp52.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-5-3">
            <Composition
              id="Pmp53Masterclass"
              component={Pmp53Masterclass}
              durationInFrames={draftTimingsPmp53.totalFrames}
              fps={draftTimingsPmp53.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-5-4">
            <Composition
              id="Pmp54Masterclass"
              component={Pmp54Masterclass}
              durationInFrames={draftTimingsPmp54.totalFrames}
              fps={draftTimingsPmp54.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-5-5">
            <Composition
              id="Pmp55Masterclass"
              component={Pmp55Masterclass}
              durationInFrames={draftTimingsPmp55.totalFrames}
              fps={draftTimingsPmp55.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        </Folder>
        <Folder name="Station-6-Risk-Issues">
          <Folder name="PMP-6-1">
            <Composition
              id="Pmp61Masterclass"
              component={Pmp61Masterclass}
              durationInFrames={draftTimingsPmp61.totalFrames}
              fps={draftTimingsPmp61.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-6-2">
            <Composition
              id="Pmp62Masterclass"
              component={Pmp62Masterclass}
              durationInFrames={draftTimingsPmp62.totalFrames}
              fps={draftTimingsPmp62.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-6-3">
            <Composition
              id="Pmp63Masterclass"
              component={Pmp63Masterclass}
              durationInFrames={draftTimingsPmp63.totalFrames}
              fps={draftTimingsPmp63.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-6-4">
            <Composition
              id="Pmp64Masterclass"
              component={Pmp64Masterclass}
              durationInFrames={draftTimingsPmp64.totalFrames}
              fps={draftTimingsPmp64.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        </Folder>
        <Folder name="Station-7-Execution-Control">
          <Folder name="PMP-7-1">
            <Composition
              id="Pmp71Masterclass"
              component={Pmp71Masterclass}
              durationInFrames={draftTimingsPmp71.totalFrames}
              fps={draftTimingsPmp71.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-7-2">
            <Composition
              id="Pmp72Masterclass"
              component={Pmp72Masterclass}
              durationInFrames={draftTimingsPmp72.totalFrames}
              fps={draftTimingsPmp72.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-7-3">
            <Composition
              id="Pmp73Masterclass"
              component={Pmp73Masterclass}
              durationInFrames={draftTimingsPmp73.totalFrames}
              fps={draftTimingsPmp73.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-7-4">
            <Composition
              id="Pmp74Masterclass"
              component={Pmp74Masterclass}
              durationInFrames={draftTimingsPmp74.totalFrames}
              fps={draftTimingsPmp74.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-7-5">
            <Composition
              id="Pmp75Masterclass"
              component={Pmp75Masterclass}
              durationInFrames={draftTimingsPmp75.totalFrames}
              fps={draftTimingsPmp75.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        </Folder>
        <Folder name="Station-8-Closing-Benefits">
          <Folder name="PMP-8-1">
            <Composition
              id="Pmp81Masterclass"
              component={Pmp81Masterclass}
              durationInFrames={draftTimingsPmp81.totalFrames}
              fps={draftTimingsPmp81.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-8-2">
            <Composition
              id="Pmp82Masterclass"
              component={Pmp82Masterclass}
              durationInFrames={draftTimingsPmp82.totalFrames}
              fps={draftTimingsPmp82.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-8-3">
            <Composition
              id="Pmp83Masterclass"
              component={Pmp83Masterclass}
              durationInFrames={draftTimingsPmp83.totalFrames}
              fps={draftTimingsPmp83.fps}
              width={1920}
              height={1080}
            />
          </Folder>
          <Folder name="PMP-8-4">
            <Composition
              id="Pmp84Masterclass"
              component={Pmp84Masterclass}
              durationInFrames={draftTimingsPmp84.totalFrames}
              fps={draftTimingsPmp84.fps}
              width={1920}
              height={1080}
            />
          </Folder>
        </Folder>
        <Folder name="Station-9-Business-Environment-AI">
          <Folder name="PMP-9-1">
            <Composition id="Pmp91Masterclass" component={Pmp91Masterclass} durationInFrames={draftTimingsPmp91.totalFrames} fps={draftTimingsPmp91.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-9-2">
            <Composition id="Pmp92Masterclass" component={Pmp92Masterclass} durationInFrames={draftTimingsPmp92.totalFrames} fps={draftTimingsPmp92.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-9-3">
            <Composition id="Pmp93Masterclass" component={Pmp93Masterclass} durationInFrames={draftTimingsPmp93.totalFrames} fps={draftTimingsPmp93.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-9-4">
            <Composition id="Pmp94Masterclass" component={Pmp94Masterclass} durationInFrames={draftTimingsPmp94.totalFrames} fps={draftTimingsPmp94.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-9-5">
            <Composition id="Pmp95Masterclass" component={Pmp95Masterclass} durationInFrames={draftTimingsPmp95.totalFrames} fps={draftTimingsPmp95.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-9-6">
            <Composition id="Pmp96Masterclass" component={Pmp96Masterclass} durationInFrames={draftTimingsPmp96.totalFrames} fps={draftTimingsPmp96.fps} width={1920} height={1080} />
          </Folder>
        </Folder>
        <Folder name="Station-10-Agile-Hybrid">
          <Folder name="PMP-10-1">
            <Composition id="Pmp101Masterclass" component={Pmp101Masterclass} durationInFrames={draftTimingsPmp101.totalFrames} fps={draftTimingsPmp101.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-10-2">
            <Composition id="Pmp102Masterclass" component={Pmp102Masterclass} durationInFrames={draftTimingsPmp102.totalFrames} fps={draftTimingsPmp102.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-10-3">
            <Composition id="Pmp103Masterclass" component={Pmp103Masterclass} durationInFrames={draftTimingsPmp103.totalFrames} fps={draftTimingsPmp103.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-10-4">
            <Composition id="Pmp104Masterclass" component={Pmp104Masterclass} durationInFrames={draftTimingsPmp104.totalFrames} fps={draftTimingsPmp104.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-10-5">
            <Composition id="Pmp105Masterclass" component={Pmp105Masterclass} durationInFrames={draftTimingsPmp105.totalFrames} fps={draftTimingsPmp105.fps} width={1920} height={1080} />
          </Folder>
        </Folder>
        <Folder name="Station-11-Exam-Readiness">
          <Folder name="PMP-11-1">
            <Composition id="Pmp111Masterclass" component={Pmp111Masterclass} durationInFrames={draftTimingsPmp111.totalFrames} fps={draftTimingsPmp111.fps} width={1920} height={1080} />
          </Folder>
          <Folder name="PMP-11-2">
            <Composition id="Pmp112Masterclass" component={Pmp112Masterclass} durationInFrames={draftTimingsPmp112.totalFrames} fps={draftTimingsPmp112.fps} width={1920} height={1080} />
          </Folder>
        </Folder>
      </Folder>
      <Folder name="CFM-Course">
        <Folder name="CFM-0-3">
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
        </Folder>
        <Folder name="CFM-0-2">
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
        </Folder>
        <Folder name="CFM-0-1">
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
        </Folder>
      </Folder>
      <Folder name="CMRP-Course">
        <Folder name="CMRP-7-1">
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
        </Folder>
        <Folder name="CMRP-6-3">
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
        </Folder>
        <Folder name="CMRP-6-2">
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
        </Folder>
        <Folder name="CMRP-6-1">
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
        </Folder>
        <Folder name="CMRP-5-3">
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
        </Folder>
        <Folder name="CMRP-5-2">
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
        </Folder>
        <Folder name="CMRP-5-1">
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
        </Folder>
        <Folder name="CMRP-4-5">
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
        </Folder>
        <Folder name="CMRP-4-4">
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
        </Folder>
        <Folder name="CMRP-4-3">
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
        </Folder>
        <Folder name="CMRP-4-2">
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
        </Folder>
        <Folder name="CMRP-4-1">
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
        </Folder>
        <Folder name="CMRP-3-3">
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
        </Folder>
        <Folder name="CMRP-3-2">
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
        </Folder>
        <Folder name="CMRP-3-1">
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
        </Folder>
        <Folder name="CMRP-2-4">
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
        </Folder>
        <Folder name="CMRP-2-3">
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
        </Folder>
        <Folder name="CMRP-2-2">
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
        </Folder>
        <Folder name="CMRP-2-1">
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
        </Folder>
        <Folder name="CMRP-1-2">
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
        </Folder>
        <Folder name="CMRP-1-1">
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
        </Folder>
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
      </Folder>
    </>
  );
};
