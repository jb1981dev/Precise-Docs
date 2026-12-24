# Configuration file for the Sphinx documentation builder.

import os
import sys

sys.path.insert(0, os.path.abspath('_ext'))

# -- Project information

project = 'Precise Tools Documentation'
copyright = '2026, Precise Tools'
author = 'Jeroen Backx'

release = '1.0'
version = '1.0.0'

# -- General configuration
html_title = 'Precise Tools Documentation'
html_short_title = 'Precise Tools'
html_show_sourcelink = False
html_show_sphinx = False

# Images with a width or scale are not wrapped in a link to the image file: none of
# the docs images needs one (a click-to-enlarge could use the pt-anim lightbox later).
html_scaled_image_link = False

extensions = [
    'sphinx.ext.duration',
    'sphinx.ext.doctest',
    'sphinx.ext.autodoc',
    'sphinx.ext.autosummary',
    'sphinx.ext.intersphinx',
    'sphinx_design',
    'pt_anim',
]

intersphinx_mapping = {
    'python': ('https://docs.python.org/3/', None),
    'sphinx': ('https://www.sphinx-doc.org/en/master/', None),    
}
intersphinx_disabled_domains = ['std']

templates_path = ['_templates']

# -- Options for HTML output

html_theme = 'sphinx_rtd_theme'

# -- Options for EPUB output
epub_show_urls = 'footnote'

# Videos in _static/videos/ are only shown in HTML (raw:: html). The EPUB builder skips
# them anyway (unknown file type) but warns for each one, which fails the build with -W.
# Listed by exact path: Sphinx matches these with the OS path separator.
import os
_videos_dir = os.path.join(os.path.dirname(__file__), '_static', 'videos')
epub_exclude_files = [
    os.path.join('_static', 'videos', name)
    for name in (sorted(os.listdir(_videos_dir)) if os.path.isdir(_videos_dir) else [])
    if name.lower().endswith(('.mp4', '.webm', '.mov'))
]

# This dictionary is ONLY for theme-specific options
html_theme_options = {
    'display_version': False,
    # other theme-specific options would go here
}

# Path to your custom static files (css, images, etc.)
html_static_path = ['_static']

# A list of CSS files to include. The path is relative to the _static folder.
html_css_files = [
    'css/custom.css',
]
