#!/usr/bin/env python3
"""Kitchen Perfumery: Inspired-by Bleu de Chanel — make.fun entry. Writes the entry text to /output/entry.txt."""
import os

ENTRY = """A bright citrus-woody blend in the spirit of Bleu de Chanel, built only from the public note list. Weigh everything on a 0.1 g kitchen scale; small batches need that precision to stay repeatable.

Fragrance concentrate, 10 g total:
- Lemon oil 2.4 g
- Grapefruit oil 1.8 g
- Mint oil 0.5 g
- Ginger oil 0.8 g
- Cedarwood oil 2.2 g
- Sandalwood oil 1.6 g
- Incense oil 0.7 g

1. Add the oils to a clean glass bottle in the order listed, swirling 30 seconds after each.
2. Rest the concentrate 48 hours in the dark so the citrus and woods can marry.
3. Dilute: stir 2 g concentrate into 18 g perfumer's alcohol (96% ethanol) for a 10% eau de toilette. The neat oils are about 20% of a finished spray at most — never wear the concentrate undiluted.
4. Macerate 14 days in a cool dark cupboard, shaking gently every second day.
5. Rest 24 hours, then decant into a spray bottle, leaving sediment behind.

Safety: patch-test one spray on the inner elbow and wait 24 hours before wearing; keep off broken skin and out of sunlight on sprayed skin, as citrus oils can irritate."""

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
