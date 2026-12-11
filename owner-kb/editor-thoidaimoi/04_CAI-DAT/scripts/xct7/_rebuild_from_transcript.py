"""Rebuild the XCT7 scratchpad scripts (wiped with %TEMP%) by replaying Write/Edit tool calls
from the session transcript. Read-only on the transcript; writes into OUT."""
import json, os, sys
TR = sys.argv[1]; OUT = sys.argv[2]
files = {}
order = []
with open(TR, encoding='utf-8') as f:
    for line in f:
        try: ev = json.loads(line)
        except Exception: continue
        msg = ev.get('message') or {}
        content = msg.get('content')
        if not isinstance(content, list): continue
        for c in content:
            if not isinstance(c, dict) or c.get('type') != 'tool_use': continue
            name, inp = c.get('name'), c.get('input') or {}
            fp = inp.get('file_path', '')
            if 'scratchpad' not in fp or not fp.endswith('.py'): continue
            base = os.path.basename(fp)
            if name == 'Write':
                files[base] = inp.get('content', ''); order.append(('W', base))
            elif name == 'Edit' and base in files:
                old, new = inp.get('old_string', ''), inp.get('new_string', '')
                if old in files[base]:
                    files[base] = files[base].replace(old, new) if inp.get('replace_all') else files[base].replace(old, new, 1)
                    order.append(('E', base))
                else:
                    order.append(('E-miss', base))
os.makedirs(OUT, exist_ok=True)
for base, txt in files.items():
    open(os.path.join(OUT, base), 'w', encoding='utf-8').write(txt)
print(len(files), 'files:', ', '.join(sorted(files)))
print('edit misses:', [b for k, b in order if k == 'E-miss'])
