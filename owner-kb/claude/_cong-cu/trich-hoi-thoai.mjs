// trich-hoi-thoai.mjs — Claude Code .jsonl -> markdown đọc được (chỉ lời Việt + Claude).
// Bỏ output công cụ, bỏ system-reminder, gom lệnh công cụ thành 1 dòng; GIỮ câu hỏi AskUserQuestion + câu trả lời của Việt.
// Che bí mật (token/key) trong bản trích. Đồng thời đếm bí mật trong bản gốc -> báo cáo (không sửa bản gốc).
// Dùng: node trich-hoi-thoai.mjs <thu-muc-projects> <thu-muc-ra> [bao-cao-bi-mat.txt]
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const [, , SRC, OUT, SECRET_REPORT] = process.argv;
if (!SRC || !OUT) { console.error('Dùng: node trich-hoi-thoai.mjs <projects> <out> [report]'); process.exit(1); }

const SECRETS = [
  ['anthropic', /sk-ant-[A-Za-z0-9_\-]{20,}/g],
  ['openai', /\bsk-[A-Za-z0-9]{32,}/g],
  ['github', /\b(?:ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/g],
  ['google-api', /\bAIza[0-9A-Za-z_\-]{35}/g],
  ['slack', /\bxox[abpr]-[A-Za-z0-9-]{10,}/g],
  ['huggingface', /\bhf_[A-Za-z0-9]{30,}/g],
  ['google-oauth', /\bya29\.[A-Za-z0-9_\-]{20,}/g],
  ['bearer', /Bearer\s+[A-Za-z0-9._\-]{30,}/g],
];
const mask = (s) => { for (const [, r] of SECRETS) s = s.replace(r, '***DA-CHE***'); return s; };

const projName = (n) => n.replace(/^G--Duc-Viet-/, '');
const slug = (s) => (s || '')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
  .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'khong-ten';
const pad = (n) => String(n).padStart(2, '0');
const local = (ts) => { const d = new Date(ts); return isNaN(d) ? null : d; };
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const toText = (c) => typeof c === 'string' ? c
  : Array.isArray(c) ? c.filter((b) => b && b.type === 'text').map((b) => b.text).join('\n') : '';

function cleanUser(s) {
  s = s.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '');
  const cmd = s.match(/<command-name>([\s\S]*?)<\/command-name>/);
  if (cmd) {
    const args = (s.match(/<command-args>([\s\S]*?)<\/command-args>/) || [, ''])[1];
    return `${cmd[1].trim()} ${args.trim()}`.trim();
  }
  s = s.replace(/<bash-input>([\s\S]*?)<\/bash-input>/g, '! $1');
  s = s.replace(/<(local-command-stdout|local-command-caveat|task-notification|bash-stdout|bash-stderr)>[\s\S]*?<\/\1>/g, '');
  return s.trim();
}

async function processFile(file) {
  const rl = readline.createInterface({ input: fs.createReadStream(file, { encoding: 'utf8' }), crlfDelay: Infinity });
  let title = '', first = null, last = null, turns = 0;
  const out = [], toolNames = new Map(), secretHits = {};
  let pending = {};
  const flush = () => {
    const k = Object.keys(pending);
    if (k.length) { out.push(`_(công cụ: ${k.map((n) => pending[n] > 1 ? `${n} ×${pending[n]}` : n).join(', ')})_\n`); pending = {}; }
  };
  for await (const line of rl) {
    if (!line) continue;
    for (const [name, r] of SECRETS) { const m = line.match(r); if (m) secretHits[name] = (secretHits[name] || 0) + m.length; }
    let o; try { o = JSON.parse(line); } catch { continue; }
    if (o.type === 'ai-title' && o.aiTitle) title = o.aiTitle;
    if (o.timestamp) { const d = local(o.timestamp); if (d) { if (!first) first = d; last = d; } }
    if ((o.type !== 'user' && o.type !== 'assistant') || !o.message || o.isSidechain || o.isMeta) continue;
    const c = o.message.content;
    const when = o.timestamp && local(o.timestamp) ? hm(local(o.timestamp)) : '';
    if (o.type === 'user') {
      const texts = []; let img = 0;
      if (typeof c === 'string') { const t = cleanUser(c); if (t) texts.push(t); }
      else if (Array.isArray(c)) {
        for (const b of c) {
          if (!b) continue;
          if (b.type === 'text') { const t = cleanUser(b.text || ''); if (t) texts.push(t); }
          else if (b.type === 'image') img++;
          else if (b.type === 'tool_result') {
            const nm = toolNames.get(b.tool_use_id);
            if (nm === 'AskUserQuestion' || nm === 'ExitPlanMode') {
              const t = toText(b.content).trim();
              if (t) { flush(); out.push(`> **Việt trả lời (${nm}):** ${mask(t).replace(/\n/g, '\n> ')}\n`); }
            }
          }
        }
      }
      if (texts.length || img) {
        flush();
        out.push(`### Việt · ${when}\n\n${mask(texts.join('\n\n'))}${img ? `\n\n_[${img} ảnh]_` : ''}\n`);
        turns++;
      }
      continue;
    }
    if (Array.isArray(c)) for (const b of c) {
      if (!b) continue;
      if (b.type === 'text' && b.text && b.text.trim()) { flush(); out.push(`**Claude:** ${mask(b.text.trim())}\n`); }
      else if (b.type === 'tool_use') {
        toolNames.set(b.id, b.name);
        if (b.name === 'AskUserQuestion' && b.input && Array.isArray(b.input.questions)) {
          flush();
          const qs = b.input.questions.map((q, i) =>
            `${i + 1}. **${q.question}**\n${(q.options || []).map((op) => `   - ${op.label}${op.description ? ' — ' + op.description : ''}`).join('\n')}`).join('\n');
          out.push(`**Claude hỏi:**\n${mask(qs)}\n`);
        } else pending[b.name] = (pending[b.name] || 0) + 1;
      }
    }
  }
  flush();
  return { title, first, last, out, turns, secretHits };
}

