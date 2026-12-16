#!/usr/bin/env python3
"""Kitchen Candle: Inspired-by Mahogany Teakwood — make.fun entry. Writes the entry text to /output/entry.txt."""
import os

ENTRY = """An original inspired-by blend from the public notes only — rich mahogany and black teakwood, dark oak, frosted lavender — never the proprietary formula.

For one 200 g candle:
- Soy wax 176 g
- Fragrance oil 24 g (12% load): mahogany 8 g, black teakwood 7 g, dark oak 5 g, frosted lavender 4 g
- Cotton wick, size for a 75 mm jar (about 2 g with its tab)

1. Fix the wick to the jar base; warm the jar.
2. Melt wax to 75 C in a bain-marie; take off the heat.
3. At 65 C stir in the fragrance for 2 minutes.
4. Pour slowly at 57 C, then centre the wick.
5. Cool undisturbed for 24 hours, trim the wick to 5 mm, cure 10 days before lighting.
Safety: never leave a burning candle unattended; keep away from curtains, children and pets."""

def main() -> None:
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    try:
        os.makedirs(out_dir, exist_ok=True)
        path = os.path.join(out_dir, "entry.txt")
        with open(path, "w", encoding="utf-8") as f:
            f.write(ENTRY + "\n")
    except OSError:
        os.makedirs("output", exist_ok=True)
        with open(os.path.join("output", "entry.txt"), "w", encoding="utf-8") as f:
            f.write(ENTRY + "\n")
    print(ENTRY)

if __name__ == "__main__":
    main()
