"""Create both ZIPs using only the Python standard library. No preprocessing."""
from pathlib import Path
import json
from zipfile import ZipFile,ZipInfo,ZIP_DEFLATED
root=Path(__file__).resolve().parent
ext=root/'extension'
manifest=json.loads((ext/'manifest.json').read_text())
(root/'dist').mkdir(exist_ok=True)
slug=manifest['name'].replace(' ','')
for target in ['firefox','chromium']:
 path=root/'dist'/f"{slug}-{target}-{manifest['version']}.zip"
 with ZipFile(path,'w') as z:
  for f in sorted(ext.rglob('*')):
   if not f.is_file() or f.suffix not in ['.png','.html','.css','.json','.js']:continue
   data=f.read_bytes()
   if f.name=='manifest.json' and target=='firefox':
    data=(json.dumps({**manifest,**json.loads((root/'firefox.json').read_text())},indent=2)+'\n').encode()
   entry=ZipInfo(f.relative_to(ext).as_posix())
   entry.external_attr=0o100644<<16
   z.writestr(entry,data,compress_type=ZIP_DEFLATED)
