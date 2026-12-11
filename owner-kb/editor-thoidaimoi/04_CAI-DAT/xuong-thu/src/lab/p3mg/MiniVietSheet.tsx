// Tờ thiết kế MINI VIỆT để Việt duyệt trước khi dùng ở đoạn 5–6 (cut on action).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bg, C, FONT, useFonts} from './kit';
import {MiniViet} from './MiniViet';

const Cell: React.FC<{x: number; y: number; label: string; children: React.ReactNode}> = ({x, y, label, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
		{children}
		<div style={{font: `24px ${FONT}`, color: 'rgba(243,239,231,0.75)', marginTop: 4}}>{label}</div>
	</div>
);

export const MiniVietSheet: React.FC = () => {
	const ok = useFonts();
	if (!ok) return <AbsoluteFill style={{background: C.bg0}} />;
	return (
		<AbsoluteFill style={{background: C.bg0}}>
			<Bg f={0} halo={0.8} hx={0.5} hy={0.4} />
			<div style={{position: 'absolute', left: 60, top: 36, font: `46px ${FONT}`, color: C.y, letterSpacing: '-0.03em'}}>mini việt</div>
			<div style={{position: 'absolute', left: 64, top: 96, font: `22px ${FONT}`, color: 'rgba(243,239,231,0.6)'}}>tóc đen bồng mái lệch · sơ mi caro nâu xám cộc tay, chữ in trước ngực · xăm cẳng tay trái · jean tối · giày trắng</div>
			<Cell x={40} y={130} label="chính diện"><MiniViet view="front" size={240} uid="a" /></Cell>
			<Cell x={330} y={130} label="3/4"><MiniViet view="q" size={240} uid="b" /></Cell>
			<Cell x={620} y={130} label="nghiêng"><MiniViet view="side" size={240} uid="c" /></Cell>
			<Cell x={910} y={130} label="sau lưng"><MiniViet view="back" size={240} uid="d" /></Cell>
			<Cell x={1150} y={130} label="bật nhảy (cut on action)"><MiniViet view="q" pose="jump" mood="wow" size={240} uid="e" /></Cell>
			<div style={{position: 'absolute', left: 60, top: 560, font: `26px ${FONT}`, color: 'rgba(243,239,231,0.7)'}}>biểu cảm</div>
			{(['idle', 'talk', 'wow', 'happy'] as const).map((m, i) => (
				<div key={m} style={{position: 'absolute', left: 60 + i * 330, top: 600, width: 300, height: 300, overflow: 'hidden', display: 'flex', justifyContent: 'center'}}>
					<div style={{marginTop: -20}}>
						<MiniViet view="front" mood={m} size={300} uid={'m' + i} />
					</div>
				</div>
			))}
			{['bình thường', 'đang nói', 'ngạc nhiên', 'vui'].map((t, i) => (
				<div key={t} style={{position: 'absolute', left: 60 + i * 330, top: 920, width: 300, textAlign: 'center', font: `24px ${FONT}`, color: 'rgba(243,239,231,0.75)'}}>{t}</div>
			))}
		</AbsoluteFill>
	);
};
