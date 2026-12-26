# Restaurante

A restaurant visit for learning a language in VR, with Beto the clumsy waiter. Open index.html from a web server.
It starts in Mexican Spanish. Add `?lang=pt` to the address for Brazilian Portuguese.

- `languages/`: every word and line, one file per language. `language.js` picks one.
- `audio/`: the spoken lines, one folder per language. Files starting with `l-` are the player's phrases.
- `index.html`: the visit, the panel, pointing and picking up
- `listen.js`: everything about hearing the player. Swap this file to use another speech service.
- `room.js`: the photo and the decorations
- `models.js`: Beto, the food and the tableware

Sources: photo "Warm Restaurant" by Greg Zaal and Jarod Guest, Poly Haven (CC0). Mexican flag from the svg-country-flags package.
Voices made with Piper: "ald" (Unlicense) and "claude" (Apache 2.0) for Mexican Spanish, "faber" and "cadu" (CC0) for Brazilian Portuguese.
Speech recognition by Vosk (Apache 2.0): vosk-model-small-es-0.42 and vosk-model-small-pt-0.3. The library loads from `../voice-test/`. 3D by Three.js (MIT).
