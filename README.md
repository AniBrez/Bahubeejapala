# Bahubeejapala Maps 2.1.0

Seven country guides for Indonesia, the Philippines, Vietnam, Turkey, France, Russia and the United States.

[Download the signed APK](https://github.com/AniBrez/Bahubeejapala/raw/refs/heads/maps/Bahubeejapala.apk) · [Version and checksum](version.json) · [Source credits](CREDITS.md)

[Terms of use](STREET-VIEW.md#terms-of-use) · [Privacy](STREET-VIEW.md#privacy)

## Android

Install the signed APK over Maps 1.4.1 or later. Choose **Update** to keep this installation's progress. The existing in-app path is **Settings → App updates → Check for updates**. The Android app ID remains `app.atlas.provinces`. The legacy app on main uses a different signing identity and keeps separate progress.

Open **Settings → Street View**. Save a personal Google Maps Platform key for Street View Static API, then tap **Test with one image**. Use a dedicated key with API restrictions, billing enabled and a project quota. For Android app restrictions the release package is `app.atlas.provinces` and the SHA-1 certificate fingerprint is `29:30:87:35:4B:28:C1:9A:C4:4D:5B:A4:32:6F:BF:3B:3A:4F:3E:93`. Test your key on the device. Keep private credentials out of the repository.

## Study

- **Guides** opens quick identification tips, local practice sets and searchable references. Expand Climate, Land use, Built environment or Poles for individual scenes. Each guide has eight regional viewpoints. Google searches for nearby outdoor coverage within 3 km. The notes describe the surrounding area. Weather, vegetation, visibility and coverage vary. Turn the camera or use Explore if a feature is out of view.
- **Practice** includes 28 additional Google panorama examples across Indonesia, the Philippines and Vietnam, with 12 two-photo comparisons. Compare the wide view and close-up. Tap the unlabelled map and confirm. The green area shows accepted answers. For pole comparisons, choose a photo first and then place the matching pole. The ten Vietnamese pole examples accept any area in the indicated broad zone. These zones group whole modern provinces for scoring.
- **Map** lets you explore outlines or match names to unlabelled regions. Open **Philippines → Practice → Philippine provinces** for all 82 provinces. Vietnam has 34 current areas and 30 older labels. Use **Vietnam → Reference → Lookup** to match local names, telephone prefixes and registration numbers.
- **Scripts** compares nine Cyrillic alphabets and offers language recognition. Russian reading covers 33 letters, 21 republics and 100 cities.
- **Progress** collects saved clues, mistakes and spaced reviews. Quizzes and maps work locally on Android. Street View uses the network. No photographs ship with the app.

The in-app limit is 250 image attempts per device per local day, including tests and retries. The count can reset if app data is cleared. Cloud quotas are separate. No Street View images ship in the APK. Both clients request photos directly from Google.

## Share with an iPhone

Run `python3 web-build.py` and serve the contents of the resulting ZIP at an HTTPS address. The archive contains the portable web client with an index page at its root. Alternatively, GitHub Pages can serve the maps branch from its root. Its index opens Atlas/assets/. Share the hosted URL. In Safari choose **Share → Add to Home Screen → Open as Web App → Add**. Each installation keeps separate local progress. For inline photos, use **Settings → Street View** with a dedicated browser key restricted to **Street View Static API** and the exact HTTPS website shown in the settings. Test one image. Without a key, Explore still opens Google Maps.

For a preconfigured version to host for friends, run `python3 web-build.py --browser-key`. Enter only a dedicated website-restricted browser key when prompted. Deploy the contents of the resulting configured ZIP to that host. Visitors can inspect the browser key and their usage counts against its project. Limit requests in Google Cloud before sharing. Keep the configured archive out of Git. No key is supplied with the standard ZIP or the APK. Never put an Android key or a signing secret in a browser build. See [Google Maps API security guidance](https://developers.google.com/maps/api-security-best-practices).

## Development

Atlas/assets/index.html runs in a modern browser. The Android wrapper is in Atlas/smali. Preserve the local asset location for existing installations. The regional notes and coordinates live in regions.js, the pole frames in scenes.js and the Cyrillic comparisons in scripts.js.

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
python3 web-test.py
```

These are browser tests. Also test real APK installation, resuming a previous session, internet access and Android back navigation on a device before distribution.

### Sign a build

Use Java, Python 3, Apktool 2.9.3 and Android SDK build tools. Supply apktool.jar, aapt2 and apksigner.jar in the root or adjust build.sh for local tool locations. Use the private Maps release keystore (alias maps) for in-place updates. The build checks the signing certificate before replacing the release APK. Set KEYSTORE and PASSWORD_FILE to external paths and KEY_ALIAS to the signing alias. Run sh build.sh and python3 verify.py. Never commit the signing key, passwords or SDK tools. An independently signed fork should use its own package ID, update URLs and storage key. It cannot update a differently signed installation in place.

For a maintainer release, increase the version code, set the numeric x.y.z version in AndroidManifest.xml, apktool.yml and field.js, update whats-new.txt and rebuild. Run python3 release.py to generate version.json. Verify the APK with apksigner and check that its signing certificate matches the previous build. Commit the signed APK and version.json together with the source. Keep the names and maps branch URLs stable.
