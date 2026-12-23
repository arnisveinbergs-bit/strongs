# Strong's Exhaustive Concordance — Trilingual (EN/LV/RU)

Static site. Published via GitHub Pages.

## Starpvārdu Bībele (`gl8r/`)

Katrs Masoras teksta (OSHB) un Textus Receptus (Stephanus 1550) vārds ar Stronga numuru un tulkojuma vārdiem, abos virzienos. Tulkojumu izvēlas ar pārslēgu: GL8R, GL9, RST_R, RST_M. Saite uz pantu: `gl8r/index.html#psa-22-1@rst_r` (bez `@` ir GL8R).

- `gl8r/data/<grāmata>.json`: masīvs pa nodaļām; pants = `[numurs, tulkojuma vārdi, pamatteksta vārdi, MT/TR numurs, ja atšķiras]`, vārds = `vārds~Strongs~morfoloģija~tulkojuma vārdu kārtas numuri~a`, kur `a` = atsevišķi netulkots.
- `gl8r/dict/<H|G><n>.json`: 200 Stronga numuri failā, ar GL8R atveidojumiem un pantiem.
- `gl8r/gl9/`, `gl8r/rst_r/`, `gl8r/rst_m/`: tas pats pārējiem tulkojumiem; `dict` rindas 2. laukā šķirkļa vietā ir 0. RST skatā lapa un vārdnīca ir krieviski; krievu nozīmes ir `gl8r/dict/ru/`. RST_R izmanto krievu pantu numerāciju.
