# Captures dels jocs

Les captures de la web (`public/img/*-joc.png`, `*-joc2.png`) són fotogrames del joc de debò, gravats amb
`grava.mjs`: una protagonista a la sala, de vegades dient una frase. Abans eren GIF animats; `gif.py` encara
en fa si mai en tornen a caldre. Es fan des dels projectes Benne de `../jocs-benne`.

1. Engega el joc en desenvolupament (cal `provar`, que només hi és amb `npm run dev`), un port per joc:

   ```bash
   cd ../jocs-benne/games/ni-un-ou/ni-un-ou && npx vite --port 5181
   ```

2. Grava l'escena (Node 22 o més nou i Google Chrome):

   ```bash
   node eines/grava.mjs http://127.0.0.1:5181/ eines/escenes/nuo-maquines.json /tmp/nuo-maquines
   ```

   Si surt «Gravació dolenta», torna-ho a provar: la pàgina s'ha recarregat (algú tocava el joc).
   Mira el GIF abans de pujar-lo: si la frase és «Això no funciona», torna a gravar.

   Si `python3 -c "from PIL import Image; Image.new('RGB', (2, 2)).resize((1, 1))"` falla (el Pillow del sistema
   de vegades es trenca), fes servir un entorn virtual: `python3 -m venv /tmp/venv && /tmp/venv/bin/pip install pillow`.

3. Tria'n un fotograma (`<carpeta>/f*.png`, n'hi ha la llista amb el temps a `index.json`) i redueix-lo a 640×360
   amb `Image.NEAREST`. O, si cal un GIF:

   ```bash
   python3 eines/gif.py /tmp/nuo-maquines public/img/niunou-joc.gif
   ```

Cada escena (`escenes/*.json`) diu on és cada protagonista, quins clics treuen el diàleg d'entrada (en una
casella buida de l'inventari) i què es fa mentre es grava. Les coordenades són en píxels del joc (640×360).
Amb `situacio.estat` es posen flags i variables de la partida (p. ex. que la subhasta d'Aigua Verne ja hagi
començat).

Ni un ou, Suma Zero i Aigua Verne ja no tenen barra de verbs: el clic esquerre fa l'acció (o mira, si encara no
s'ha mirat), i si n'hi ha més d'una obre un menú. Ferro-9 encara té la barra: les seves escenes
(`escenes/f9-*.json`) hi cliquen «Mira» (191, 344).

Amb l'art nou dels jocs (novembre del 2026), algunes coordenades de `passos` ja no cauen sobre res: per això
algunes captures són el primer fotograma, amb la protagonista quieta a la sala.

## Portades

Les portades (`public/img/*-portada.png`) són la pantalla de títol del joc sense els botons. Amb el joc engegat
com al pas 1:

```bash
node eines/portada.mjs http://127.0.0.1:5181/ /tmp/niunou-portada.png
python3 -c "from PIL import Image; Image.open('/tmp/niunou-portada.png').convert('RGB').resize((640, 360), Image.NEAREST).save('public/img/niunou-portada.png', optimize=True)"
```

## Captures de les landings

Les de `public/img/<joc>/*.webp` es trien de les que fa `captures.mjs` amb les sales de `captures/<joc>.json` (una
foto per línia de diàleg), es redueixen a 640×360 i s'escapcen a y = 260 amb `Image.NEAREST`, i es desen al doble
(1280) en WebP sense pèrdua:

```bash
node eines/captures.mjs "http://127.0.0.1:5181/?voices=off" eines/captures/suma-zero.json /tmp/suma-zero
```

## Vesper

Vesper no és de Benne: les imatges de `public/img/vesper/` surten del seu repo (`../vesper`).

- **La intro** (`intro.mp4`): el vídeo del joc amb la música, tallada al final del vídeo:
  `ffmpeg -i ../vesper/game/intro/intro.mp4 -i ../vesper/game/intro/intro.ogg -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -af "afade=t=out:st=36:d=1.5" -t 37.5 -movflags +faststart public/img/vesper/intro.mp4`.
  Els subtítols (`intro.vtt`) van amb els temps de `INTRO` a `vol/src/intro.ts` sumats als de `game/intro/intro.json`.
- **Els fotogrames de la intro** (`sistema`, `lluna`, `draga`, `moll`, `dues`, `tres`, `surt`): PNG de
  `../vesper/intro/blender/sortida/<pla>/` (el `moll` és el fotograma 30, `dues` el 190 i `tres` el 330 del pla `moll`).
- **Les naus** (`nau-*.webp`, 1280×720; els `_` del model passen a `-`): el render de cada model (`blender -b -P
  models/blender/<nau>.py -- --render`), fet en una còpia de `models/blender/` on la càmera de `finish` (comu.py)
  s'ajusta a la nau amb `camera_fit_coords` i un marge del 14 %. Els `*-render.jpg` del repo tallen les guardes.
