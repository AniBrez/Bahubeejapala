# Bahubeejapala

An Android geography trainer with six offline decks, 507 map-based flashcards and 138 photographs. Previously called Waymark.

[Download the signed APK](https://github.com/AniBrez/Bahubeejapala/raw/refs/heads/main/Bahubeejapala.apk) · [Version and checksum](version.json) · [Source credits](CREDITS.md)

## Install and update

Open the APK on Android with a current System WebView. If Waymark is installed, choose **Update**. The Android application ID, signer and on-device progress key remain unchanged. Avoid uninstalling because that deletes the locally saved history. The original Waymark version requires a manual download for this first update.

From version 1.1.0 onward, open **Settings → App updates → Check for updates**. The app retrieves version.json over HTTPS from this repository only when requested. If the version code is higher, it offers a download from the fixed GitHub repository. Android checks the signing identity at installation. The app does not silently install packages. The checksum is displayed for manual comparison. Study history stays in WebView local storage. There is no account, analytics service or background polling.

## 1.4.0 source update

Open **Philippine provinces** on Today or in the Philippine deck. A name appears above a blank map. Tap a province, adjust the orange selection and confirm. Review the correct outline and its location tip. Choose all 82 provinces, a short round or one island group. Saved rounds and misses are independent of existing regional and reading sessions.

Under **Roadside guide → Poles**, choose **Spot the difference** for ten comparisons per country. The answer explains how to distinguish similar hardware.

The existing APK and version.json stay at the last signed version until a matching signer completes the release.

## New in 1.3.0

Open **Read Cyrillic** from Today or Russia. Tap any of the 33 letter pairs for a memory tip and an example. Quiz in either direction. Latin readings use an English-friendly spelling key, with marks for soft and hard signs. Map names such as Moscow appear alongside readings such as Moskva. The map covers the 21 republics in the internationally recognized borders of Russia.

- **Republics** includes a second quiz matching a republic in Cyrillic to its capital in Cyrillic. The solution shows both Latin readings.
- **Cities** starts with the 16 biggest cities. Switch to the 21 republic capitals or the full collection of 100 cities across 83 federal subjects. These sets overlap.
- **Locate on the map** uses the standard regional scoring. Choose the federal subject containing the city. The 121 new Russian map cards are optional and stay out of mixed visual sessions.
- Reading and map rounds save separately. Change the session size to **All** to work through a whole set. Reading rounds prioritise misses and unseen items, award daily credit and allow retries.

Open **Roadside guide** from Today, the Philippines or Indonesia. Switch between countries to compare the same topic. Tap a row to inspect a clue and see the accepted areas. The current guide has 86 examples.

| Deck | Poles | Rails and road edges | Crops | Terrain and vegetation |
|---|---:|---:|---:|---:|
| Philippines | 14 | 9 | 7 | 9 |
| Indonesia | 20 | 12 | 9 | 6 |

A star marks a common clue. Plant reference photos show identifying features and can come from other countries. Use the caption for the regional question. Hardware illustrations simplify real equipment and paint patterns. Road maintenance, harvests and seasons can change a scene.

## Practice

Open **Common clues** on Today or inside any country. Each list gives a short inspection order with tappable examples, an explanation and a map. There are 90 examples in the six lists. These are curated priorities for ordinary street scenes. The app does not claim to measure how often they appear in a particular map pool.

| Deck | Cards | Examples |
|---|---:|---|
| United States | 135 | Roadside reflectors, utility pole bands, road paint, route marker shapes, crops and regional building styles |
| Indonesia | 126 | Roof materials, road posts, pole crossarms, crops, village terminology and local banners |
| Turkey | 30 | Agricultural patterns, urban signs and municipal services |
| Philippines | 53 | Pole tops, insulators, guardrails, terrain, plantations and public transport |
| Russia | 138 | 21 republics, 100 cities, building details, language and terrain |
| Metropolitan France | 25 | Wall materials, town signs and local languages |

- **Visual** is the default country practice filter. Phone and postal codes, and the Indonesian district-name drills, remain available through their own filters. Mixed practice excludes those optional drills.
- **Four choices** has one fitting marked option. **Open map** allows guesses anywhere in the country. A shared clue can have several accepted areas. Green highlights are the areas taught in the exercise, not an exhaustive distribution. For a photo with one answer, the target is the area where it was taken. A landscape alone may be ambiguous. Use the caption if needed.
- **Browse states** starts with a short set of observations for each state. **Browse provinces** lets you search Indonesian place names and signs. The 50-state and 38-province challenges still use one single-target clue per area. The province challenge includes local government names for full coverage. Neither challenge requires reading a car plate or recognizing a highway junction.
- Pinch to zoom, drag the map or use name search in Open map. Alaska and Hawaii are insets. Use Photo first to hide captions, tap photos to enlarge and save clues for later review.
- Progress and saved clues use stable IDs. The 1.2 update skips retired cards in old queues and bookmarks. Historical daily activity remains. A session made up entirely of retired cards is cleared. Misses and guesses return in ten minutes. Three consecutive recalls mark a card mastered.

## Development

Open Atlas/assets/index.html locally in a current browser to preview the interface. Plain JavaScript, CSS and canvas handle the interface and maps. The Android wrapper lives in Atlas/smali. Its local asset location preserves upgrade continuity.

- russian.js supplies the alphabet, reading key, cities and republics. academy.js handles the reading quizzes.
- roads.js contains regional practice data and plant credits. hardware.js draws pole and barrier illustrations and displays the roadside guide.
- app.js handles navigation, settings, collections and progress.
- quiz.js handles sessions, reviews, explanations and statistics.
- field.js handles state and province guides, nationwide challenges and updates.
- maps.js and indonesia.js contain projected administrative outlines. map.js renders and hit-tests them.
- data.js and expansion.js contain cards and credits. Use unique stable IDs to preserve progress. Each photo card has a matching WebP and credit entry. Edit expansion.js directly to develop new clues.
- art.js and signals.js draw simplified diagrams. common.js manages the common-clue lists and migration from version 1.1. Study data loads locally without remote code.

### Test

Use Python 3 with Playwright and Chromium installed. From the repository root run the following commands.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests.py
python3 maptest.py
python3 allmap.py
python3 release-test.py
python3 regress.py
python3 study-test.py
python3 province-test.py
```

These are browser tests. Also test real APK installation, resuming a previous session, internet access and Android back navigation on a device before distribution.

### Sign a build

Use Java, Python 3, Apktool 2.9.3 and Android SDK build tools. Supply apktool.jar, aapt2 and apksigner.jar in the root or adjust build.sh for local tool locations. Use the original Waymark signing key for in-place updates. The build checks the signing certificate before replacing the release APK. Set KEYSTORE and PASSWORD_FILE to external paths and KEY_ALIAS to the signing alias. Run sh build.sh and python3 verify.py. Never commit the signing key, passwords or SDK tools. An independently signed fork should use its own package ID, update URLs and storage key. It cannot update a differently signed installation in place.

For a maintainer release, increase the version code, set the numeric x.y.z version in AndroidManifest.xml, apktool.yml and field.js, update whats-new.txt and rebuild. Run python3 release.py to generate version.json. Verify the APK with apksigner and check that its signing certificate matches the previous build. Commit the signed APK and version.json together with the source. Keep the names and main branch URLs stable.
