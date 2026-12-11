// Register compounds (subdraft folders) in the project's media library = draft_meta_info.json → draft_materials type 18
// ("Subprojects"), exactly like CapCut does for every compound (Việt 2026-11-09: "import hẳn media vào phần import của tab Media").
// Without this CapCut showed "Media Not Found" for Claude's compounds.  CapCut must be closed.
//   node register_subdrafts.js "<project>" <staging dir> [<staging dir> …]   (registers the subdraft folders each staging added)
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const FROM_INSTALL = process.argv.includes('--from-install');   // install_typo.ps1 already guarded this project (CapCut may run with OTHER projects)
const [PROJECT, ...stagings] = process.argv.slice(2).filter(a => a !== '--from-install');
if (!FROM_INSTALL && cp.execSync('tasklist /FI "IMAGENAME eq CapCut.exe" /NH', { encoding: 'utf8' }).includes('CapCut.exe')) { console.error('CapCut đang chạy'); process.exit(3); }
const read = f => JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''));
const newId = () => { const h = crypto.randomBytes(16).toString('hex').toUpperCase(); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16).toLowerCase()}-${h.slice(16, 20)}-${h.slice(20)}`; };
const metaF = path.join(PROJECT, 'draft_meta_info.json'), meta = read(metaF);
let bucket = meta.draft_materials.find(x => x.type === 18); if (!bucket) { bucket = { type: 18, value: [] }; meta.draft_materials.push(bucket); }
const have = new Set(bucket.value.map(v => v.file_Path));
const ids = stagings.flatMap(s => read(path.join(s, 'build_info.json')).newDirs.filter(d => /^subdraft[\\/]/.test(d)).map(d => d.split(/[\\/]/)[1]));
let add = 0;
for (const id of ids) {
  const fp = `./subdraft/${id}/sub_draft_config.json`; if (have.has(fp)) continue;
  const cfgF = path.join(PROJECT, 'subdraft', id, 'sub_draft_config.json'); if (!fs.existsSync(cfgF)) { console.log('thiếu', cfgF); continue; }
  const cfg = read(cfgF), now = Date.now(), dur = cfg.rough_cut_duration || read(path.join(PROJECT, 'subdraft', id, 'draft_content.json')).duration || 3000000;
  bucket.value.push({ ai_group_type: '', create_time: cfg.create_time || Math.floor(now / 1000), duration: dur, enter_from: 0, extra_info: cfg.name || 'Compound clip', file_Path: fp, height: 0, id: newId(),
    import_time: Math.floor(now / 1000), import_time_ms: cfg.import_time_ms || now, item_source: 1, material_color_tag: '', md5: '', metetype: 'combination',
    roughcut_time_range: { duration: dur, start: 0 }, sub_time_range: { duration: -1, start: -1 }, type: 18, width: 0 });
  have.add(fp); add++;
}
const bk = path.join('G:/Duc Viet/CLAUDE CODE/backups', `meta_${new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14)}_${path.basename(PROJECT)}_draft_meta_info.json`);
fs.copyFileSync(metaF, bk); fs.writeFileSync(metaF, JSON.stringify(meta));
console.log(`đăng ký ${add} compound (tổng type 18: ${bucket.value.length}); backup meta cũ: ${bk}`);
