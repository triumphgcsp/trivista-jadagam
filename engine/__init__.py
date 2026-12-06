"""TRIVISTA Jadagam engine. Loads the extra-language tables into the main ones."""
from . import lang_extra, names, numerology, porutham, predictions

for _lang, _tables in lang_extra.NAMES.items():
    for _key, _value in _tables.items():
        getattr(names, _key)[_lang] = _value
for _src, _dst in [(lang_extra.DASA_TEXT, predictions.DASA_TEXT),
                   (lang_extra.BHUKTI_TEMPLATE, predictions.BHUKTI_TEMPLATE),
                   (lang_extra.DISCLAIMER, predictions.DISCLAIMER),
                   (lang_extra.FESTIVAL, predictions.FESTIVAL),
                   (lang_extra.PORUTHAM_NAMES, porutham.NAMES),
                   (lang_extra.PORUTHAM_RESULT, porutham.RESULT),
                   (lang_extra.PORUTHAM_VERDICT, porutham.VERDICT),
                   (lang_extra.NUM_FIT, numerology.FIT)]:
    _dst.update(_src)

LANGUAGES = list(names.RASI)
