# ⚒️ GLYPHFORGE

*A retro pixel crafting puzzle for your phone.*

You are the keeper of an ancient forge. Raw elements rain onto your grid —
**EMBER, DROP, LEAF, ORE** — and your grimoire holds the recipes to bind them
into greater things. Everything you craft is itself an ingredient for something
deeper. Climb the recipe tree from a puff of steam all the way to the
**SUNGLYPH**.

## How to play

- **Drag** across adjacent tiles to *bind* them. The trail shows what your
  grimoire thinks: **white** = could still become a recipe, **gold** = it's a
  match (with a live preview of the product), **red** = no such binding.
- **Release** on a gold trail to fuse — the ingredients fly into the last tile
  you touched and become the crafted item, right there on the board.
- Crafted items stay on the grid and are **ingredients for deeper recipes**:
  `MUD + MUD + EMBER = BRICK`, `BRICK + BRICK + ELIXIR = GOLEM` …
- Drag across just **two mismatched tiles** and they **swap places** — that's
  how you move things around the board. A blue trail and ⇄ badge show when a
  release will swap. Swaps cost 1 move, so rearrange with intent.
- Each fuse costs **1 move**. Fill the level's crafting order before your
  moves run out.
- Fuse again within a few seconds to build a **combo multiplier** (up to ×5).
- Tier-3 wonders (golem, sunglyph) are terminal: they linger a few seconds,
  then **ascend** off the board in a shower of sparks — +500 bonus points,
  and their space is reclaimed (+2 moves in Endless).
- The **TOME** button opens the grimoire to study your unlocked recipes.

### The forge helps you — positioning systems

Getting ingredients *adjacent* is the whole puzzle, so the board itself
conspires with you (no extra buttons, it's all in the physics):

- ✨ **Kindred Glow** — when a complete recipe already lies connected on the
  board, its tiles shimmer with gold glints. You never have to squint for a
  valid bind; you just have to decide if it's the *right* one to take.
- 🌬️ **The Sky Listens** — new tiles aren't purely random: the grimoire
  whispers to the sky, and falling elements are biased toward landing next to
  their recipe partners.
- ☁️ **Steam Rises** — steam is buoyant and bubbles to the top of its column.
  Predictable stratification: when you need an elixir, you always know the
  steam is waiting up top — build toward it.
- 🌀 **Forge Undertow** — every fuse *inhales*: the rows that lost
  ingredients compact horizontally toward the product. Fusing is itself a
  positioning tool — herd two distant partners together by choosing where
  you place a fuse between them.

### The recipe tree

```
ember + drop            = steam      ┐
drop  + ore             = mud        │ tier 1
leaf ×3                 = timber     │
ore ×2 + ember          = metal     ┘
timber + ember ×2       = torch      ┐
metal ×2                = gear       │ tier 2
steam + leaf + drop     = elixir     │
mud ×2 + ember          = brick     ┘
brick ×2 + elixir       = golem      ┐ tier 3
torch + gear + elixir   = sunglyph  ┘
```

### Endless Forge

Beat all 8 levels to unlock the **Endless Forge**: no orders, no mercy. Every
fuse costs a move, but crafting grants moves back — **+1** for tier 1, **+3**
for tier 2, **+6** for tier 3. Keep the forge hot and chase your high score.

## Running it

It's a fully self-contained static page — no build step, no dependencies.

```sh
# any static server works:
python3 -m http.server 8000
# then open http://localhost:8000
```

Or enable **GitHub Pages** on this repo (Settings → Pages → deploy from
branch) and play it straight from your phone's browser. Add it to your home
screen for a fullscreen app feel.

## Tech

- Vanilla JS + `<canvas>`, zero dependencies
- All pixel art is hand-authored 12×12 sprite maps in the [PICO-8 palette](https://lospec.com/palette-list/pico-8), rendered at boot
- Chiptune sound effects synthesized live with the Web Audio API
- Haptic feedback on supported phones, progress saved in `localStorage`
