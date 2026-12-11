import React, {useMemo} from 'react';
import {
  AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import {Background, FilmFinish, Subject} from './Scene';
import {buildPages, Page, Run} from './lib/pages';
import {Word} from './lib/srt';
import {useCaptions} from './lib/useCaptions';
import {useFonts} from './lib/fonts';
import {LAYOUT, THEME, TIMING} from './theme';

export type KineticProps = {
  srtFile: string;
  backgroundVideo?: string; // video người nói (trong public/)
  subjectMatte?: string;    // video người đã tách nền, có alpha (WebM VP9) — để chữ nằm sau người
  durationSec?: number;     // ép thời lượng (thường = độ dài video nền); bỏ trống = theo SRT
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const FILL: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'};
const msToFrame = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

/* ---------- Cỡ chữ tự co giãn theo độ dài ---------- */
const keySize = (run: Run) => {
  const text = run.words.map((w) => w.text).join(' ');
  const single = LAYOUT.textMaxWidth / (text.length * 0.5);
  if (single >= 110) return {size: Math.min(LAYOUT.keyMaxSize, single), wrap: false};
  const longest = Math.max(...run.words.map((w) => w.text.length));
  return {size: Math.min(LAYOUT.keyMaxSize, LAYOUT.textMaxWidth / (longest * 0.52)), wrap: true};
};

/* ---------- 1 từ: mờ nhoè -> rõ nét, trượt lên, nảy nhẹ ---------- */
const WordView: React.FC<{word: Word; kind: 'normal' | 'key'; size: number}> = ({word, kind, size}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - msToFrame(word.startMs, fps);
  const isKey = kind === 'key';

  const s = spring({
    frame: Math.max(0, local),
    fps,
    config: isKey ? {damping: 12, stiffness: 170, mass: 0.7} : {damping: 20, stiffness: 210, mass: 0.6},
  });
  const opacity = interpolate(local, [0, 5], [0, 1], clamp);
  const blur = interpolate(local, [0, TIMING.enterFrames], [isKey ? 18 : 10, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const y = interpolate(s, [0, 1], [isKey ? 36 : 18, 0]);
  const scale = interpolate(s, [0, 1], [isKey ? 1.3 : 1.1, 1]);

  if (!isKey) {
    return (
      <span
        style={{
          display: 'inline-block', opacity, transform: `translateY(${y}px) scale(${scale})`,
          filter: `blur(${blur}px)`, color: THEME.ink, fontFamily: THEME.sans, fontSize: size,
          letterSpacing: '-0.01em', textShadow: '0 2px 4px rgba(0,0,0,0.55), 0 2px 16px rgba(0,0,0,0.65)',
        }}
      >
        {word.text}
      </span>
    );
  }

  // từ khoá: ánh sáng bùng lên lúc xuất hiện rồi dịu lại
  const glow = interpolate(local, [0, 6, 22], [0, 1, 0.6], clamp);
  return (
    <span
      style={{
        display: 'inline-block', opacity, transform: `translateY(${y}px) scale(${scale})`,
        fontFamily: THEME.serif, fontStyle: 'italic', fontWeight: 700, fontSize: size, lineHeight: 1,
        letterSpacing: '-0.02em',
        padding: '0.16em 0.1em 0.08em', margin: '-0.16em -0.1em -0.08em', // chừa chỗ cho dấu tiếng Việt
        backgroundImage: `linear-gradient(180deg, ${THEME.lavender} 15%, ${THEME.lavenderMid} 70%, ${THEME.lavenderDeep} 100%)`,
        WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
        filter: `blur(${blur}px) drop-shadow(0 3px 10px rgba(0,0,0,0.55)) drop-shadow(0 0 ${12 + 10 * glow}px rgba(123,92,255,${0.55 + 0.4 * glow})) drop-shadow(0 0 46px rgba(123,92,255,${0.35 * glow}))`, // bóng tối giữ chữ đọc được trên nền sáng (da, tường)
      }}
    >
      {word.text}
    </span>
  );
};

/* ---------- Chuyển động chung của cả trang: trôi nhẹ + trượt đi ---------- */
const usePageMotion = (page: Page) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = msToFrame(page.startMs, fps);
  const exitStart = msToFrame(page.exitStartMs, fps);
  const dir = page.index % 2 === 0 ? 1 : -1;

  const drift = interpolate(frame - start, [0, 120], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const e = interpolate(frame, [exitStart, exitStart + TIMING.exitFrames], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});

  return {
    transform: `translateX(${dir * (14 * drift - 120 * e)}px) scale(${1 + 0.04 * drift})`,
    opacity: 1 - e,
    filter: e > 0 ? `blur(${12 * e}px)` : undefined,
  };
};

/* ---------- Lớp chữ phía trước (vùng ngực) ---------- */
const FrontText: React.FC<{page: Page}> = ({page}) => {
  const motion = usePageMotion(page);
  const runs = page.runs.filter((r) => r.style !== 'depth');
  const keyIdx = runs.findIndex((r) => r.style === 'key');

  return (
    <AbsoluteFill
      style={{alignItems: 'center', justifyContent: 'center', paddingTop: LAYOUT.textCenterOffset}}
    >
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, ...motion}}>
        {runs.map((run, i) => {
          if (run.style === 'key') {
            const {size, wrap} = keySize(run);
            return (
              <div
                key={i}
                style={{
                  display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap', justifyContent: 'center',
                  columnGap: '0.2em', rowGap: '0.02em', maxWidth: LAYOUT.textMaxWidth + 80, fontSize: size,
                }}
              >
                {run.words.map((w, j) => <WordView key={j} word={w} kind="key" size={size} />)}
              </div>
            );
          }
          // dòng chữ nhỏ: lệch trái nếu đứng trước từ khoá, lệch phải nếu đứng sau
          const shift = keyIdx < 0 ? 0 : i < keyIdx ? -90 : 90;
          return (
            <div
              key={i}
              style={{
                display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.24em',
                maxWidth: LAYOUT.textMaxWidth, transform: `translateX(${shift}px)`, fontSize: LAYOUT.smallSize,
              }}
            >
              {run.words.map((w, j) => <WordView key={j} word={w} kind="normal" size={LAYOUT.smallSize} />)}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Lớp chữ khổng lồ phía SAU người nói ---------- */
const DepthText: React.FC<{page: Page}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const motion = usePageMotion(page);
  const run = page.runs.find((r) => r.style === 'depth');
  if (!run) return null;

  const text = run.words.map((w) => w.text).join(' ').toUpperCase();
  const local = frame - msToFrame(run.words[0].startMs, fps);
  const s = spring({frame: Math.max(0, local), fps, config: {damping: 16, stiffness: 120, mass: 0.9}});
  const size = Math.min(320, 940 / (text.length * 0.6));

  return (
    <AbsoluteFill style={{alignItems: 'center', top: LAYOUT.depthTop, ...motion}}>
      <div
        style={{
          fontFamily: THEME.display, fontWeight: 700, fontSize: size, lineHeight: 1.1,
          letterSpacing: `${interpolate(s, [0, 1], [0.35, 0.02])}em`,
          opacity: interpolate(local, [0, 6], [0, 1], clamp),
          transform: `translateY(${interpolate(s, [0, 1], [120, 0])}px) scale(${interpolate(s, [0, 1], [0.85, 1])})`,
          backgroundImage: `linear-gradient(180deg, #f3eeff 0%, ${THEME.lavenderMid} 55%, ${THEME.lavenderDeep}00 100%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
          filter: `blur(${interpolate(local, [0, 10], [20, 0], clamp)}px) drop-shadow(0 0 30px rgba(123,92,255,0.55))`,
          padding: '0.34em 0.2em 0.12em', // chừa chỗ cho dấu chồng của chữ IN HOA (Ắ, Ỗ, Ấ)
          marginTop: '-0.34em',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Composition chính ---------- */
export const KineticCaptions: React.FC<KineticProps> = ({srtFile, backgroundVideo, subjectMatte}) => {
  useFonts();
  const words = useCaptions(srtFile);
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const exitMs = (TIMING.exitFrames / fps) * 1000;
  const pages = useMemo(
    () => buildPages(words, {
      gapMs: TIMING.pageGapMs, maxWords: TIMING.maxWordsPerPage, exitMs,
      holdAfterMs: TIMING.holdAfterMs, totalMs: (durationInFrames / fps) * 1000,
    }),
    [words, exitMs, durationInFrames, fps],
  );

  const tMs = (frame / fps) * 1000;
  const visible = pages.filter((p) => tMs >= p.startMs - 40 && tMs <= p.exitStartMs + exitMs + 40);

  // camera đẩy chậm + rung tay nhẹ — chỉ cho nền giả lập; video thật đã có chuyển động máy cầm tay
  const real = Boolean(backgroundVideo);
  const push = interpolate(frame, [0, durationInFrames], [1, real ? 1.03 : 1.06]);
  const shakeX = real ? 0 : Math.sin(frame / 17) * 2.2 + Math.sin(frame / 7.3) * 0.8;
  const shakeY = real ? 0 : Math.cos(frame / 21) * 2 + Math.sin(frame / 9.1) * 0.7;
  const fadeOut = interpolate(frame, [durationInFrames - 8, durationInFrames - 1], [1, 0], clamp);

  return (
    <AbsoluteFill style={{background: THEME.bg, overflow: 'hidden', opacity: fadeOut}}>
      <AbsoluteFill style={{transform: `scale(${push}) translate(${shakeX}px, ${shakeY}px)`}}>
        {backgroundVideo ? <OffthreadVideo src={staticFile(backgroundVideo)} style={FILL} /> : <Background />}
        {visible.map((p) => <DepthText key={`d${p.index}`} page={p} />)}
        {backgroundVideo
          ? subjectMatte && <OffthreadVideo src={staticFile(subjectMatte)} transparent muted style={FILL} />
          : <Subject />}
      </AbsoluteFill>
      {visible.map((p) => <FrontText key={`f${p.index}`} page={p} />)}
      <FilmFinish />
    </AbsoluteFill>
  );
};
