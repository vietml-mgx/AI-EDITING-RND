// Mini engine mô phỏng API Remotion để render thử trong sandbox (không có internet để cài Remotion thật).
import React, {createContext, useContext} from 'react';

type Cfg = {fps: number; width: number; height: number; durationInFrames: number; id?: string};
const FrameCtx = createContext(0);
const CfgCtx = createContext<Cfg>({fps: 30, width: 1080, height: 1920, durationInFrames: 750});

export const Provider: React.FC<{frame: number; config: Cfg; children: React.ReactNode}> = ({frame, config, children}) => (
  <CfgCtx.Provider value={config}><FrameCtx.Provider value={frame}>{children}</FrameCtx.Provider></CfgCtx.Provider>
);
export const useCurrentFrame = () => useContext(FrameCtx);
export const useVideoConfig = () => useContext(CfgCtx);

type Ease = (t: number) => number;
export const Easing = {
  linear: (t: number) => t,
  quad: (t: number) => t * t,
  cubic: (t: number) => t * t * t,
  in: (e: Ease) => e,
  out: (e: Ease) => (t: number) => 1 - e(1 - t),
  inOut: (e: Ease) => (t: number) => (t < 0.5 ? e(t * 2) / 2 : 1 - e((1 - t) * 2) / 2),
};

export const interpolate = (
  input: number, inRange: number[], outRange: number[],
  opts: {extrapolateLeft?: string; extrapolateRight?: string; easing?: Ease} = {},
) => {
  let i = 1;
  while (i < inRange.length - 1 && input > inRange[i]) i++;
  const [a, b] = [inRange[i - 1], inRange[i]];
  const [c, d] = [outRange[i - 1], outRange[i]];
  let t = (input - a) / (b - a);
  if (t < 0 && opts.extrapolateLeft === 'clamp') t = 0;
  if (t > 1 && opts.extrapolateRight === 'clamp') t = 1;
  if (opts.easing && t >= 0 && t <= 1) t = opts.easing(t);
  return c + (d - c) * t;
};

export const spring = ({frame, fps, config = {}, from = 0, to = 1}: {
  frame: number; fps: number; config?: {damping?: number; stiffness?: number; mass?: number}; from?: number; to?: number;
}) => {
  const {damping = 10, stiffness = 100, mass = 1} = config;
  if (frame <= 0) return from;
  let x = 0, v = 0;
  const sub = 20, dt = 1 / fps / sub;
  for (let k = 0; k < Math.round(frame * sub); k++) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt; x += v * dt;
  }
  return from + (to - from) * x;
};

export const random = (seed: string | number) => {
  let h = 2166136261;
  for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  h += 0x6d2b79f5; let t = h;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const staticFile = (p: string) => '/' + p.replace(/^\//, '');
let pending = 0;
export const delayRender = (_label?: string) => { pending++; return pending; };
export const continueRender = (_h: number) => { pending--; };
export const cancelRender = (e: unknown) => { console.error('cancelRender', e); (window as any).__error = String(e); };
(window as any).__pending = () => pending;

export const AbsoluteFill: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', ...style}}>{children}</div>
);
// OffthreadVideo trong sandbox: hiển thị chuỗi ảnh đã tách sẵn (.sandbox/frames/<key>/00000.jpg|png)
const frameSets = (): Record<string, {src: string; ext: string; frames: Set<number>}> => {
  const w = window as any;
  if (!w.__FRAMESETS) {
    w.__FRAMESETS = {};
    for (const [k, v] of Object.entries<any>(w.__FRAMES || {})) w.__FRAMESETS[k] = {...v, frames: new Set(v.frames)};
  }
  return w.__FRAMESETS;
};
export const OffthreadVideo: React.FC<any> = ({src, style}) => {
  const frame = useCurrentFrame();
  const sets = frameSets();
  const key = Object.keys(sets).find((k) => String(src).endsWith(sets[k].src));
  if (!key || !sets[key].frames.has(frame)) return null;
  return (
    <img
      src={`/__frames/${key}/${String(frame).padStart(5, '0')}.${sets[key].ext}`}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style}}
    />
  );
};
export const Composition: React.FC<any> = () => null;
export const registerRoot = () => {};
