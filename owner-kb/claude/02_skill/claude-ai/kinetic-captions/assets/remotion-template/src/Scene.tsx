import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from './theme';

/** Phòng tối + đèn neon hồng — giả lập bối cảnh khi chưa có video người nói. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker = 0.9 + 0.1 * Math.sin(frame / 7) * Math.sin(frame / 13);

  const dots = new Array(18).fill(0).map((_, i) => {
    const x = random(`x${i}`) * 1080;
    const y0 = random(`y${i}`) * 1920;
    const r = 6 + random(`r${i}`) * 26;
    const speed = 0.15 + random(`s${i}`) * 0.35;
    const y = ((y0 - frame * speed) % 1920 + 1920) % 1920;
    const o = 0.08 + 0.12 * (0.5 + 0.5 * Math.sin(frame / 20 + i));
    const pink = random(`c${i}`) > 0.5;
    return {x, y, r, o, pink};
  });

  return (
    <AbsoluteFill style={{background: THEME.bg}}>
      {/* đèn neon hồng phía sau vai trái */}
      <AbsoluteFill
        style={{
          opacity: flicker,
          background: `radial-gradient(ellipse 60% 26% at 14% 58%, ${THEME.neon}cc 0%, ${THEME.neonDeep}55 35%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute', left: -60, top: 1060, width: 520, height: 46, borderRadius: 30,
          background: THEME.neon, filter: 'blur(28px)', opacity: 0.85 * flicker,
        }}
      />
      {/* ánh tím lạnh góc phải */}
      <AbsoluteFill
        style={{background: `radial-gradient(ellipse 45% 30% at 88% 30%, ${THEME.lavenderDeep}33 0%, transparent 70%)`}}
      />
      {/* kệ/thiết bị mờ phía sau cho có chiều sâu */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: 760 + i * 95, top: 520 + i * 40, width: 70, height: 760 - i * 60,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))',
            borderRadius: 6, filter: 'blur(3px)',
          }}
        />
      ))}
      {/* bụi sáng bokeh */}
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: d.x, top: d.y, width: d.r, height: d.r, borderRadius: '50%',
            background: d.pink ? THEME.neon : THEME.lavender, opacity: d.o, filter: `blur(${d.r / 3}px)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/** Bóng người nói (placeholder). Khi có video thật, thay bằng bản tách nền có alpha. */
export const Subject: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const breathe = Math.sin((frame / fps) * 1.4) * 4;
  const sway = interpolate(Math.sin((frame / fps) * 0.6), [-1, 1], [-5, 5]);

  const torso =
    'M 30 1920 C 50 1560, 150 1390, 360 1320 C 440 1296, 476 1262, 484 1150 C 486 1100, 488 1060, 490 1010 L 590 1010 C 592 1060, 594 1100, 596 1150 C 604 1262, 640 1296, 720 1320 C 930 1390, 1030 1560, 1050 1920 Z';

  return (
    <AbsoluteFill style={{transform: `translate(${sway}px, ${breathe}px)`}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d1626" />
            <stop offset="1" stopColor="#09070d" />
          </linearGradient>
          <linearGradient id="rimMask" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
          </linearGradient>
          <mask id="rim">
            <rect width="1080" height="1920" fill="url(#rimMask)" />
          </mask>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g mask="url(#rim)" filter="url(#glow)" fill="none" strokeWidth="10">
          <path d={torso} stroke={THEME.neon} />
          <ellipse cx="540" cy="840" rx="152" ry="192" stroke={THEME.neon} />
        </g>
        <path d={torso} fill="url(#skin)" />
        <ellipse cx="540" cy="840" rx="152" ry="192" fill="url(#skin)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Hạt nhiễu film + viền tối. */
export const FilmFinish: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{opacity: 0.07, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(frame / 2) % 12} />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse 75% 60% at 50% 45%, transparent 55%, rgba(0,0,0,0.7) 100%)'}}
      />
    </>
  );
};
