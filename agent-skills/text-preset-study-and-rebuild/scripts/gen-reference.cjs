const fs=require('fs');
const F=String.fromCharCode(96).repeat(3); const B=String.fromCharCode(96);
const names=['Olaf Apple Slide','Olaf Pop Squash','Olaf Focus In','Olaf Shimmer Sweep','Olaf Gravity Drop','Olaf 3D Flip','Olaf Keyword Highlight','Olaf Wave Loop','Olaf Gradient Flow','Olaf Stretch Slide'];
const outDir=process.argv[2]; fs.mkdirSync(outDir,{recursive:true});
const fmt=v=>Array.isArray(v)?'['+v.map(n=>+(+n).toFixed(4)).join(', ')+']':(typeof v==='number'?+(+v).toFixed(4):JSON.stringify(v));
const code=(s)=>B+s+B;
for(const n of names){
 const raw=fs.readFileSync('C:/Users/V2-M4/Shared/ae-rebuild/dumps/'+n+'.json','utf8').replace(/\r?\n/g,'\\n'); const o=eval(raw);
 let md='# '+n+' — cấu trúc đầy đủ (đọc từ preset gốc, 2026-12-11)\n\n';
 md+='Dùng file này để AI dựng lại preset từ project trống. Thứ tự: (1) tạo text layer, (2) thêm effect điều khiển đúng tên, (3) với mỗi animator: thêm thuộc tính, thêm **Expression Selector**, dán expression Amount, đặt giá trị / expression của thuộc tính.\n\n';
 const st=o.text.children.find(x=>x.match==='ADBE Text Document').value;
 md+='## Layer\n\n- 3D layer: '+o.layer.threeD+'\n- Source Text: tracking '+st.tracking+', justification '+st.justification+' (7415 = center)\n';
 const more=o.text.children.find(x=>x.match==='ADBE Text More Options'); if(more) for(const c of more.children) md+='- More Options › '+c.name+' ('+code(c.match)+') = '+fmt(c.value)+'\n';
 md+='\n## Effect điều khiển (layer › Effects)\n\n| Tên effect | matchName | Thuộc tính đã đổi |\n|---|---|---|\n';
 for(const e of (o.effects.children||[])){ const ch=(e.children||[]).map(c=>c.name+'='+fmt(c.value)+(c.expr?' (expr)':'')).join('; '); md+='| '+e.name+' | '+code(e.match)+' | '+(ch||'mặc định (0 / tắt)')+' |\n'; }
 const anims=(o.text.children.find(x=>x.match==='ADBE Text Animators')||{children:[]}).children; md+='\n## Text Animators ('+anims.length+')\n';
 anims.forEach((a,i)=>{ md+='\n### '+(i+1)+'. '+a.name+'\n\n'; const sel=a.children.find(x=>x.match==='ADBE Text Selectors').children[0]; md+='Selector: **Expression Selector** ('+code('ADBE Text Expressible Selector')+')\n\n';
  for(const c of (sel.children||[])){ if(c.expr) md+='Amount expression ('+code(c.match)+'):\n\n'+F+'js\n'+c.expr+'\n'+F+'\n\n'; else md+='- '+c.name+' ('+code(c.match)+') = '+fmt(c.value)+'\n'; }
  const props=a.children.find(x=>x.match==='ADBE Text Animator Properties').children||[]; md+='\nThuộc tính (giá trị = trạng thái khi selector = 100 %):\n\n| Thuộc tính | matchName | Giá trị | Expression |\n|---|---|---|---|\n';
  for(const p of props) md+='| '+p.name+' | '+code(p.match)+' | '+(p.value!==undefined?fmt(p.value):'')+' | '+(p.expr?'có (xem dưới)':'')+' |\n';
  for(const p of props) if(p.expr) md+='\n'+p.name+' expression:\n\n'+F+'js\n'+p.expr+'\n'+F+'\n';
 });
 fs.writeFileSync(outDir+'/'+n.replace('Olaf ','').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.md', md);
}
console.log('ok');