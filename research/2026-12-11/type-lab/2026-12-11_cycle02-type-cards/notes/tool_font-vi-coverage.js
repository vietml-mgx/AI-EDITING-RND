
// TYPE LAB cycle02 — download OFL fonts from github.com/google/fonts and check Vietnamese cmap coverage (no install)
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const fams=[['Jost','jost/Jost[wght].ttf'],['League Spartan','leaguespartan/LeagueSpartan[wght].ttf'],['Questrial','questrial/Questrial-Regular.ttf'],['Josefin Sans','josefinsans/JosefinSans[wght].ttf'],['Be Vietnam Pro','bevietnampro/BeVietnamPro-Regular.ttf'],['Inter','inter/Inter[opsz,wght].ttf'],['Montserrat','montserrat/Montserrat[wght].ttf'],['Playfair Display','playfairdisplay/PlayfairDisplay[wght].ttf'],['Playfair Display Italic','playfairdisplay/PlayfairDisplay-Italic[wght].ttf'],['Instrument Serif Italic','instrumentserif/InstrumentSerif-Italic.ttf'],['Fraunces Italic','fraunces/Fraunces-Italic[SOFT,WONK,opsz,wght].ttf'],['DM Serif Display Italic','dmserifdisplay/DMSerifDisplay-Italic.ttf'],['Noto Serif Display Italic','notoserifdisplay/NotoSerifDisplay-Italic[wdth,wght].ttf'],['Anton','anton/Anton-Regular.ttf'],['Bebas Neue','bebasneue/BebasNeue-Regular.ttf']];
function cmapSet(buf){const n=buf.readUInt16BE(4);let off=-1;for(let i=0;i<n;i++){const r=12+i*16;if(buf.toString('ascii',r,r+4)==='cmap')off=buf.readUInt32BE(r+8);}
 if(off<0)throw new Error('no cmap');const nt=buf.readUInt16BE(off+2);const subs=[];for(let i=0;i<nt;i++){const r=off+4+i*8;subs.push({p:buf.readUInt16BE(r),e:buf.readUInt16BE(r+2),o:off+buf.readUInt32BE(r+4)});}
 const set=new Set();for(const s of subs){const f=buf.readUInt16BE(s.o);
  if(f===12){const ng=buf.readUInt32BE(s.o+12);for(let g=0;g<ng;g++){const r=s.o+16+g*12;const a=buf.readUInt32BE(r),b=buf.readUInt32BE(r+4),gid=buf.readUInt32BE(r+8);for(let c=a;c<=b;c++)if(gid+(c-a))set.add(c);}}
  else if(f===4){const segX2=buf.readUInt16BE(s.o+6);const ends=s.o+14,starts=ends+segX2+2,deltas=starts+segX2,ros=deltas+segX2;for(let i=0;i<segX2/2;i++){const e=buf.readUInt16BE(ends+2*i),st=buf.readUInt16BE(starts+2*i),d=buf.readInt16BE(deltas+2*i),ro=buf.readUInt16BE(ros+2*i);for(let c=st;c<=e&&c!==0xFFFF;c++){let gid;if(ro===0)gid=(c+d)&0xFFFF;else{const gi=ros+2*i+ro+2*(c-st);gid=buf.readUInt16BE(gi);if(gid)gid=(gid+d)&0xFFFF;}if(gid)set.add(c);}}}}
 return set;}
async function main(){
 const nam=await (await fetch('https://raw.githubusercontent.com/googlefonts/nam-files/main/subsets-input/vietnamese_unique-glyphs.nam')).text();
 const need=[...nam.matchAll(/^0x([0-9A-Fa-f]{4,5})/gm)].map(m=>parseInt(m[1],16));
 // full Vietnamese lowercase+uppercase letters (precomposed) used in a practical test
 const viText='aăâbcdđeêghiklmnoôơpqrstuưvxyáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ';
 const viAll=[...new Set([...viText,...viText.toUpperCase()])].map(c=>c.codePointAt(0));
 const rows=[];
 for(const [label,rel] of fams){ const dir=rel.split('/')[0];
  try{
   const url='https://raw.githubusercontent.com/google/fonts/main/ofl/'+rel.split('/').map(encodeURIComponent).join('/');
   const res=await fetch(url); if(!res.ok) throw new Error('HTTP '+res.status+' '+url);
   const buf=Buffer.from(await res.arrayBuffer()); const pick={name:rel.split('/')[1],download_url:url};
   const fp=path.join(OUT,pick.name.replace(/[\[\],]/g,'_')); fs.writeFileSync(fp,buf);
   const set=cmapSet(buf);
   const missNam=need.filter(c=>!set.has(c)), missVi=viAll.filter(c=>!set.has(c));
   rows.push({label,dir,file:pick.name,local:fp,url:pick.download_url,bytes:buf.length,sha256:crypto.createHash('sha256').update(buf).digest('hex'),cmapCount:set.size,namTotal:need.length,namMissing:missNam.length,viTotal:viAll.length,viMissing:missVi.length,viMissingChars:String.fromCodePoint(...missVi.slice(0,40)),comb:[0x300,0x301,0x303,0x309,0x323].map(c=>set.has(c)?1:0).join('')});
  }catch(e){rows.push({label,dir,err:String(e).slice(0,200)});}
 }
 fs.writeFileSync(path.join(OUT,'_coverage.json'),JSON.stringify(rows,null,1));
 console.log(JSON.stringify(rows.map(r=>r.err?[r.label,'ERR',r.err]:[r.label,r.file,'cmap',r.cmapCount,'nam miss',r.namMissing+'/'+r.namTotal,'vi miss',r.viMissing+'/'+r.viTotal,r.viMissingChars,'comb',r.comb])));
}
main();