"""Check Android update compatibility before changing the distributed APK."""
from pathlib import Path
from subprocess import check_output
import json, re, sys
from xml.etree import ElementTree as ET

apk = sys.argv[1]
expected = '8634a6f800ae860e5f99f01774bd031a5b32fc6fedfb032b7b427e36b9ce1659'
cert = check_output(['java','-jar','apksigner.jar','verify','--print-certs',apk], text=True)
if re.findall(r'^Signer #\d+ certificate SHA-256 digest: (\w+)$',cert,re.M) != [expected]:
    sys.exit('Signing certificate mismatch. The existing release was left unchanged.')
manifest = ET.parse('Atlas/AndroidManifest.xml').getroot()
tag = '{http://schemas.android.com/apk/res/android}'
name, code = manifest.get(tag+'versionName'), manifest.get(tag+'versionCode')
previous = json.loads(Path('version.json').read_text())
badging = check_output(['./aapt2','dump','badging',apk],text=True)
if not badging.startswith(f"package: name='app.atlas.provinces' versionCode='{code}' versionName='{name}'"):
    sys.exit('Package or version differs from the expected Android update.')
if int(code) <= previous['versionCode']:
    sys.exit('The version code needs to increase for an update.')
print('Compatible Bahubeejapala Maps signing identity and Android version verified.')
