// MINI VIỆT — mascot 2D vẽ vector theo ngoại hình Việt trong clip: tóc đen bồng mái lệch, áo sơ mi caro nâu–xám cộc tay có chữ in trước ngực,
// xăm kín cẳng tay trái, quần jean tối, giày trắng. Tỉ lệ chibi (đầu ≈ 1/2.4 người). Không viền đen dày — mảng phẳng + 1 lớp bóng mềm + viền sáng teal.
// view: front | q (3/4) | side | back · mood: idle | talk | wow | happy · pose: stand | jump
import React from 'react';

const SK = '#F2CDB1', SK_D = '#DDAE8E', HAIR = '#15191B', HAIR_H = '#2C3438', SH = '#6E5D4F', SH_D = '#4A3D33', SH_L = '#8E7C6B', JEAN = '#2B3646', JEAN_D = '#1E2632', SHOE = '#ECE8E1', INK = '#0E1416', RIM = 'rgba(120,210,205,0.55)';

const Plaid: React.FC<{id: string}> = ({id}) => (
	<pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
		<rect width="22" height="22" fill={SH} />
		<rect x="0" y="8" width="22" height="5" fill={SH_D} opacity="0.75" />
		<rect x="8" y="0" width="5" height="22" fill={SH_D} opacity="0.6" />
		<rect x="0" y="17" width="22" height="1.6" fill={SH_L} opacity="0.7" />
		<rect x="17" y="0" width="1.6" height="22" fill={SH_L} opacity="0.6" />
	</pattern>
);

const Face: React.FC<{mood: string; dx?: number; side?: boolean; blink?: boolean}> = ({mood, dx = 0, side, blink}) => {
	const eyeH = blink ? 2 : mood === 'wow' ? 19 : mood === 'happy' ? 6 : 15;
	const ex = side ? [32 + dx] : [-24 + dx, 24 + dx];
	return (
		<g>
			{ex.map((x, i) => (
				<g key={i}>
					{mood === 'happy' && !blink ? (
						<path d={`M ${x - 9} 8 Q ${x} -2 ${x + 9} 8`} stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />
					) : (
						<>
							<ellipse cx={x} cy={6} rx={side ? 6 : 7.5} ry={eyeH / 2 + 1} fill={INK} />
							{!blink && <circle cx={x + 2.5} cy={2} r={2.4} fill="#fff" />}
						</>
					)}
					<path d={`M ${x - 11} ${-14 - (mood === 'wow' ? 5 : 0)} L ${x + 10} ${-16 - (mood === 'wow' ? 5 : 0)}`} stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
				</g>
			))}
			{/* má hồng nhẹ */}
			{!side && ex.map((x, i) => <ellipse key={'c' + i} cx={x + (i ? 6 : -6)} cy={24} rx={8} ry={4} fill="#E79B86" opacity="0.35" />)}
			{/* miệng */}
			{mood === 'talk' && <ellipse cx={dx + (side ? 40 : 0)} cy={36} rx={8} ry={7} fill="#7A2E2A" />}
			{mood === 'wow' && <ellipse cx={dx + (side ? 40 : 0)} cy={38} rx={7} ry={9} fill="#7A2E2A" />}
			{mood === 'happy' && <path d={`M ${dx - 12 + (side ? 38 : 0)} 30 Q ${dx + (side ? 38 : 0)} 44 ${dx + 12 + (side ? 38 : 0)} 30`} fill="#7A2E2A" />}
			{mood === 'idle' && <path d={`M ${dx - 8 + (side ? 38 : 0)} 34 Q ${dx + (side ? 38 : 0)} 38 ${dx + 8 + (side ? 38 : 0)} 34`} stroke="#7A2E2A" strokeWidth="4" fill="none" strokeLinecap="round" />}
		</g>
	);
};

