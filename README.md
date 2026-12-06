# Piano Note Flash Cards

A single-page flash card trainer for reading piano notes. Each card shows a few notes on a staff; you read them, then play them on the piano in time with a metronome.

**Live page:** https://marcrockhat.github.io/piano-flash-cards/

## How to use

1. Read the notes on the card. The label under each note says how many beats to hold it.
2. Press **Hear it** to listen, or **My turn** to play it yourself against the metronome.
3. Press **Show answer** or **Show piano** to check yourself, then **New card**.

## Buttons

### Top of the page

| Button | What it does |
| --- | --- |
| **Settings** | Opens the settings panel; **Done**, the Esc key or a tap outside closes it. On a tall screen (a tablet held upright, for example) the settings are shown under the buttons instead and this button is hidden. |
| **Full screen** | Fills the whole screen with the page; press again (**Exit full screen**) to leave. Hidden in browsers that do not support it and in the Android app, which is always full screen. |

### Under the card

| Button | What it does |
| --- | --- |
| **Hear it** | Counts in 4 beats, then plays the notes with the metronome clicking. The current note is highlighted and the status line counts the beats. Press again (**Stop**) to stop. |
| **My turn** | Counts in 4 beats, then runs the metronome only, so you play the notes yourself. The highlight still follows the note you should be on. Press again (**Stop**) to stop. |
| **Show answer** | Shows or hides the letter name under each note, including any sharp or flat (also the ones that come from the key signature). |
| **Show piano** | Shows or hides a keyboard picture with a numbered dot on each key to press, in playing order. Middle C is labelled. |
| **New card** | Deals a new random card with the current settings, and hides the answer and the piano. |
| **Randomize** | Picks random settings (number of notes, speed, note lengths, sharps and flats, key signature) and deals a new card. Hand and note range are left as they are. |

### Settings

| Setting | Buttons | What it does |
| --- | --- | --- |
| **Notes on the card** | − / + | How many notes are on a card, 1 to 8. Deals a new card. |
| **Metronome speed** | − / + and slider | Tempo from 40 to 160 beats per minute. The buttons change it by 4, the slider by 2. |
| **Note lengths to include** | 1 · whole, 3/4 · dotted half, 1/2 · half, 1/4 · quarter, 1/8 · eighth | Turns each note length on or off. Cards only use the lengths that are on; at least one always stays on. Deals a new card. |
| **Hand** | Right hand / Left hand | Right hand uses the treble clef, left hand the bass clef. Deals a new card. |
| **Which notes** | 5 notes / 8 notes / Whole staff | The range the notes are drawn from: C D E F G, one octave from C up to C, or the whole staff. Deals a new card. |
| **Sharps and flats** | None / Some / Lots | How often a note gets its own sharp or flat: never, about a quarter of the notes, or about half. Deals a new card. |
| **Key signature** | − / + | Moves the same card to another key, one half step at a time (F below up to G above, C in the middle). The key signature is drawn after the clef and the notes are respelled in that key. |

Settings are remembered in the browser between visits.

## Screen fit and offline use

The page fills exactly one screen: the card grows or shrinks to use the free space, so on a tablet nothing needs scrolling. Everything it needs (the VexFlow notation library and the fonts) is in this repository, so there are no outside downloads. After the first visit the web page also works offline, and it can be installed to the home screen from the browser menu.

## Running it

The page is one file, `index.html`, plus the `vendor/` and `fonts/` folders, with no build step. Serve the folder with any static web server, for example `python3 -m http.server`, and open it in a browser.

## Android app (APK)

The `android/` folder is a [Capacitor](https://capacitorjs.com/) project that wraps the same `index.html`. The app runs full screen, keeps the screen on, and works without a network.

You need Node.js 18 or newer, JDK 17, and the Android SDK (platform 34, build-tools 34). Then:

```sh
npm install
echo "sdk.dir=/path/to/Android/Sdk" > android/local.properties
npm run apk
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. It is a debug build: fine for installing on your own devices, not signed for the Play Store.

After changing `index.html`, run `npm run apk` again; it copies the page into the app before building.

## License

[MIT](LICENSE)

Bundled third-party files keep their own licenses: [VexFlow](https://github.com/0xfe/vexflow) (MIT), and the fonts [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible) and [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (SIL Open Font License 1.1).
