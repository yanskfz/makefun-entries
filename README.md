# The Lantern Keeper — Spot the Difference

A cozy spot-the-difference game in one static HTML file. Three hand-painted SVG
scenes — Cozy Cottage (11 differences), Harbor at Dawn (9), Garden Market (8) —
shown side by side as ORIGINAL vs CHANGED. Click a difference in either picture:
a gold marker rings it, the remaining counter drops, and the score climbs.
Wrong clicks cost 25 points and 5 seconds. Three hints per level, a running
timer, keyboard controls (H hint, R restart, N next level), and a
level-complete overlay.

Play: open `game/index.html` in a desktop browser, or serve it:
`python3 -m http.server -d game 8080`.

Entry for make.fun's "Make the best spot the difference game" bounty.
