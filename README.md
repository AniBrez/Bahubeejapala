# Bahubeejapala

An Android geography trainer with six offline decks, 360 map-based flashcards and 126 photographs. Previously called Waymark.

[Download the signed APK](https://github.com/AniBrez/Bahubeejapala/raw/refs/heads/main/Bahubeejapala.apk) · [Version and checksum](version.json) · [Source credits](CREDITS.md)

## Install and update

Open the APK on Android with a current System WebView. If Waymark is installed, choose **Update**. The Android application ID, signer and on-device progress key remain unchanged. Avoid uninstalling because that deletes the locally saved history. The original Waymark version requires a manual download for this first update.

In version 1.1.0, open **Settings → App updates → Check for updates**. The app retrieves version.json over HTTPS from this repository only when requested. If the version code is higher, it offers a download from the fixed GitHub repository. Android checks the signing identity at installation. The app does not silently install packages. The checksum is displayed for manual comparison. Study history stays in WebView local storage. There is no account, analytics service or background polling.

## Practice

| Deck | Cards | What to look for |
|---|---:|---|
| United States | 157 | Each of the 50 states has a photo, highway pair and phone area code. Some have additional route markers or codes. DC is on the map but excluded from the challenge. |
| Indonesia | 90 | All 38 provinces have a local government name. There are 37 registration-prefix cards and 15 photographs. |
| Turkey | 38 | Plates, municipal services, landscapes and signs |
| Philippines | 25 | Roadside markers, agriculture and urban transport |
| Russia | 25 | Local languages, registration codes and geography |
| Metropolitan France | 25 | Architecture, regional languages and postal codes |

Open the US or Indonesian country deck and tap **Browse states** or **Browse provinces** for the field guide. Search a place, road or code. **One per state** and **One per province** cover the entire country once regardless of your short session size. Pause and use Continue on the Today screen to resume later.

Four choices provides labeled suggestions. Open map accepts any mapped area. Use pinch zoom and drag, or select a name from the search list. Each answer is graded by administrative area. Map points represent areas, not camera coordinates. Alaska and Hawaii are insets. Try Photo first to hide written hints. A wrong or guessed response schedules review in ten minutes. Three consecutive recalls mark a card mastered.

The photos are regional examples from Commons. Road pairs and local signs are learning diagrams. Phone numbers move with their owners and some route combinations repeat. Use the accompanying context to distinguish them. Plates indicate registration areas. The Jakarta metro B code covers parts of several provinces, so Jakarta has a city name card instead. Older Papua registrations may predate the new prefixes.

## Development

Open Atlas/assets/index.html locally in a current browser to preview the interface. Plain JavaScript, CSS and canvas handle the interface and maps. The Android wrapper lives in Atlas/smali. Its local asset location preserves upgrade continuity.

- app.js handles navigation, settings, collections and progress.
- quiz.js handles sessions, reviews, explanations and statistics.
- field.js handles state and province guides, nationwide challenges and updates.
- maps.js and indonesia.js contain projected administrative outlines. map.js renders and hit-tests them.
- data.js and expansion.js contain cards and credits. Use unique stable IDs to preserve progress. Each photo card has a matching WebP and credit entry. Edit expansion.js directly to develop new clues.
- art.js contains simplified diagrams. Study data loads locally without remote code.

### Test

Use Python 3 with Playwright and Chromium installed. From the repository root run the following commands.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests.py
python3 maptest.py
python3 allmap.py
python3 release-test.py
```

These are browser tests. Also test real APK installation, resuming a previous session, internet access and Android back navigation on a device before distribution.

### Sign a build

Use Java, Python 3, Apktool 2.9.3 and Android SDK build tools. Supply apktool.jar, aapt2 and apksigner.jar in the root or adjust build.sh for local tool locations. Use your own private signing key. Set KEYSTORE and PASSWORD_FILE to external paths and KEY_ALIAS to the signing alias. Run sh build.sh and python3 verify.py. Never commit the signing key, passwords or SDK tools. An independently signed fork should use its own package ID, update URLs and storage key. It cannot update a differently signed installation in place.

For a maintainer release, increase the version code, set the numeric x.y.z version in AndroidManifest.xml, apktool.yml and field.js, update whats-new.txt and rebuild. Run python3 release.py to generate version.json. Verify the APK with apksigner and check that its signing certificate matches the previous build. Commit the signed APK and version.json together with the source. Keep the names and main branch URLs stable.
