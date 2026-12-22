# The director's model runs

These four small scripts are the director's own rough checks of the rules in the briefs, run with plain Node on 22 December 2026. They are a record, not part of the game. The builder of the shared place writes `yard/model-check.mjs` afresh from the briefs and must reach the same results.

- `first-street.mjs` runs level 1's rules. Run it as `node first-street.mjs '{"amirGlad":7,"amirOk":4,"joyShop":2}'`, which are the thresholds in the brief; it takes about forty seconds. In the script, columns 0 to 4 are A to E, rows 0 to 3 are rows 1 to 4, and the letters W, N, A, H and T are Wilf, the Novaks, Amir, Halima and Tovi.
- `top-yard.mjs` runs level 2's rules over all 1,953,125 arrangements. Its sixth check, "climb", is switched off and always reads as glad, so "5" in its output means four of the brief's five groups.
- `year.mjs` runs level 3's rules over the 120 orders.
- `square.mjs` runs level 5's rules and Florence's proposals for four orders of wishes.
