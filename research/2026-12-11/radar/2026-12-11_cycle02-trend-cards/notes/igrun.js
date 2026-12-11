// RADAR cycle02: quy trình chụp profile + reel IG công khai (OpenClaw exec, browser tool). Dùng: eval(src)(handle, [idx...] | "none", [waitA,waitB], tabLabel)
(async function run(handle, pick, waitsMs, tab){
 const T = tab || 'radar-c02';
 const V = 'D:\\r&d OpenClaw\\EDITING LAB\\05_RADAR\\2026-12-11_cycle02-trend-cards\\04_frames\\';
 const out = {handle: handle, shots: [], reels: []};
 const safe = handle.replace(/\./g, '-');
 const cp = async (p, name) => { await exec({command: "Copy-Item -LiteralPath '" + p + "' -Destination '" + V + name + "' -Force"}); out.shots.push(name); };
 const sleep = async ms => { try { await browser({action: 'act', targetId: T, request: {kind: 'wait', timeMs: ms}}); } catch (e) {} };
 const CLOSE_FN = "() => { let n=0; document.querySelectorAll('svg[aria-label=\"Close\"]').forEach(s=>{ const b=s.closest('[role=button],button'); if(b){b.click(); n++;} }); return n; }";
 const closeDlg = async () => { try { await browser({action: 'act', targetId: T, request: {kind: 'evaluate', fn: CLOSE_FN}}); } catch (e) {} };
 const PROF_FN = "() => { const m=document.querySelector('meta[name=description]'); const hs=[...document.querySelectorAll('header')].map(x=>x.innerText).join(' | ').slice(0,700); const a=[...document.querySelectorAll('a[href*=\"/reel/\"],a[href*=\"/p/\"]')].map(x=>({h:x.getAttribute('href'), alt:(x.querySelector('img')||{}).alt||''})); return {title:document.title, meta:m?m.content:'', hs:hs, a:a.slice(0,12)}; }";
 const REEL_FN = "() => { const m=document.querySelector('meta[property=\"og:description\"]')||document.querySelector('meta[name=description]'); const v=document.querySelector('video'); return {meta:m?m.content.slice(0,600):'', dur: v? v.duration:null, t: v? v.currentTime:null, w: v? v.videoWidth:null, h: v? v.videoHeight:null}; }";
 await browser({action: 'navigate', targetId: T, url: 'https://www.instagram.com/' + handle + '/'});
 await sleep(2000);
 await closeDlg();
 const ev = await browser({action: 'act', targetId: T, request: {kind: 'evaluate', fn: PROF_FN}});
 out.profile = ev.result;
 const s = await browser({action: 'screenshot', targetId: T, type: 'jpeg'});
 await cp(s.path, safe + '_profile.jpg');
 if (pick === 'none') return out;
 const links = (ev.result && ev.result.a) || [];
 const chosen = pick ? pick.map(i => links[i]).filter(Boolean) : links.slice(3, 6);
 for (const l of chosen) {
   const code = l.h.split('/').filter(Boolean).pop();
   await browser({action: 'navigate', targetId: T, url: 'https://www.instagram.com/reel/' + code + '/'});
   await sleep(waitsMs ? waitsMs[0] : 2500);
   await closeDlg();
   const r = await browser({action: 'act', targetId: T, request: {kind: 'evaluate', fn: REEL_FN}});
   const s1 = await browser({action: 'screenshot', targetId: T, type: 'jpeg'});
   await cp(s1.path, safe + '_' + code + '_a.jpg');
   await sleep(waitsMs ? waitsMs[1] : 4000);
   await closeDlg();
   const s2 = await browser({action: 'screenshot', targetId: T, type: 'jpeg'});
   await cp(s2.path, safe + '_' + code + '_b.jpg');
   out.reels.push(Object.assign({code: code, alt: l.alt}, r.result || {}));
 }
 return out;
})
