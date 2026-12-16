#!/usr/bin/env python3
"""Save the Oversalted Soup — make.fun entry. Writes the entry text to /output/entry.txt."""
import os

ENTRY = """1. For a roughly 2.25-litre pot: ladle out 1 litre of broth into a jug; set aside. Do not add water yet.
2. Stir in 400 g potato cut into 1 cm dice and 300 g chopped carrot or cabbage. Simmer 12 minutes until tender.
3. Blend one-third of the pot until smooth, then stir it back in for body.
4. Taste. Add back reserved broth 100 ml at a time only if it now tastes flat.
5. Finish with 1 tablespoon lemon juice or vinegar plus 1 teaspoon sugar; rest 3 minutes.
Why it works: unsalted vegetables and blending dilute the salt in every spoonful instead of watering the soup down."""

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
