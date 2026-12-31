from pathlib import Path
from zipfile import ZipFile
import struct
with ZipFile('Bahubeejapala.apk') as z:
 assert z.testzip()==None
 assert z.getinfo('resources.arsc').compress_type==0
 with open('Bahubeejapala.apk','rb') as f:
  for i in z.infolist():
   if not i.compress_type:
    f.seek(i.header_offset+26)
    assert (i.header_offset+30+sum(struct.unpack('<HH',f.read(4))))%4==0, i.filename
 for i in Path('Atlas/assets').rglob('*'):
  if i.is_file():assert i.read_bytes()==z.read(str(i.relative_to('Atlas')))
 print(len(z.namelist()),'files. Contents, ZIP alignment, assets OK.')
 print([i for i in z.namelist() if not i.startswith('assets/')])
