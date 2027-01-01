#!/bin/sh
set -eu
: "${KEYSTORE:?Set KEYSTORE to the existing Android release keystore}"
: "${PASSWORD_FILE:?Set PASSWORD_FILE to the protected password file}"
java -jar apktool.jar b -f -p fw -a "$PWD/aapt2" --use-aapt2 Atlas -o unsigned.apk
python3 align.py
candidate=$(mktemp -d ./build-sign.XXXXXX)
trap 'rm -f "$candidate/update.apk" "$candidate/update.apk.idsig"; rmdir "$candidate"' EXIT
java -jar apksigner.jar sign --ks "$KEYSTORE" --ks-pass "file:$PASSWORD_FILE" --ks-key-alias "${KEY_ALIAS:-waymark}" --out "$candidate/update.apk" aligned.apk
python3 verify-update.py "$candidate/update.apk"
mv "$candidate/update.apk" Bahubeejapala.apk
./aapt2 dump badging Bahubeejapala.apk | head -9
