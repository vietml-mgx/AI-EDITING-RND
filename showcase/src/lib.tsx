import React from 'react';
import {staticFile, interpolate} from 'remotion';
export const C = {bg:'#011E24', bg2:'#022A32', mint:'#00F7A9', white:'#F4FBF9', dim:'#7FA6A0', line:'rgba(0,247,169,0.25)', card:'rgba(2,42,50,0.72)'};
export const fontCss = `
@font-face{font-family:'Inter';src:url('${staticFile('fonts/Inter.ttf')}') format('truetype');font-weight:100 900;}
@font-face{font-family:'Playfair';src:url('${staticFile('fonts/PlayfairItalic.ttf')}') format('truetype');font-style:italic;font-weight:400 900;}
@font-face{font-family:'BeVN';src:url('${staticFile('fonts/BeVietnamPro.ttf')}') format('truetype');}
`;
export const Fonts: React.FC = () => <style>{fontCss}</style>;
// expo-out đã chuẩn hoá (giống khối thời gian của preset Olaf)
export const eo = (p: number) => { const x = Math.min(Math.max(p, 0), 1); return (1 - Math.pow(2, -10 * x)) / (1 - Math.pow(2, -10)); };
// back-out, overshoot nhỏ (≤ 8 % quãng đường)
export const bo = (p: number, s = 1.2) => { const x = Math.min(Math.max(p, 0), 1) - 1; return x * x * ((s + 1) * x + s) + 1; };
export const prog = (f: number, start: number, dur: number) => Math.min(Math.max((f - start) / dur, 0), 1);
export const Grid: React.FC<{f:number}> = ({f}) => (
  <div style={{position:'absolute',inset:0,backgroundImage:`linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,backgroundSize:'80px 80px',opacity:0.18,transform:`translateY(${-(f*0.3)%80}px)`}}/>
);
export const Glow: React.FC<{x:number;y:number;r:number;o?:number}> = ({x,y,r,o=0.35}) => (
  <div style={{position:'absolute',left:x-r,top:y-r,width:r*2,height:r*2,borderRadius:'50%',background:`radial-gradient(circle, rgba(0,247,169,${o}) 0%, rgba(0,247,169,0) 70%)`}}/>
);
// chữ hiện từng ký tự: lệch Y + mờ + opacity, stagger theo frame (kiến trúc Olaf Apple Slide)
export const StaggerText: React.FC<{text:string;f:number;start:number;dur?:number;sg?:number;rise?:number;style?:React.CSSProperties}> = ({text,f,start,dur=14,sg=1.2,rise=40,style}) => (
  <span style={{display:'inline-block',whiteSpace:'pre',...style}}>
    {[...text].map((ch,i)=>{ const p=eo(prog(f,start+i*sg,dur)); return <span key={i} style={{display:'inline-block',opacity:p,transform:`translateY(${(1-p)*rise}px)`,filter:`blur(${(1-p)*8}px)`}}>{ch}</span>; })}
  </span>
);
export const fade = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