- **Les partides** (`sistema-joc`, `manega`, `anells`, i `vesper-joc2` = `manega`): captures del joc a 1280×720 amb
  `vesper/proves/nv.sh` (el navegador de l'skill revisa-joc), qualitat alta (`localStorage['vesper.quality'] =
  {"mode":"high","level":"high"}`) i la gràfica de debò (Chrome amb `--use-gl=angle --use-angle=gl-egl` i, en un
  portàtil amb dues gràfiques, `__NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia`). A `?mission=rovell`, el
  pilot automàtic (`proves/autopilot.js`) passa pels anells i s'acobla a la mànega; per a la mànega s'amaguen els
  panells (`#obj, #crew, #stats, #radar, #radio, #prompt, #banner, #crosshair`) i es deixen les marques. El sistema:
  `player.place((-200,400,3500), (2000,-300,-5000))`, amb tot el `#hud` amagat.
- **Les altres partides** (`far`, `sis`, `tebia`, `drassana`): fotogrames del pilot automàtic a `?mission=four-years`,
  `sis`, `village-water` i `shipyard`, amb els panells. `draga-joc` (`draga`) i `guardes` (`pass`), amb la càmera posada
  a mà al costat de la nau i el `#hud` amagat. `tauler`: l'hangar de Rovell (`__vesper.openHangar('rovell')`).
- **La targeta per compartir** (`og.jpg`, 1200×630): `og-vesper/og.html`, amb el fons i la nau del material d'itch. El
  text va entre x = 285 i x = 915, perquè WhatsApp retalla els costats. Chrome pinta menys alçada que la finestra, i per
  això es fa més alta i es retalla:

```bash
google-chrome --headless --allow-file-access-from-files --hide-scrollbars --window-size=1200,800 --screenshot=/tmp/og.png "file://$PWD/eines/og-vesper/og.html"
magick /tmp/og.png -crop 1200x630+0+0 +repage -quality 88 public/img/vesper/og.jpg
```

## Cota 90

Tampoc no és de Benne: les imatges surten del seu repo (`../resclosa`, `npm run dev`, port 5195), a 1280×720 i amb la
gràfica de debò (Chrome amb `--use-gl=angle --use-angle=gl-egl`).

- **Les partides**: `?demo&sala=1-09` juga la sala sola amb la solució del comprovador; es captura a mig fer. Només de
  sales dels tres primers capítols, per no revelar res: 1-01 (`claveguera`), 1-02 (`moll`), 1-09 (`cota90-joc2`),
  2-04 (`vagoneta`), 2-05 (`sostre`), 3-06 (`corrent`) i 3-08 (`cota90-joc`).
- **La portada** (`cota90-portada`, `vespre`): amb tot el que no és el `<canvas>` amagat i
  `joc.vista.portada.cel.hora` a 20 i a 18.7.
- **La targeta per compartir** (`og.jpg`): `og-cota/og.html`, igual que la de Vesper. `fons.jpg` és la portada
  sense el títol.

## Orbital Aqua

Les imatges surten de `../resclosa/orbita-aqua` (`npm run dev`), a 1280×720, amb la gràfica de debò i tot el que no és el
`<canvas>` amagat.

- **Les partides**: es porta la sala a mig fer amb les primeres accions de la solució desada (`eines/solucions.json` del
  joc). Entre parèntesis, quina part de la solució: 8 (`cau-amunt`, 70%), 11 (`orbitalaqua-joc`, 40%), 32 (`barres`,
  70%, amb la sala sencera), 39 (`paret`, 45%, i `orbitalaqua-joc2`, 60%), 54 (`diposit`, 60%, i nedant cap a l'esquerra) i 66 (`poc-pes`, 50%).
  Res de les últimes parts, per no revelar el final.
- **L'estació sencera** (`estacio`, 1920×1080): el mapa del joc (tecla V), amb la partida a la sala 41.
- **La portada** (`orbitalaqua-portada`): la del joc, sense el menú.
- **La targeta per compartir** (`og.jpg`): `og-orbital/og.html`, igual que la de Vesper. `fons.jpg` és la portada
  amb el rètol del formigó esborrat.

## Lluna Grisa

Les imatges surten de `../lluna-grisa` (`npm run dev`, port 5210), a 1280×720, amb el Chrome del sistema i la NVIDIA, i tot el
que no és el `<canvas>` amagat. Només de les parts 1 i 2, per no revelar res.

- **Les partides**: `?inici=poble` (`llunagrisa-joc`, després de caminar endavant) i `?inici=cabina` (`cabina`, aclarida
  amb una gamma de 0,75). La barca (`barca`): `?inici=moll`, i des de la consola, amb `__gris`, la barca a l'aigua a 110 m
  de la presa (`barca.posa`, `bruna.teletransporta`, `barca.puja`), 3 s remant (W) i `vista(GIR_PRESA + 0.3, -0.2, 4.2)`
  després de pujar-hi (en pujar, la càmera es recol·loca sola). La nau (`guarda`): `?inici=vol`, 3,5 s endavant (W, i C per baixar) i
  `vista(vol.guarda.rumb + Math.PI + 0.45, -0.12, 16)`. La bici (`bici`): `?inici=poble&bici`, `__gris.bici.puja()` i uns segons endavant.
  La cuina (`cuina`): `?inici=cuina`. L'escola (`aula`): `?inici=aula`, retallada per treure la porta. Totes, a 1920×1080 i reduïdes a 1280.
- **La portada** (`llunagrisa-portada`, i `vall`/`vall-960` a dalt de la landing, a tot l'ample): `lluna-grisa/public/portada.webp`, a 1280×720, 1920×1080 i 960×540.
- **La targeta per compartir** (`og.jpg`): `og-lluna-grisa/og.html`, igual que la de Vesper. `fons.jpg` és la portada.

## La targeta de la portada

`public/img/og.jpg` surt d'`og-portada/og.html`, amb les `og.jpg` dels jocs en mosaic: si se'n refà una, o hi ha un joc
nou, s'ha de refer. Es fa igual que la de Vesper, amb `eines/og-portada/og.html` i `public/img/og.jpg`.
