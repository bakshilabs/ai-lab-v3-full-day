# The director's model runs

These four small scripts are the director's own rough checks of the rules in the briefs, run with plain Node on 22 December 2026. They are a record, not part of the game. The builder of the shared place writes `yard/model-check.mjs` afresh from the briefs and must reach the same results.

These were run again on 22 December 2026 with the budget in.

- `first-street.mjs` runs level 1's rules with the tin: plots C1, D1 and E1 are sloping ground and `slopeMax` is the number of spare coins. Run it as `node first-street.mjs '{"amirGlad":7,"amirOk":4,"joyShop":2,"slopeMax":2}'`, which are the thresholds in the brief; it takes about fifty seconds. Result: 9,435,768 arrangements with nobody not happy, none with all five glad, 42,232 with all but Halima glad (key `4:WNAT`) and 198,562 with all but Amir glad (key `4:WNHT`). In the script, columns 0 to 4 are A to E, rows 0 to 3 are rows 1 to 4, and the letters W, N, A, H and T are Wilf, the Novaks, Amir, Halima and Tovi.
- `top-yard.mjs` runs level 2's rules over all 1,953,125 arrangements. Its sixth check, "climb", is switched off and always reads as glad, so "5" in its output means four of the brief's five groups.
- `year.mjs` runs level 3's rules over the 120 orders without the tin, and is kept as the earlier record. `year-budget.mjs` runs them with the tin (three coins in spring, two in summer, one in autumn; prices three, three, three, one, two and two). Result: 42 orders can be paid for, 18 of those end with all three needs fine, 6 of those touch nobody, and after any two upgrades the tin can pay for a third.
- Level 2's price of one home (two coins for twelve homes or more, three for ten or eleven, four for fewer) uses the same thresholds as the families' check in `top-yard.mjs`, so its counts are unchanged.
- `square.mjs` runs level 5's rules and Florence's proposals for four orders of wishes.
