// Điểm vào cho render dự phòng: đọc cấu hình từ URL (?fps=&w=&h=&frames=&props=)
import React from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {Provider} from './remotion-shim';
import {KineticCaptions} from '../src/KineticCaptions';

const q = new URLSearchParams(location.search);
const config = {
  fps: Number(q.get('fps') || 30),
  width: Number(q.get('w') || 1080),
  height: Number(q.get('h') || 1920),
  durationInFrames: Number(q.get('frames') || 750),
};
const props = JSON.parse(q.get('props') || '{"srtFile":"captions.srt"}');
const root = createRoot(document.getElementById('root')!);
const draw = (f: number) =>
  root.render(<Provider frame={f} config={config}><KineticCaptions {...props} /></Provider>);
(window as any).__setFrame = (f: number) => flushSync(() => draw(f));
draw(0);
