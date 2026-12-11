import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Fonts, Grid, Glow, StaggerText, eo, prog, bo} from './lib';
export const Hero: React.FC = () => {
  const f = useCurrentFrame();
  const line = eo(prog(f, 40, 24));
  const badge = bo(prog(f, 62, 16));
  const out = eo(prog(f, 132, 16));
  const zoom = 1 + 0.06 * eo(prog(f, 0, 150));
  return (
    <AbsoluteFill style={{background:`radial-gradient(120% 90% at 50% 40%, ${C.bg2} 0%, ${C.bg} 70%)`,fontFamily:'Inter',overflow:'hidden'}}>
      <Fonts/>
      <Grid f={f}/>
      <Glow x={960} y={470} r={520} o={0.18*eo(prog(f,0,40))}/>
      <AbsoluteFill style={{transform:`scale(${zoom})`,opacity:1-out,justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
        <div style={{fontSize:30,letterSpacing:10,color:C.mint,fontWeight:600,marginBottom:28}}>
          <StaggerText text="KHÓA HỌC" f={f} start={4} sg={1.5} rise={20}/>
        </div>
        <div style={{fontSize:132,color:C.white,fontWeight:800,letterSpacing:-3,lineHeight:1}}>
          <StaggerText text="Editor " f={f} start={10} sg={1.4}/>
          <span style={{fontFamily:'Playfair',fontStyle:'italic',fontWeight:500,color:C.mint}}><StaggerText text="Thời Đại Mới" f={f} start={20} sg={1.4}/></span>
        </div>
        <div style={{width:720*line,height:3,background:C.mint,margin:'36px 0 30px',borderRadius:2,boxShadow:`0 0 24px ${C.mint}`}}/>
        <div style={{fontSize:38,color:C.white,fontWeight:400,opacity:line}}>by <b style={{fontWeight:700}}>Việt Mỏi Lưng</b> <span style={{color:C.dim}}>×</span> <b style={{fontWeight:700,color:C.mint}}>MagentX</b></div>
        <div style={{marginTop:46,padding:'14px 30px',border:`1.5px solid ${C.mint}`,borderRadius:999,fontSize:26,color:C.mint,transform:`scale(${0.6+0.4*badge})`,opacity:Math.min(badge*1.4,1),letterSpacing:2}}>AI EDITING R&amp;D · HỌC LIỆU ĐỘC QUYỀN</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
