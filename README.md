# Bahubeejapala Maps

An Android geography trainer with seven offline decks, 816 map-based flashcards and 138 photographs. The maps branch carries Android package app.atlas.provinces.

[Download the signed APK](https://github.com/AniBrez/Bahubeejapala/raw/refs/heads/maps/Bahubeejapala.apk) · [Version and checksum](version.json) · [Source credits](CREDITS.md)

[Terms of use](STREET-VIEW.md#terms-of-use) · [Privacy](STREET-VIEW.md#privacy)

## Street View in 1.6.0

Open **Settings → Street View**. Save a personal Google Maps Platform key for Street View Static API, then tap **Test with one image**. Use a dedicated key with API restrictions, billing enabled and a project quota. For Android app restrictions the release package is `app.atlas.provinces` and the SHA-1 certificate fingerprint is `29:30:87:35:4B:28:C1:9A:C4:4D:5B:A4:32:6F:BF:3B:3A:4F:3E:93`. Test your key on the device. Keep private credentials out of the repository.

**Today → Street View poles** includes ten Indonesian, eight Philippine and ten Vietnamese viewpoints and twelve comparison questions. A study card starts with the detail. Region practice opens with a wide shot and asks where that specific photo was taken. Retry misses from the result screen. In a comparison, enlarge both photos to inspect fine detail without another request. Each new angle or resumed photo requires a new image. Explore opens Google Maps without passing the key. The offline exercises remain available without a key.

The in-app limit is 250 image attempts per device per local day, including tests and retries. The count can reset if app data is cleared. Cloud quotas are separate. No Street View images ship in the APK. The browser preview supports links and offline content. The native Android bridge is required for key storage and in-app photographs.

## Install and update

Open the signed APK on Android and choose **Update** to retain your Maps 1.4.x progress. From Maps 1.4.1 onward you can also use **Settings → App updates → Check for updates**. The updater reads version.json from this branch and links to the signed APK here.

If you have **Bahubeejapala 1.3.0** or **Waymark**, Maps installs alongside it. The legacy app uses a different signing key and package. Leave it installed to keep its local history. Maps cannot import that private data. The original download and update feed remain on main.

## Vietnam in 1.5.0

Open **Vietnam field guide** on Today or in the Vietnam deck. Read an address from the end, check the pole hardware, then compare nearby crops, buildings and terrain. The 59 field cards cover 14 pole clues, 12 landscape clues, 8 crops, 6 building styles, 12 language clues and 7 highway clues. The two plant photos show species. Original diagrams isolate the features to look for.

- **Practice → Current names → All 34** shows a name above an unlabelled map. Tap an outline and confirm. The older names round includes 30 older labels and asks for the area that contains them today. The map simplifies coastlines and omits remote island groups.
- **Spot the difference** compares ten pairs of poles with a regional map after each answer. Use these as regional tendencies and cross-check a second clue.
- **Lookup** accepts names without accents, registration prefixes and landlines. For example, try Binh Thuan, 86 or 0252. Towns, landlines and registration prefixes have separate optional quizzes. A registration identifies the issuing area. The vehicle may have travelled.

## Province and pole practice

Open **Philippine provinces** on Today or in the Philippine deck. A name appears above a blank map. Tap a province, adjust the orange selection and confirm. Review the correct outline and its location tip. Choose all 82 provinces, a short round or one island group. Saved rounds and misses are independent of existing regional and reading sessions.

Under **Roadside guide → Poles**, choose **Spot the difference** for ten comparisons per country. The answer explains how to distinguish similar hardware.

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

Open **Common clues** on Today or inside any country. Each list gives a short inspection order with tappable examples, an explanation and a map. There are 116 examples in the seven lists. These are curated priorities for ordinary street scenes. The app does not claim to measure how often they appear in a particular map pool.

| Deck | Cards | Examples |
|---|---:|---|
| United States | 135 | Roadside reflectors, utility pole bands, road paint, route marker shapes, crops and regional building styles |
| Indonesia | 126 | Roof materials, road posts, pole crossarms, crops, village terminology and local banners |
| Turkey | 30 | Agricultural patterns, urban signs and municipal services |
| Philippines | 53 | Pole tops, insulators, guardrails, terrain, plantations and public transport |
| Russia | 138 | 21 republics, 100 cities, building details, language and terrain |
| Vietnam | 309 | Regional clues, current and former names, town signs, landlines and registration prefixes |
| Metropolitan France | 25 | Wall materials, town signs and local languages |

- **Visual** is the default country practice filter. Phone and postal codes, and the Indonesian district-name drills, remain available through their own filters. Mixed practice excludes those optional drills.
- **Four choices** has one fitting marked option. **Open map** allows guesses anywhere in the country. A shared clue can have several accepted areas. Green highlights are the areas taught in the exercise, not an exhaustive distribution. For a photo with one answer, the target is the area where it was taken. A landscape alone may be ambiguous. Use the caption if needed.
- **Browse states** starts with a short set of observations for each state. **Browse provinces** lets you search Indonesian place names and signs. The 50-state and 38-province challenges still use one single-target clue per area. The province challenge includes local government names for full coverage. Neither challenge requires reading a car plate or recognizing a highway junction.
- Pinch to zoom, drag the map or use name search in Open map. Alaska and Hawaii are insets. Use Photo first to hide captions, tap photos to enlarge and save clues for later review.
- Progress and saved clues use stable IDs. The 1.2 update skips retired cards in old queues and bookmarks. Historical daily activity remains. A session made up entirely of retired cards is cleared. Misses and guesses return in ten minutes. Three consecutive recalls mark a card mastered.

## Development

Open Atlas/assets/index.html locally in a current browser to preview the interface. Plain JavaScript, CSS and canvas handle the interface and maps. The Android wrapper lives in Atlas/smali. Its local asset location preserves upgrade continuity.

- vietnam.js supplies the Vietnam cards. vn-map.js, vn-guide.js and vn-art.js provide the outlines, guide, lookup and diagrams.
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
python3 vietnam-test.py
python3 street-test.py
```

These are browser tests. Also test real APK installation, resuming a previous session, internet access and Android back navigation on a device before distribution.

### Sign a build

Use Java, Python 3, Apktool 2.9.3 and Android SDK build tools. Supply apktool.jar, aapt2 and apksigner.jar in the root or adjust build.sh for local tool locations. Use the private Maps release keystore (alias maps) for in-place updates. The build checks the signing certificate before replacing the release APK. Set KEYSTORE and PASSWORD_FILE to external paths and KEY_ALIAS to the signing alias. Run sh build.sh and python3 verify.py. Never commit the signing key, passwords or SDK tools. An independently signed fork should use its own package ID, update URLs and storage key. It cannot update a differently signed installation in place.

For a maintainer release, increase the version code, set the numeric x.y.z version in AndroidManifest.xml, apktool.yml and field.js, update whats-new.txt and rebuild. Run python3 release.py to generate version.json. Verify the APK with apksigner and check that its signing certificate matches the previous build. Commit the signed APK and version.json together with the source. Keep the names and maps branch URLs stable.
