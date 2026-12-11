// thử nét chữ Futura (không dùng trong phim)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FUT} from './kit';

export const FontTest: React.FC = () => (
	<AbsoluteFill style={{background: '#06181d', color: '#fff', fontFamily: FUT, padding: 40, fontSize: 150, lineHeight: 1.3}}>
		{[400, 700, 900].map((w) => (
			<div key={w} style={{fontWeight: w, whiteSpace: 'nowrap', letterSpacing: '-0.02em'}}>
				{w} SÁNG TẠO
			</div>
		))}
		{[700, 900].map((w) => (
			<div key={w} style={{fontWeight: w, whiteSpace: 'nowrap', letterSpacing: '-0.02em', color: '#ffd60a'}}>
				CỨ ĐỂ HỌ NHÌN
			</div>
		))}
		{[700, 900].map((w) => (
			<div key={w} style={{fontWeight: w, whiteSpace: 'nowrap', fontSize: 90}}>
				Cứ để họ sao chép {w}
			</div>
		))}
	</AbsoluteFill>
);
