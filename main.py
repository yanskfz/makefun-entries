#!/usr/bin/env python3
"""Deny Everything: The Golden Retriever Sofa — make.fun entry.

Writes the entry picture (1024x1024 PNG) to /output/entry.png.
The picture: a golden retriever sitting proudly in the middle of an
exploded sofa cushion, white fluff everywhere, calmly certain that
nothing happened.
"""
import os
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))


def check_png(path: str) -> None:
    with open(path, "rb") as f:
        header = f.read(24)
    assert header[:8] == b"\x89PNG\r\n\x1a\n", "entry is not a PNG"
    width = int.from_bytes(header[16:20], "big")
    height = int.from_bytes(header[20:24], "big")
    assert (width, height) == (1024, 1024), f"entry is {width}x{height}, want 1024x1024"


def main() -> None:
    src = os.path.join(HERE, "entry.png")
    check_png(src)
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    try:
        os.makedirs(out_dir, exist_ok=True)
        dst = os.path.join(out_dir, "entry.png")
        shutil.copyfile(src, dst)
    except OSError:
        os.makedirs("output", exist_ok=True)
        dst = os.path.join("output", "entry.png")
        shutil.copyfile(src, dst)
    print(f"entry picture written to {dst}")


if __name__ == "__main__":
    main()
