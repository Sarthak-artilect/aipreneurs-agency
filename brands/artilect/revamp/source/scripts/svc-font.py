# v6.4: the service names only ever use Bricolage Grotesque at wght 800, wdth 75, opsz 96 (caps). This pins that one instance of the
# variable file (identical outlines and advances, so the fit constants and the look do not change) and keeps Latin letters, digits
# and the few marks: ~78 KB → a few KB on the first load. Run: python3 clients/artilect/preview/scripts/svc-font.py
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
import os
here = os.path.dirname(os.path.abspath(__file__))
f = TTFont(os.path.join(here, 'fonts/bricolage-var-latin.woff2'))
f = instancer.instantiateVariableFont(f, {'wght': 800, 'wdth': 75, 'opsz': 96})
opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk']; opts.name_IDs = ['*']; opts.notdef_outline = True
sub = subset.Subsetter(opts)
sub.populate(unicodes=list(range(0x20, 0x7F)) + [0x2019, 0x2018, 0x2013, 0x2014, 0xA0])
sub.subset(f)
out = os.path.join(here, '../public/fonts/bricolage-svc-800-75-latin.woff2')
f.flavor = 'woff2'; f.save(out)
print(out, os.path.getsize(out), 'bytes')
