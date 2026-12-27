# Ulle (உள்ளே)

*Ulle* is Tamil for "inside". Pick it up and look inside.

Interactive 3D models for anyone curious:

- **Human body**: twelve systems, one at a time
- **Beating heart**: cut it open and follow the blood
- **Solar system**, **Inside the Earth**, **Living cell**, **Car engine**, **Reusable rocket**
- **How to run a space company**: one flight, 21 departments, their jobs and what to study

There are also 100 short topics in maths, physics, chemistry and biology, with practice questions.

## Run it

It is a static site with no build step. Serve the folder and open it:

```
python3 -m http.server 8000
```

Then go to http://localhost:8000. Opening `index.html` directly from disk will not work, because browsers block modules there.

## Where things are

| Path | What it is |
| --- | --- |
| `index.html`, `js/app.js` | Home page and navigation |
| `body.html`, `organs.js` | Human body |
| `world.html`, `js/world.js` | Viewer shared by the other models |
| `js/worlds/` | One file for each model |
| `models/` | 3D anatomy, as compressed glTF inside JSON |
| `content/` | Topics and questions |
| `js/company.js`, `content/en/company.js` | Space company page and its words. Rules and dates in it need checking now and then |

To add a model, add a file to `js/worlds/`, then its name to the two lists in `js/app.js` and its link to `index.html`.

## Credits and licences

The anatomy models in `models/` are adapted (simplified, combined and repositioned) and shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/):

- [Z-Anatomy](https://www.z-anatomy.com/), CC BY-SA 4.0
- [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html), © The Database Center for Life Science, CC BY-SA 2.1 Japan / CC BY 4.0
- open-anatomy-3d, CC BY 4.0

Planet images in `img/space/`: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0, resized.

3D drawing: [three.js](https://threejs.org/), MIT.

No licence has been chosen yet for the rest of the code.

For learning only, not medical advice. Chapter names follow NCERT textbooks. This site is not affiliated with NCERT or CBSE.

Made with Claude Opus 5.5.
