# Játékfordítás

Ez a mappa a játékok magyar fordításához készült. Úgy van felépítve, hogy
telefonról is használható legyen: a fájlokat a GitHub webes felületén töltöd
fel, a fordítást pedig Claude Code végzi ezen a repón.

## Mappaszerkezet

```
forditas/
├── eredeti/          # ide kerülnek az eredeti (angol) játékfájlok
├── magyar/           # ide kerül a lefordított változat, ugyanazzal a fájlnévvel
├── pelda/            # minta fájlpár, hogy lásd az elvárt formátumot
├── szojegyzek.md     # közös szójegyzék: mit hogyan fordítunk
└── ellenoriz.py      # JSON-fordítás ellenőrzése az eredetihez képest
```

Az `eredeti/` mappán belül tarthatod a játék saját szerkezetét is, például
`eredeti/jatekcim/dialogus/karakter.json`. A fordítás ugyanazon az útvonalon
jelenik meg a `magyar/` alatt: `magyar/jatekcim/dialogus/karakter.json`.

## Feltöltés telefonról

1. Nyisd meg a repót a böngészőben, és válts a fordítós branchre
   (`claude/jatek-forditas-mappa-telefon-aq53ja`) vagy a `main`-re.
2. Lépj be a `forditas/eredeti` mappába → **Add file** → **Upload files**.
3. Jelöld ki a játékfájlokat (több is mehet egyszerre), majd **Commit changes**.
4. Ha alkönyvtárba szeretnéd, a feltöltés utáni fájl nevét írd át útvonalra,
   például `jatekcim/dialogus/karakter.json` — a GitHub létrehozza a mappákat.
5. Szólj Claude Code-nak, hogy mi került fel, és melyik fájlokat fordítsa.

Ha a mobil felületen nem látod az **Add file** gombot, kérd a böngészőben az
asztali változatot (Chrome: ⋮ → *Asztali oldal*).

## Milyen fájlok mennek

Szöveges lokalizációs formátumok:

| Formátum | Tipikus játékmotor / eszköz |
|---|---|
| `.json` | Unity, RPG Maker MV/MZ, Godot |
| `.xml`, `.resx` | Unity, XNA, saját motorok |
| `.csv`, `.tsv` | táblázatos stringlisták |
| `.po`, `.pot` | gettext (sok indie és Linux-os játék) |
| `.ini`, `.cfg`, `.lang` | Minecraft mod, régebbi motorok |
| `.yml`, `.yaml` | Paradox-játékok, konfigok |
| `.txt` | egyszerű sorlisták, feliratok |

Bepakolt binárisokat (`.assets`, `.pak`, `.uasset`, `resources.dat`) előbb ki
kell csomagolni a saját gépeden (UnityEX, UABEA, QuickBMS), és a belső
szöveges fájlokat töltsd fel.

## Fordítási szabályok

Ezeket a fordítás során betartjuk:

- **Kulcsokat nem fordítunk.** Csak az értékeket. `menu.start` marad, a
  `"Start Game"` lesz `"Játék indítása"`.
- **Placeholdereket érintetlenül hagyjuk:** `{0}`, `{playerName}`, `%s`, `%d`,
  `$item`, `[count]`. A körülöttük lévő szórend viszont magyarosodhat.
- **Formázó és vezérlő jelölések maradnak:** `<color=#ff0000>`, `<b>`, `\n`,
  `\t`, `|`, `^`, `#`.
- **Hossz:** UI-elemeknél (gombok, fülek, tooltipek) a magyar szöveg ne legyen
  lényegesen hosszabb az angolnál, különben kifolyik a felületről. Kétes
  esetben rövidebb szinonimát választunk.
- **Kódolás:** a fájlok UTF-8-ban (BOM nélkül) kerülnek mentésre, hogy az
  ékezetek ne törjenek el. Ha a játék más kódolást vár, jelezd.
- **Sorvégek:** megtartjuk az eredeti fájl sorvég-stílusát (LF vagy CRLF).
- **Következetesség:** a visszatérő játékkifejezések a `szojegyzek.md`-ből
  jönnek, nem fordításonként újra.
- **Tegezés** az alapértelmezett megszólítás, ha a játék hangvétele nem kér
  mást.

## Ellenőrzés

JSON-fájloknál a fordítás után lefut egy gyors ellenőrzés:

```
python3 forditas/ellenoriz.py forditas/eredeti/valami.json forditas/magyar/valami.json
```

Kiírja, ha kulcs hiányzik vagy fölös, ha placeholder eltűnt vagy elszaporodott,
ha változott a sortörések száma, ha valami lefordítatlan maradt, és ha a magyar
szöveg feltűnően hosszabb lett. Ezt Claude Code futtatja, neked telefonon nem
kell semmit telepítened — a kimenetet megírja.

## Munkamenet

1. Feltöltöd a fájlt az `eredeti/` alá.
2. Megírod, mit fordítsak, és ha van, hogy milyen hangvétellel.
3. Claude Code lefordítja, a `magyar/` alá teszi ugyanazon az útvonalon, és
   commitolja a fordítós branchre.
4. Átnézed a diffet a GitHubon (telefonon is olvasható), és jelzed a javításokat.
5. Az új szavak bekerülnek a `szojegyzek.md`-be, hogy legközelebb is így legyen.
