## 🎮 Controls

| Action     | Keyboard       | Mobile       |
|------------|----------------|--------------|
| Left arrow | ← or A         | Touch button |
| Down arrow | ↓ or S         | Touch button |
| Up arrow   | ↑ or W         | Touch button |
| Right arrow| → or D         | Touch button |
| Menu       | Escape         | —            |

## 📁 Asset Setup

Drop your assets into `public/assets/`:

### `public/assets/arrows/`
| File           | Description                        |
|----------------|------------------------------------|
| `red.png`      | Left arrow (falling)               |
| `emptyred.png` | Left arrow (HUD indicator outline) |
| `glowred.png`  | Left arrow (hit glow)              |
| `green.png`    | Down arrow (falling)               |
| `emptygreen.png` | Down arrow (HUD outline)         |
| `glowgreen.png`  | Down arrow (hit glow)            |
| `yellow.png`   | Up arrow (falling)                 |
| `emptyyellow.png` | Up arrow (HUD outline)          |
| `glowyellow.png`  | Up arrow (hit glow)             |
| `blue.png`     | Right arrow (falling)              |
| `emptyblue.png`  | Right arrow (HUD outline)        |
| `glowblue.png`   | Right arrow (hit glow)           |

### `public/assets/chars/`
| File           | Description                        |
|----------------|------------------------------------|
| `c1movin.json` | Character 1 idle Lottie animation  |
| `c1hurt.json`  | Character 1 hurt Lottie animation  |
| `c2movin.json` | Character 2 idle Lottie animation  |
| `c2hurt.json`  | Character 2 hurt Lottie animation  |
| `catmove.json` | Cat Lottie animation               |
| `sounds.json`  | Speaker Lottie animation           |

### `public/assets/bg/`
| File            | Description        |
|-----------------|--------------------|
| `background.png`| Gameplay background|
| `menubg.png`    | Main menu background|

### `public/assets/audio/`
| File       | Description    |
|------------|----------------|
| `music.ogg`| Gameplay music |

> **Note:** All assets are optional — the game uses SVG arrows and emoji fallbacks if PNG/JSON files are missing.

## 🚀 Development

```bash
npm install
npm run dev
```

## 📦 Build

```bash
npm run build
npm run preview
```

## 🎯 Scoring

| Rating  | Window  | Score  | Health |
|---------|---------|--------|--------|
| PERFECT | ±45ms   | 300×multiplier | +2  |
| GOOD    | ±90ms   | 150×multiplier | +1  |
| BAD     | ±140ms  | 50             | -5  |
| MISS    | too late| 0              | -10 |

Combo multiplier: `floor(1 + combo/10)`
