from zipfile import ZipFile,ZipInfo,ZIP_DEFLATED,ZIP_STORED
import struct
with ZipFile("unsigned.apk") as zin,ZipFile("aligned.apk","w") as zout:
 for src in zin.infolist():
  name=src.filename
  target=ZipInfo(name, (2026,12,30,12,0,0))
  target.compress_type= ZIP_STORED if (src.compress_type==ZIP_STORED or name.endswith((".arsc",".webp"))) else ZIP_DEFLATED
  if target.compress_type==ZIP_STORED:
   pad=(-(zout.fp.tell()+30+len(name.encode())))%4
   if pad: target.extra=struct.pack('<HH',0xcafe,pad)+bytes(pad)
  zout.writestr(target,zin.read(src))
