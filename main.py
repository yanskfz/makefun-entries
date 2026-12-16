#!/usr/bin/env python3
"""Missed the 9 AM Call — make.fun entry. Writes the entry text to /output/entry.txt."""
import os

ENTRY = """Sorry I missed the 9 AM call — my toddler hid my phone in the laundry basket and I only found it when it buzzed against a sock."""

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
