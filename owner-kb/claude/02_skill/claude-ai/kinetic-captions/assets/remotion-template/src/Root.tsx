import React from 'react';
import {CalculateMetadataFunction, Composition, staticFile} from 'remotion';
import {KineticCaptions, KineticProps} from './KineticCaptions';
import {parseSrt} from './lib/srt';
import {TIMING} from './theme';

const FPS = 30;

// Thời lượng: props.durationSec nếu có (khớp video nền), không thì theo SRT: từ cuối + TIMING.tailSec
const calculateMetadata: CalculateMetadataFunction<KineticProps> = async ({props}) => {
  if (props.durationSec) return {durationInFrames: Math.round(props.durationSec * FPS)};
  const words = parseSrt(await fetch(staticFile(props.srtFile)).then((r) => r.text()));
  const lastMs = words.length ? words[words.length - 1].endMs : 5000;
  return {durationInFrames: Math.ceil((lastMs / 1000 + TIMING.tailSec) * FPS)};
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="KineticCaptions"
    component={KineticCaptions}
    durationInFrames={750}
    fps={FPS}
    width={1080}
    height={1920}
    calculateMetadata={calculateMetadata}
    defaultProps={
      {
        srtFile: 'captions.srt',
        // backgroundVideo: 'talking-head.mp4',     // video người nói (đặt trong public/)
        // subjectMatte: 'talking-head-alpha.webm', // bản tách nền có alpha để chữ nằm SAU người
      } satisfies KineticProps
    }
  />
);
