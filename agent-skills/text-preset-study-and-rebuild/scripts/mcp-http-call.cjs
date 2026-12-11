// mcp-http-call.cjs — call Surehand MCP over Streamable HTTP (Việt's AE). Usage: node mcp-http-call.cjs <spec.json> <out.json>
// spec: {calls:[{tool,arguments,saveAs}], listTools?:bool, textChars?:n}. Token from agent-private secrets file. Never prints token.
const fs=require('fs'),path=require('path');
const sec=JSON.parse(fs.readFileSync('C:/Users/V2-M4/.openclaw/secrets/surehand-viet/config.json','utf8'));
const url='http://127.0.0.1:'+(sec.httpPort||8766)+'/mcp/'+sec.token;
const [,,specPath,outPath]=process.argv; const spec=JSON.parse(fs.readFileSync(specPath,'utf8'));
let id=0;
async function rpc(method,params){
  const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params})});
  let txt=await res.text();
  if(txt.startsWith('event:')||txt.includes('\ndata:')){ const d=txt.split('\n').filter(l=>l.startsWith('data:')).map(l=>l.slice(5).trim()).pop(); txt=d||txt; }
  try{ return JSON.parse(txt); }catch{ return {error:{message:'HTTP '+res.status+' '+txt.slice(0,200)}}; }
}
(async()=>{
  const out={started:new Date().toISOString(),results:[]};
  const init=await rpc('initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'director',version:'1'}}); out.server=init.result&&init.result.serverInfo;
  if(spec.listTools){ const l=await rpc('tools/list',{}); out.tools=(l.result?.tools||[]).map(t=>t.name); }
  let n=0;
  for(const c of spec.calls||[]){ const t0=Date.now(); const r=await rpc('tools/call',{name:c.tool,arguments:c.arguments||{}});
    const content=(r.result?.content||[]).map(x=>{ if(x.type==='image'&&x.data&&outPath){ const f=path.join(path.dirname(outPath),(c.saveAs||('call'+(++n)))+'.png'); fs.writeFileSync(f,Buffer.from(x.data,'base64')); return {type:'image',savedTo:path.basename(f)}; } if(x.type==='text') return {type:'text',text:x.text.slice(0,spec.textChars||4000)}; return {type:x.type}; });
    out.results.push({tool:c.tool,ms:Date.now()-t0,isError:!!(r.error||r.result?.isError),error:r.error,content}); }
  out.finished=new Date().toISOString();
  const s=JSON.stringify(out,null,1).split(sec.token).join('<TOKEN>');
  if(outPath) fs.writeFileSync(outPath,s); console.log(s.slice(0,spec.printChars||6000));
})();
