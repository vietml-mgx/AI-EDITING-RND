import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ConnectorWipe, IrisTwin, WhipPan, ZoomMatch, ZoomThrough} from '../motion/transitionKit';
import {LAND} from '../motion/easing';
import {POP_OVER_8, seg} from '../motion/motion2';
import {Grain} from '../mv/kit';

// DEMO thư viện chuyển cảnh liền mạch (transitionKit): zoom xuyên chữ → whip pan → vật nối lướt ngang → iris 2 vòng → zoom-match.
// Mỗi cảnh: nền có ánh sáng trôi + chữ vào bằng LAND + camera trôi liên tục (không khung chết). Nhãn mono ghi tên kiểu chuyển cảnh.
export const CCK_FRAMES = 372;
const MINT = '#00F7A9';
const TEAL = '#022A32';
const SANS = '"Be Vietnam Pro", sans-serif';
const MONO = '"JetBrains Mono", monospace';
const CUTS = [66, 132, 198, 264, 318];

const Panel: React.FC<{bg: string; light: string; word: string; sub: string; color: string; label: string; from: number}> = ({bg, light, word, sub, color, label, from}) => {
	const f = useCurrentFrame();
	const lf = f - from;
	const t = f / 30;
	const drift = 60 * Math.sin(t * 1.3 + from);
	const cam = Math.min(1, Math.max(0, (lf + 8) / 74));
	const inW = LAND(seg(lf, -2, 14));
	const inS = LAND(seg(lf, 6, 14));
	const pop = POP_OVER_8(seg(lf, -2, 10));
	return (
		<AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 45% at ${50 + 18 * Math.sin(t * 0.7 + from)}% ${38 + 10 * Math.cos(t * 0.6)}%, ${light} 0%, rgba(0,0,0,0) 70%)`}} />
			<AbsoluteFill style={{transform: `translateY(${(drift - 160 * cam).toFixed(1)}px) scale(${(1 + 0.14 * cam).toFixed(4)}) rotate(${(1.2 * Math.sin(t * 0.8 + from)).toFixed(3)}deg)`}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: Math.min(1, Math.max(0, (lf + 2) / 3)), transform: `translateY(${((1 - inW) * 90).toFixed(1)}px) scale(${(0.8 + 0.2 * pop).toFixed(4)})`}}>
					<div style={{fontFamily: SANS, fontWeight: 800, fontSize: 132, letterSpacing: '-0.035em', lineHeight: 1.05, color, textShadow: color === MINT ? `0 0 30px ${MINT}88` : '0 0 18px rgba(255,255,255,.25)', whiteSpace: 'pre'}}>{word}</div>
				</div>
				<div style={{position: 'absolute', left: 80, right: 80, top: 1080, textAlign: 'center', opacity: inS, transform: `translateY(${((1 - inS) * 40).toFixed(1)}px)`, fontFamily: SANS, fontWeight: 500, fontSize: 40, color: color === TEAL ? 'rgba(2,42,50,.8)' : 'rgba(247,247,242,.82)'}}>{sub}</div>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: 72, top: 200, fontFamily: MONO, fontSize: 26, letterSpacing: '0.24em', color: color === TEAL ? 'rgba(2,42,50,.7)' : 'rgba(0,247,169,.8)'}}>{label}</div>
		</AbsoluteFill>
	);
};

const S = [
	(from: number) => <Panel from={from} bg={TEAL} light="rgba(40,140,140,.55)" word={'LIỀN\nMẠCH'} sub="Hai cảnh đọc chung một tiến độ" color="#F7F7F2" label="NEXT · WHIP PAN" />,
	(from: number) => <Panel from={from} bg="#0A3F49" light="rgba(0,247,169,.25)" word={'NHANH\nNHẤT'} sub="đúng frame cắt — mắt không kịp thấy" color={MINT} label="NEXT · VẬT NỐI LƯỚT NGANG" />,
	(from: number) => <Panel from={from} bg={MINT} light="rgba(255,255,255,.45)" word={'VẬT\nNỐI'} sub="một dải mint mang cảnh mới tới" color={TEAL} label="NEXT · IRIS HAI VÒNG" />,
	(from: number) => <Panel from={from} bg="#011418" light="rgba(0,247,169,.18)" word={'KHÉP\n& MỞ'} sub="mắt khép lại, thế giới mới nở ra" color="#F7F7F2" label="NEXT · ZOOM MATCH" />,
	(from: number) => <Panel from={from} bg={TEAL} light="rgba(40,140,140,.55)" word={'25 KIỂU'} sub="thư viện chuyển cảnh · MagentX" color={MINT} label="TRANSITION KIT" />,
];

export const ChuyenCanhKit: React.FC = () => {
	const f = useCurrentFrame();
	let node: React.ReactNode;
	if (f < CUTS[0] + 1) {
		// hook: chữ MAGENTX là cửa sổ nhìn vào cảnh 1 → lao xuyên nét chữ
		node = <ZoomThrough C={CUTS[0]} n={16} text="MAGENTX" size={250} ox={470} oy={960} B={S[0](CUTS[0])} />;
	} else if (f < CUTS[1] + 8) node = <WhipPan C={CUTS[1]} half={5} axis="x" sign={1} A={S[0](CUTS[0])} B={S[1](CUTS[1])} />;
	else if (f < CUTS[2] + 8) node = <ConnectorWipe C={CUTS[2]} A={S[1](CUTS[1])} B={S[2](CUTS[2])} />;
	else if (f < CUTS[3] + 16) node = <IrisTwin C={CUTS[3]} A={S[2](CUTS[2])} B={S[3](CUTS[3])} />;
	else node = <ZoomMatch C={CUTS[4]} A={S[3](CUTS[3])} B={S[4](CUTS[4])} amt={0.06} />;
	return (
		<AbsoluteFill style={{background: TEAL}}>
			{node}
			<Grain f={f} opacity={0.1} id="cck" />
		</AbsoluteFill>
	);
};
