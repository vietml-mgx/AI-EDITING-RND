const fs=require('fs');
const names=['Olaf Apple Slide','Olaf Pop Squash','Olaf Focus In','Olaf Shimmer Sweep','Olaf Gravity Drop','Olaf 3D Flip','Olaf Keyword Highlight','Olaf Wave Loop','Olaf Gradient Flow','Olaf Stretch Slide'];
const out=[];
const clean=p=>{ const o={m:p.match,n:p.name}; if(p.children) o.c=p.children.map(clean); else { if(p.value!==undefined&&p.value!==null&&typeof p.value!=='string'&&!(p.value&&p.value.text)) o.v=p.value; if(p.expr) o.e=p.expr; } return o; };
for(const n of names){
  const o=eval(fs.readFileSync('C:/Users/V2-M4/Shared/ae-rebuild/dumps/'+n+'.json','utf8').replace(/\r?\n/g,'\\n'));
  const ch=o.text.children; const st=ch.find(x=>x.match==='ADBE Text Document').value;
  const more=(ch.find(x=>x.match==='ADBE Text More Options')||{children:[]}).children.map(clean);
  const anims=(ch.find(x=>x.match==='ADBE Text Animators')||{children:[]}).children.map(a=>({name:a.name, sel:(a.children.find(x=>x.match==='ADBE Text Selectors').children[0].children||[]).map(clean), props:(a.children.find(x=>x.match==='ADBE Text Animator Properties').children||[]).map(clean)}));
  const fx=(o.effects.children||[]).map(e=>({name:e.name, m:e.match, c:(e.children||[]).map(clean)}));
  out.push({name:n, threeD:o.layer.threeD, tracking:st.tracking, more, anims, fx});
}
fs.writeFileSync('C:/Users/V2-M4/Shared/ae-rebuild/rebuild-spec.json', JSON.stringify(out));
console.log('specs', out.length, out.map(s=>s.name+':'+s.anims.length+'a/'+s.fx.length+'fx').join(', '));