const index = [];
const secretLines = [];
fs.mkdirSync(OUT, { recursive: true });
for (const pdir of fs.readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const proj = projName(pdir.name);
  const pfull = path.join(SRC, pdir.name);
  const files = fs.readdirSync(pfull).filter((f) => f.endsWith('.jsonl'));
  let subagents = 0;
  for (const d of fs.readdirSync(pfull, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const sa = path.join(pfull, d.name, 'subagents');
    if (fs.existsSync(sa)) subagents += fs.readdirSync(sa).filter((f) => f.endsWith('.jsonl')).length;
  }
  for (const f of files) {
    const full = path.join(pfull, f);
    const sid = f.replace(/\.jsonl$/, '');
    const r = await processFile(full);
    const hits = Object.entries(r.secretHits);
    if (hits.length) secretLines.push(`${pdir.name}/${f}: ${hits.map(([k, v]) => `${k}=${v}`).join(', ')}`);
    if (!r.turns) continue;
    const d = r.first || new Date(fs.statSync(full).mtime);
    const name = `${ymd(d)}_${pad(d.getHours())}${pad(d.getMinutes())}_${sid.slice(0, 8)}_${slug(r.title)}.md`;
    const od = path.join(OUT, proj);
    fs.mkdirSync(od, { recursive: true });
    const head = `# ${r.title || '(không tên)'}\n\n- Dự án: \`${proj}\`\n- Phiên: \`${sid}\`\n- Thời gian: ${ymd(d)} ${hm(d)}${r.last ? ` → ${ymd(r.last)} ${hm(r.last)}` : ''}\n- Số lượt Việt nói: ${r.turns}\n- Bản gốc: \`_RIENG-TU/hoi-thoai-goc/projects/${pdir.name}/${f}\`\n\n---\n\n`;
    fs.writeFileSync(path.join(od, name), head + r.out.join('\n'), 'utf8');
    index.push({ proj, date: `${ymd(d)} ${hm(d)}`, title: r.title || '(không tên)', turns: r.turns, rel: `${proj}/${name}` });
    console.log(`  ${proj}/${name}  (${r.turns} lượt)`);
  }
  index.push({ proj, sub: subagents });
}

const rows = index.filter((x) => x.rel).sort((a, b) => a.date.localeCompare(b.date));
const subs = index.filter((x) => x.sub !== undefined);
const md = `# Lịch sử hội thoại (bản trích)\n\nSinh tự động bởi \`_cong-cu/trich-hoi-thoai.mjs\` lúc ${new Date().toISOString()}.\n` +
  `Chỉ gồm lời Việt + lời Claude + câu hỏi/trả lời chốt; lệnh công cụ gom thành 1 dòng; output công cụ bị bỏ; token/key đã che.\n` +
  `Bản gốc đầy đủ (.jsonl) ở \`_RIENG-TU/hoi-thoai-goc/\` — KHÔNG đẩy production.\n\n` +
  `Hội thoại của subagent không trích: ${subs.map((s) => `${s.proj} ${s.sub}`).join(', ')} file.\n\n` +
  `| Thời gian | Dự án | Tiêu đề | Lượt | File |\n|---|---|---|---|---|\n` +
  rows.map((x) => `| ${x.date} | ${x.proj} | ${x.title.replace(/\|/g, '/')} | ${x.turns} | [mở](${encodeURI(x.rel)}) |`).join('\n') + '\n';
fs.writeFileSync(path.join(OUT, 'INDEX.md'), md, 'utf8');
if (SECRET_REPORT) fs.writeFileSync(SECRET_REPORT,
  `Bí mật dạng token/key tìm thấy trong hội thoại GỐC (_RIENG-TU) — bản gốc giữ nguyên, bản trích đã che.\n` +
  (secretLines.length ? secretLines.join('\n') : '(không tìm thấy)') + '\n', 'utf8');
console.log(`== Trích xong ${rows.length} phiên. Bí mật trong bản gốc: ${secretLines.length} file.`);
