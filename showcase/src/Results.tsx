import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, Fonts, Grid, StaggerText, eo, prog, bo} from './lib';
const stats = [
  {n:92, label:'thẻ kỹ thuật cho AI', s:'đã kiểm tự động · 0 lỗi'},
  {n:455, label:'luật dựng dạng máy đọc', s:'có mức bằng chứng'},
  {n:226, label:'tình huống → quyết định', s:'dữ liệu train agent'},
  {n:10, label:'preset dựng lại từ trống', s:'trùng 100 % pixel', suf:'/10'},
];
export const Results: React.FC = () => {
  const f = useCurrentFrame();
  // con trỏ tới thẻ cuối, click ở frame 120; zoom tới đích trước click 10 frame
  const cx = 300 + 1180 * eo(prog(f, 92, 22)), cy = 860 - 260 * eo(prog(f, 92, 22));
  const click = f >= 120 && f < 126;
  const z = 1 + 0.5 * eo(prog(f, 98, 12));
  return (
    <AbsoluteFill style={{background:C.bg,fontFamily:'Inter',overflow:'hidden'}}>
      <Fonts/>
      <Grid f={f}/>
      <AbsoluteFill style={{transform:`scale(${z})`,transformOrigin:'1480px 560px'}}>
        <div style={{position:'absolute',left:140,top:110,fontSize:64,fontWeight:800,color:C.white,letterSpacing:-1}}>
          <StaggerText text="Kết quả R&D " f={f} start={0} sg={1}/><span style={{fontFamily:'Playfair',fontStyle:'italic',fontWeight:500,color:C.mint}}><StaggerText text="đêm đầu tiên" f={f} start={10} sg={1}/></span>
        </div>
        {stats.map((s,i)=>{ const p=eo(prog(f,18+i*7,20)); const cnt=Math.round(s.n*eo(prog(f,24+i*7,40))); const x=140+i*420;
          return (<div key={i} style={{position:'absolute',left:x,top:300+(1-p)*50,width:380,height:420,opacity:p,borderRadius:28,background:C.card,border:`1.5px solid ${i===3&&f>=120?C.mint:'rgba(0,247,169,0.3)'}`,padding:36,boxSizing:'border-box',transform:`scale(${i===3&&f>=120?1+0.03*bo(prog(f,120,10)):1})`}}>
            <div style={{fontSize:120,fontWeight:800,color:C.mint,lineHeight:1,letterSpacing:-4}}>{cnt}{s.suf??''}</div>
            <div style={{marginTop:26,fontSize:32,color:C.white,fontWeight:700,lineHeight:1.2}}>{s.label}</div>
            <div style={{marginTop:14,fontSize:22,color:C.dim}}>{s.s}</div>
            <div style={{position:'absolute',left:36,right:36,bottom:40,height:8,borderRadius:4,background:'rgba(255,255,255,0.08)'}}><div style={{width:`${100*eo(prog(f,30+i*7,45))}%`,height:'100%',borderRadius:4,background:C.mint}}/></div>
          </div>); })}
        <svg style={{position:'absolute',left:cx,top:cy,opacity:eo(prog(f,86,8))}} width="44" height="56" viewBox="0 0 22 28"><path d="M1 1 L1 22 L7 17 L11 26 L15 24 L11 15 L19 15 Z" fill="#fff" stroke="#011E24" strokeWidth="1.5"/></svg>
        {click && <div style={{position:'absolute',left:cx-30,top:cy-30,width:60,height:60,borderRadius:'50%',border:`3px solid ${C.mint}`,opacity:1-(f-120)/6,transform:`scale(${1+(f-120)/3})`}}/>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
