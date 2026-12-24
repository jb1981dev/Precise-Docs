"""Convert GIFs to clips for the pt-anim directive (see source/_ext/pt_anim.py).

usage (from the docs folder):
    python tools/gif2anim.py <ffmpeg> source/instwrangler/images/foo.gif [more.gif ...]

For each GIF this writes, in source/_static/videos/anim/:
  <name>.mp4           H.264, no sound, "faststart" so it starts while loading
  posters/<name>.jpg   the first frame, shown before the clip plays
and records the clip's size in anim.json, which the directive reads.
<name> is the GIF's file name without .gif; use it as ``.. pt-anim:: <name>``.
The GIF itself is left as it is.
"""
import json
import os
import struct
import subprocess
import sys

SOURCE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "source")
OUT = os.path.join(SOURCE, "_static", "videos", "anim")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    ffmpeg, gifs = sys.argv[1], sys.argv[2:]
    os.makedirs(os.path.join(OUT, "posters"), exist_ok=True)
    manifest_path = os.path.join(OUT, "anim.json")
    manifest = {}
    if os.path.exists(manifest_path):
        with open(manifest_path, encoding="utf-8") as f:
            manifest = json.load(f)
    for gif in gifs:
        name = os.path.splitext(os.path.basename(gif))[0]
        with open(gif, "rb") as f:
            w, h = struct.unpack("<HH", f.read(10)[6:10])
        w2, h2 = w // 2 * 2, h // 2 * 2  # H.264 needs even sizes
        mp4 = os.path.join(OUT, name + ".mp4")
        jpg = os.path.join(OUT, "posters", name + ".jpg")
        subprocess.run([ffmpeg, "-v", "error", "-y", "-i", gif, "-an", "-movflags", "+faststart",
                        "-pix_fmt", "yuv420p", "-vf", f"crop={w2}:{h2}:0:0", "-c:v", "libx264",
                        "-crf", "23", "-preset", "slow", mp4], check=True)
        subprocess.run([ffmpeg, "-v", "error", "-y", "-i", mp4, "-frames:v", "1", "-q:v", "4", jpg],
                       check=True)
        manifest[name] = [w2, h2]
        print(f"{name}: gif {os.path.getsize(gif) // 1024} KB -> mp4 {os.path.getsize(mp4) // 1024} KB")
    with open(manifest_path, "w", encoding="utf-8", newline="\r\n") as f:
        json.dump(dict(sorted(manifest.items())), f, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main()
