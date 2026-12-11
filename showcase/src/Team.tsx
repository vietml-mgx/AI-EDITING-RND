import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Fonts, Grid, Glow, StaggerText, eo, prog, bo} from './lib';
const labs = [
  {k:'TYPE LAB', d:'Typography · Kinetic type · Caption'},
  {k:'MOTION LAB', d:'SaaS / UI motion · 2D / 3D'},
  {k:'CUT LAB', d:'Visual storytelling · Nhịp cắt'},
  {k:'SOUND LAB', d:'Sound design · Nhạc · Loudness'},
  {k:'RADAR', d:'Săn xu hướng · Creator · Envato'},
  {k:'PIPELINE', d:'Workflow · Automation · Tools'},
];
export const Team: React.FC = () => {
  const f = useCurrentFrame();
  // smooth zoom kiểu Screen Studio: 1.0 → 1.35, 18 frame, giữ ≥ 2 s
  const z = 1 + 0.25 * eo(prog(f, 118, 18));
  const head = bo(prog(f, 12, 18));
  return (
    <AbsoluteFill style={{background:C.bg,fontFamily:'Inter',overflow:'hidden'}}>
      <Fonts/>
      <Grid f={f}/>
      <div style={{position:'absolute',top:70,width:'100%',textAlign:'center',fontSize:28,letterSpacing:8,color:C.mint,fontWeight:600}}><StaggerText text="AI EDITING AGENT · 7 PHÒNG BAN" f={f} start={0} sg={0.8} rise={16}/></div>
      <AbsoluteFill style={{transform:`scale(${z})`,transformOrigin:'830px 560px'}}>
        <Glow x={960} y={300} r={300} o={0.22*head}/>
        <div style={{position:'absolute',left:960-230,top:200,width:460,height:150,borderRadius:28,background:`linear-gradient(135deg, ${C.mint}, #00C2A8)`,transform:`scale(${head})`,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',boxShadow:'0 30px 80px rgba(0,247,169,0.25)'}}>
          <div style={{fontSize:44,fontWeight:800,color:C.bg,letterSpacing:1}}>THE DIRECTOR</div>
          <div style={{fontSize:24,color:C.bg,opacity:0.8,fontWeight:500}}>Điều phối · Duyệt · Dựng lại · Báo cáo</div>
        </div>
        {labs.map((l,i)=>{ const p = eo(prog(f, 34 + i*5, 18)); const x = 120 + i*290; const ln = eo(prog(f, 30 + i*5, 14));
          return (<React.Fragment key={l.k}>
            <div style={{position:'absolute',left:960,top:350,width:2,height:90*ln,background:C.line}}/>
            <div style={{position:'absolute',left:Math.min(960,x+130),top:440,width:Math.abs(x+130-960)*ln,height:2,background:C.line}}/>
            <div style={{position:'absolute',left:x+130,top:440,width:2,height:60*ln,background:C.line}}/>
            <div style={{position:'absolute',left:x,top:500 + (1-p)*60,width:260,height:200,opacity:p,borderRadius:22,background:C.card,border:`1.5px solid ${i===2&&f>118?C.mint:'rgba(0,247,169,0.35)'}`,padding:24,boxSizing:'border-box',backdropFilter:'blur(12px)'}}>
              <div style={{width:44,height:44,borderRadius:12,background:'rgba(0,247,169,0.15)',border:`1px solid ${C.mint}`,display:'flex',alignItems:'center',justifyContent:'center',color:C.mint,fontWeight:800,fontSize:22}}>{String(i+1).padStart(2,'0')}</div>
              <div style={{marginTop:22,fontSize:30,fontWeight:800,color:C.white}}>{l.k}</div>
              <div style={{marginTop:10,fontSize:20,color:C.dim,lineHeight:1.35}}>{l.d}</div>
            </div>
          </React.Fragment>); })}
      </AbsoluteFill>
      <div style={{position:'absolute',bottom:60,width:'100%',textAlign:'center',fontSize:30,color:C.white,opacity:eo(prog(f,140,14))}}>
        <span style={{fontFamily:'Playfair',fontStyle:'italic',color:C.mint}}>Visual storytelling</span> là ưu tiên số 1
      </div>
    </AbsoluteFill>
  );
};
