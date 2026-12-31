#!/bin/sh
set -eu
java -jar apktool.jar b -f -p fw -a "$PWD/aapt2" --use-aapt2 Atlas -o unsigned.apk
python3 align.py
java -jar apksigner.jar sign --ks "$KEYSTORE" --ks-pass "file:$PASSWORD_FILE" --ks-key-alias "${KEY_ALIAS:-waymark}" --out Bahubeejapala.apk aligned.apk
java -jar apksigner.jar verify --verbose Bahubeejapala.apk
./aapt2 dump badging Bahubeejapala.apk | head -9
