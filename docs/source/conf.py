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

# Full product names for the version tags on clips (.. pt-anim:: ... :version: IW 1.2).
pt_anim_products = {
    'IW': 'Instance Wrangler',
    'GAT': 'Game Asset Toolkit',
}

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

# Everything in _static/videos/ (videos, pt-anim clips with their posters and anim.json)
# is only shown in HTML. The EPUB builder skips unknown file types anyway but warns for
# each one, which fails the build with -W. Subfolders are included.
# Listed by exact path: Sphinx matches these with the OS path separator.
import os
_source_dir = os.path.dirname(os.path.abspath(__file__))
epub_exclude_files = sorted(
    os.path.relpath(os.path.join(root, name), _source_dir)
    for root, _dirs, names in os.walk(os.path.join(_source_dir, '_static', 'videos'))
    for name in names
)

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