export const MiniViet: React.FC<{view?: 'front' | 'q' | 'side' | 'back'; mood?: 'idle' | 'talk' | 'wow' | 'happy'; pose?: 'stand' | 'jump'; size?: number; blink?: boolean; uid?: string}> = ({view = 'front', mood = 'idle', pose = 'stand', size = 420, blink, uid = 'mv'}) => {
	const pid = `${uid}-plaid`;
	const jump = pose === 'jump';
	const back = view === 'back';
	const side = view === 'side';
	const q = view === 'q';
	const fdx = q ? 14 : 0; // mặt lệch sang phải khi 3/4
	// thân: 3/4 thu hẹp 12%, side thu 40%
	const sx = side ? 0.62 : q ? 0.88 : 1;
	return (
		<svg viewBox="-200 -260 400 600" width={size} height={size * 1.5} style={{overflow: 'visible'}}>
			<defs>
				<Plaid id={pid} />
				<radialGradient id={`${uid}-sh`} cx="0.3" cy="0.2" r="1">
					<stop offset="0" stopColor="#000" stopOpacity="0" />
					<stop offset="1" stopColor="#000" stopOpacity="0.28" />
				</radialGradient>
			</defs>
			{/* bóng đổ dưới chân */}
			<ellipse cx="0" cy={318} rx={jump ? 60 : 92} ry={jump ? 9 : 14} fill="#000" opacity={jump ? 0.18 : 0.3} />
			<g transform={jump ? 'translate(0,-70) rotate(-4)' : undefined}>
				{/* CHÂN */}
				<g transform={`scale(${sx},1)`}>
					{jump ? (
						<>
							<path d="M -38 150 L -60 230 L -30 238 L -12 160 Z" fill={JEAN} />
							<path d="M 12 150 L 52 210 L 74 190 L 36 140 Z" fill={JEAN_D} />
							<rect x="-74" y="226" width="54" height="24" rx="11" fill={SHOE} />
							<rect x="58" y="180" width="54" height="24" rx="11" fill={SHOE} transform="rotate(-35 85 192)" />
						</>
					) : (
						<>
							<rect x="-44" y="150" width="38" height="140" rx="12" fill={JEAN} />
							<rect x="6" y="150" width="38" height="140" rx="12" fill={side ? JEAN_D : JEAN} />
							<rect x="-52" y="282" width="52" height="26" rx="12" fill={SHOE} />
							<rect x="2" y="282" width="52" height="26" rx="12" fill={SHOE} />
						</>
					)}
				</g>
				{/* TAY (sau thân khi side/back) */}
				<g transform={`scale(${sx},1)`}>
					{/* tay trái (bên phải khung khi nhìn chính diện) — xăm kín cẳng tay */}
					<g transform={jump ? 'rotate(-150 70 20)' : mood === 'talk' ? 'rotate(-35 70 20)' : 'rotate(-8 70 20)'}>
						<rect x="58" y="10" width="40" height="58" rx="16" fill={`url(#${pid})`} />
						<rect x="62" y="60" width="32" height="70" rx="14" fill={SK} />
						<path d="M 66 70 q 10 8 0 16 q 10 8 0 16 M 80 66 q 8 12 -2 22 M 72 104 q 10 6 16 0" stroke="#3B4246" strokeWidth="3.2" fill="none" opacity="0.75" />
						<circle cx="78" cy="134" r="16" fill={SK} />
					</g>
					<g transform={jump ? 'rotate(140 -70 20)' : 'rotate(10 -70 20)'}>
						<rect x="-98" y="10" width="40" height="58" rx="16" fill={`url(#${pid})`} />
						<rect x="-94" y="60" width="32" height="70" rx="14" fill={SK} />
						<circle cx="-78" cy="134" r="16" fill={SK} />
					</g>
				</g>
				{/* THÂN áo caro */}
				<g transform={`scale(${sx},1)`}>
					<path d="M -72 6 Q -78 90 -66 160 L 66 160 Q 78 90 72 6 Q 40 -14 0 -14 Q -40 -14 -72 6 Z" fill={`url(#${pid})`} />
					<path d="M -72 6 Q -78 90 -66 160 L 66 160 Q 78 90 72 6 Q 40 -14 0 -14 Q -40 -14 -72 6 Z" fill={`url(#${uid}-sh)`} />
					{!back && !side && (
						<>
							{/* cổ áo mở + nẹp + chữ in trước ngực */}
							<path d="M -26 -12 L 0 26 L 26 -12 L 14 -14 L 0 8 L -14 -14 Z" fill={SK_D} />
							<path d="M -30 -12 L -6 30 L -18 34 Z M 30 -12 L 6 30 L 18 34 Z" fill={SH_L} />
							<line x1={0} y1={28} x2={0} y2={160} stroke={SH_D} strokeWidth="3" />
							<path d="M -46 46 l 6 -6 l 4 8 m 6 -8 l 0 10 m 6 -10 q 6 2 0 10 M -46 64 l 22 0 M -44 76 l 16 0 M -46 88 l 20 2" stroke="#EAE4D8" strokeWidth="2.6" fill="none" opacity="0.85" />
						</>
					)}
					{/* viền sáng teal (ánh tường) */}
					<path d="M 72 6 Q 78 90 66 160" stroke={RIM} strokeWidth="4" fill="none" />
				</g>
				{/* CỔ + ĐẦU */}
				<rect x="-16" y="-34" width="32" height="30" rx="10" fill={SK_D} />
				<g transform="translate(0,-118)">
					{/* tai */}
					{!back && <ellipse cx={side ? -10 : q ? 74 : 82} cy={8} rx={13} ry={18} fill={SK_D} />}
					{!back && !side && !q && <ellipse cx={-82} cy={8} rx={13} ry={18} fill={SK_D} />}
					{/* mặt */}
					<ellipse cx={side ? 10 : q ? 6 : 0} cy={4} rx={side ? 72 : q ? 80 : 84} ry={86} fill={back ? HAIR : SK} />
					{!back && <Face mood={mood} dx={fdx} side={side} blink={blink} />}
					{/* tóc: khối bồng trên đỉnh + mái lệch sang phải (như Việt) */}
					<path d={back ? 'M -88 -6 Q -96 -96 -10 -110 Q 80 -116 92 -30 Q 96 30 80 60 Q 0 90 -80 60 Q -96 30 -88 -6 Z' : side ? 'M -78 10 Q -86 -90 0 -104 Q 70 -110 86 -54 Q 90 -30 70 -24 Q 40 -40 10 -30 Q -20 -10 -40 30 Q -60 40 -78 10 Z' : 'M -92 14 Q -100 -86 -14 -108 Q 74 -122 96 -40 Q 102 -6 88 18 Q 76 -26 40 -34 Q 50 -10 26 -2 Q 18 -26 -4 -30 Q -10 -6 -34 -2 Q -36 -24 -56 -22 Q -74 -4 -92 14 Z'} fill={HAIR} transform={q ? 'translate(8,0)' : undefined} />
					<path d="M -40 -84 Q 10 -104 60 -80" stroke={HAIR_H} strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.8" />
					{/* lọn tóc dựng (đặc trưng tóc Việt) */}
					<path d="M 10 -104 q 10 -26 -6 -38 q 24 8 22 36" fill={HAIR} />
				</g>
			</g>
		</svg>
	);
};
