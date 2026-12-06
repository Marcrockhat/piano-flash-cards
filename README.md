# Piano Note Flash Cards

A single-page flash card trainer for reading piano notes. Each card shows a few notes on a staff; you read them, then play them on the piano in time with a metronome.

**Live page:** https://marcrockhat.github.io/piano-flash-cards/

## How to use

1. Read the notes on the card. The label under each note says how many beats to hold it.
2. Press **Hear it** to listen, or **My turn** to play it yourself against the metronome.
3. Press **Show answer** or **Show piano** to check yourself, then **New card**.

## Buttons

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

## Running it

It is one file, `index.html`, with no build step. Open it in a browser, or serve the folder with any static web server. It needs an internet connection the first time to load the music notation library (VexFlow) and fonts from their CDNs.

## License

[MIT](LICENSE)
