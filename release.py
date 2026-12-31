"""Create the update manifest after signing the APK."""
from pathlib import Path
from xml.etree import ElementTree as ET
import hashlib,json,re
root=ET.parse("Atlas/AndroidManifest.xml").getroot()
def android(key):return root.attrib['{http://schemas.android.com/apk/res/android}'+key]
apk=Path('Bahubeejapala.apk')
config=Path('Atlas/assets/field.js').read_text()
v=android('versionName')
number=int(android('versionCode'))
assert re.fullmatch(r'\d+\.\d+\.\d+',v) and ("VERSION='"+v+"', BUILD="+str(number)+";") in config
info=dict(package=root.attrib['package'],versionCode=number,versionName=v,sha256=hashlib.sha256(apk.read_bytes()).hexdigest(),sizeBytes=apk.stat().st_size,notes=Path('whats-new.txt').read_text().strip())
Path('version.json').write_text(json.dumps(info,indent=2)+'\n')
