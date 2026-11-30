# How to write a part's wireframe file

Each part of City Streets has one file, `wireframe.js`, in its own folder. The whiteboard page (`docs/redesign/wireframes.html`) reads it and draws one screen for each entry. The page is shown to the owner, who reviews the screens before anything is built.

## The file

```js
export default {
  id: 'traffic-detective',
  name: 'Traffic Detective',                 // the part's name as the owner will read it
  about: 'One full sentence saying what the child does in this part.',
  screens: [
    {
      title: 'The child follows the nurse',  // a short name for this step, shown above the screen
      tag: 'Beside the nurse, at her height',// a few words saying where the camera is
      svg: '<rect .../><text ...>...</text>',// the sketch: the INSIDE of an <svg viewBox="0 0 320 200">, as one string
      cap: 'One or two full sentences saying what the scene shows at this moment.',
      panel: [                               // what is on the screen beside or over the scene, top to bottom
        ['h', 'A heading'],
        ['say', 'A sentence that Florence says.'],
        ['p', 'A plain sentence on the screen.'],
        ['how', 'A quieter line telling the child what to do.'],
        ['lab', 'A small label above a group'],
        ['opts', 1, 'cars', 'people', 'vehicles'],          // word buttons; the number is the one the sample child chose (0 is the first, -1 is none)
        ['cards', 0, ['Card title', 'Card sentence.'], ['Second card', 'Its sentence.']], // cards; the number is the chosen one, or -1
        ['list', 'First line.', 'Second line.'],
        ['btn', 'The main button'],
        ['btn2', 'A second, quieter button'],
      ],
      note: 'A note for the owner, in full sentences: what the child does here with the mouse, what changes, and why this screen exists. The child does not see it.',
      layout: 'normal',                      // or 'wide' when the panel needs more room than the scene
    },
  ],
};
```

Write between four and seven screens for a part. Together they must walk through the whole part in order, from its first view to its last, so that the owner can follow what a child does from start to finish.

## The sketch

The sketch is a rough line drawing, like a designer's pencil mock-up. It must show the layout of the scene: what is where, what the child clicks or drags, and what has changed since the screen before. It is not the finished look, so do not try to make it pretty.

- The drawing area is 320 wide and 200 high. Keep everything inside it, with a margin of about 6.
- Lines are drawn in the page's ink colour by default, with no fill. Do not write `stroke`, `fill`, `style` or colour values. Use these classes instead:
  - `class="f"` fills a shape with a soft grey, and `class="p"` fills it with the paper colour (useful to hide lines behind a label).
  - `class="af"` marks the thing that the child clicks or drags on this screen. It is filled and outlined in the accent colour. Use it once or twice on a screen, not everywhere.
  - `class="a"` draws a line in the accent colour (for a route or a path that the child made).
  - `class="d"` makes a line dashed, `class="m"` makes it grey, and `class="thin"` makes it thin. Classes can be combined, for example `class="d m"`.
  - On `<text>`: `class="b"` is bold, `class="s"` is small, `class="m"` is grey and `class="at"` is the accent colour. Normal text is 10 units high. Keep labels to one to three words, and never let text run over other text or off the drawing.
- To show where the mouse is, add this pointer and move it with `transform`: `<path class="cur" transform="translate(150 90)" d="M0 0 l0 13 l3.5 -3 l3 6 l2.5 -1.2 l-3 -6 l4.5 0 z"/>`.
- People are a small circle for a head and a line or a rounded rectangle for a body. Vehicles are rounded rectangles with two small circles. Buildings are rectangles with a simple roof. Label the important ones.
- Use only `rect`, `circle`, `ellipse`, `line`, `path`, `polygon`, `polyline`, `text` and `g`. No images, no scripts, no links, no `<style>`.
- Write the string with single quotes around it and double quotes inside it, or use a template string.

## The words

- Write in plain British English and in complete, ordinary sentences. No fragments, and no labels followed by clipped notes.
- Every word a child reads is a sample, so write the kind of sentence an eight-year-old could read aloud.
- Follow `DECISIONS.md`. Florence is never wrong and never says that she is sure. There is no money, budget, stars or points. Say "check" and "plan", never "lens" or "solution". Say "pollution", never "smoke".
- Do not use percentages. Count people instead, for example "8 of every 10 people" or "ten of twelve".

## Real pictures (owner, 30 November 2026)

The owner asked for real 3D pictures on every screen in place of the line sketches. A screen may now have `img`, the path of a picture from `docs/redesign/`, for example `img: 'concepts/city-streets/shuttle-test/pictures/03.jpg'`. When `img` is there, the page shows the picture and ignores `svg`. Keep the `svg` in the file as a record.

Each picture is 1280 by 720, saved as a JPEG of at most about 250 KB, and made with the shared kit's blocks, stage and lighting, so that it shows the look the finished part would have.
