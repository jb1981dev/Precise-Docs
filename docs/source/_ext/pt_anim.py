"""pt-anim: short looping screen animations (MP4) instead of GIFs.

One clip floats next to the text at a reduced size; clicking it (or its square button)
shows it at full size in a lightbox::

    .. pt-anim:: multitransform_setall

       Optional caption, shown in a small font under the clip.

Several clips are shown side by side and play together, one caption line per clip::

    .. pt-anim:: multitransform_position multitransform_rotation multitransform_scale

       Position caption
       Rotation caption
       Scale caption

Options: ``:side: left`` floats a single clip to the left (default right);
``:inline:`` shows a single clip full width instead of floating;
``:version: IW 1.1`` adds a small tag after each caption naming the version the clips were
recorded with. Its hover text spells out the product, from ``pt_anim_products`` in conf.py
(for example ``{"IW": "Instance Wrangler"}``).

Clips live in _static/videos/anim/<name>.mp4 with posters/<name>.jpg; anim.json there
holds each clip's size. docs/tools/gif2anim.py makes all three from a GIF. Playback, the controls and
play/pause on scroll come from _static/js/pt-anim.js and demo-videos.js. Builders other
than HTML leave the clips out, like raw HTML.
"""
import json
import os
import posixpath
from html import escape

from docutils import nodes
from docutils.parsers.rst import Directive, directives
from sphinx.errors import ExtensionError

ANIM_DIR = "_static/videos/anim"


class pt_anim(nodes.General, nodes.Element):
    pass


class IwAnimDirective(Directive):
    required_arguments = 1
    final_argument_whitespace = True
    has_content = True
    option_spec = {
        "side": lambda arg: directives.choice(arg, ("left", "right")),
        "inline": directives.flag,
        "version": directives.unchanged_required,
    }

    def run(self):
        env = self.state.document.settings.env
        names = self.arguments[0].split()
        captions = [line.strip() for line in self.content if line.strip()]
        if len(names) == 1 and len(captions) > 1:
            captions = [" ".join(captions)]
        if captions and len(captions) != len(names):
            raise self.error(f"pt-anim: {len(names)} clips but {len(captions)} caption lines")
        sizes = load_sizes(env.srcdir)
        clips = []
        for i, name in enumerate(names):
            if name not in sizes:
                raise self.error(f"pt-anim: no clip '{name}' in {ANIM_DIR}/anim.json")
            env.note_dependency(os.path.join(env.srcdir, ANIM_DIR, name + ".mp4"))
            clips.append((name, sizes[name], captions[i] if captions else ""))
        node = pt_anim()
        node["clips"] = clips
        node["side"] = self.options.get("side", "right")
        node["inline"] = "inline" in self.options
        node["version"] = self.options.get("version", "").strip()
        return [node]


def load_sizes(srcdir):
    path = os.path.join(srcdir, ANIM_DIR, "anim.json")
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except OSError as exc:
        raise ExtensionError(f"pt-anim: cannot read {path}: {exc}")


def version_html(version, products):
    """The version tag, e.g. 'IW 1.1', with hover text naming the product in full."""
    if not version:
        return ""
    product, _, number = version.partition(" ")
    full = f"{products.get(product, product)} {number}".strip() if number else version
    hint = f"Recorded with {full}. The current version may look slightly different."
    return f'<span class="pt-anim__version" title="{escape(hint)}">{escape(version)}</span>'


def clip_html(static, name, size, caption, classes, tag=""):
    w, h = size
    label = f' aria-label="{escape(caption)}"' if caption else ""
    text = escape(caption)
    if caption and tag:
        text += " "
    cap = f"<figcaption>{text}{tag}</figcaption>" if caption or tag else ""
    return (
        f'<figure class="{" ".join(classes)}">'
        f'<div class="pt-anim__frame" style="aspect-ratio: {w} / {h};">'
        f'<video class="pt-demo pt-anim__video" muted loop playsinline controls preload="metadata"'
        f' width="{w}" height="{h}" poster="{static}/posters/{name}.jpg"{label}>'
        f'<source src="{static}/{name}.mp4" type="video/mp4"></video>'
        f"</div>{cap}</figure>"
    )


def visit_html(self, node):
    here = posixpath.dirname(self.builder.current_docname)
    static = posixpath.relpath(ANIM_DIR, here or ".")
    clips = node["clips"]
    tag = version_html(node["version"], self.builder.config.pt_anim_products or {})
    if len(clips) == 1:
        classes = ["pt-anim"]
        if not node["inline"]:
            classes += ["pt-anim--float", f"pt-anim--{node['side']}"]
        self.body.append(clip_html(static, *clips[0], classes, tag))
    else:
        self.body.append('<div class="pt-anim-group">')
        for clip in clips:
            self.body.append(clip_html(static, *clip, ["pt-anim"], tag))
        self.body.append("</div>")
    raise nodes.SkipNode


def skip(self, node):
    raise nodes.SkipNode


def setup(app):
    app.add_node(pt_anim, html=(visit_html, None), latex=(skip, None), text=(skip, None),
                 man=(skip, None), texinfo=(skip, None))
    app.add_directive("pt-anim", IwAnimDirective)
    app.add_config_value("pt_anim_products", {}, "env")
    app.add_css_file("css/pt-anim.css")
    app.add_js_file("js/demo-videos.js")
    app.add_js_file("js/pt-anim.js")
    return {"version": "1.0", "parallel_read_safe": True, "parallel_write_safe": True}
