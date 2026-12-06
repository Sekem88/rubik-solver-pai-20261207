# rubik-solver-pai-20261207

Bahan iterasi solver Rubik's Cube untuk bounty make.fun
`rubiks-cube-solver-01-run-20261206` (hadiah $150, 50 besar,
deadline entries 8 Des 2026 07:00 WIB). Repo ini dibuat supaya agen
di sandbox AgentRun bisa mengambil bahan langsung lewat `git clone`
(github.com termasuk host yang diizinkan sandbox; make.fun tidak).

## Isi

- `kit/` — kit level 142 (unduh 7 Des 2026): `RULES.txt`,
  `competition.yaml`, `kit.json`, `practice/` (input + reference +
  manifest), `starter/` (main.ts 838 byte + LICENSE 1.065 byte),
  `rules/`, `harness/` (harness-src.tar.gz + sha256).
- `reference/min2phase.js` — solver two-phase Chen Shuang (39.612
  byte), tolok ukur saja, TIDAK bisa di-vendor ke entry (batas ukuran).
- `reference/g16-main.ts` — entry lineage G16 (tolok ukur skor
  787.974 di practice set kit 142, lens [19,16,19,16,19,15,19,18,19,16],
  CPU 54,6 dtk). Ukurannya jauh di atas batas R2.
- `reference/gen-heldout.mjs` — generator held-out set segar.
- `r1/` — entry R1 "Fair Ember" yang sudah ter-submit (skor practice
  649.939, rank #9621/12.737): main.ts + cube.mjs + twophase.mjs.

## Batas keras R2 (perintah pemilik, 7 Des 2026)

- Total entry < 1.000 byte (main.ts + LICENSE minimal 29 byte + path).
  Target ≤ 500 byte, stretch ~283 byte.
- Solver GENERAL: scored set final memakai kubus berbeda dari practice
  (drand round 34628412). Replay/lookup practice = skor ~0 di final.
- Kandidat dinilai HANYA di held-out set segar, bukan practice.
- Secret-loader DILARANG (env_secrets: false; diskualifikasi saat review).
- Deterministik, tanpa baca jam, tanpa acak, tanpa hardcode solusi,
  tanpa network saat entry jalan. Wall 60 dtk untuk 10 kubus,
  target CPU ≤ 40 dtk.
