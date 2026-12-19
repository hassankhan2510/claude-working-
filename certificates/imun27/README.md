# IMUN '27 x Cohort Zero certificates

Three designs (A4 landscape, 3508x2480 PNG + PDF): `1-ivory`, `2-split`, `3-ribbon`.

Each takes 3 to 6 logos in one balanced row. Wide wordmarks and round emblems are auto-sized to the same visual weight.

Fill-in via URL params on `source/cert-*.html`:
- `name=` participant name (long names auto-shrink)
- `logos=cz,imun,logos/partner1.png,...` (`p` = empty placeholder slot)
- `kind=` e.g. CERTIFICATE OF APPRECIATION
- `no=` certificate number
- `sigA=` / `sigB=` signature images (Hassan Khan / Mohsin Ejaz Chaudhary)

Render: `node source/render.js "cert-1-ivory.html?name=..." out.png 2` (or `out.pdf`).
