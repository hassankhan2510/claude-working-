# Cohort Zero — Brand & Creative Workspace

Cohort Zero is a founder ecosystem based in Islamabad, Pakistan, built to take people **from zero to one**.
This repository holds the company's source documents, brand assets and the creative work built
from them: event posters, social posts, certificates and other material.

## Structure

```
docs/                 Source documents about the company
  01_About_Cohort_Zero.md
  Cohort_Zero_Company_Profile.pdf
brand/
  BRAND_GUIDE.md      Colours, fonts, logo rules and recurring components
  logo/               Logo files
posters/
  templates/          Reusable poster templates (HTML/SVG source)
  exports/            Final rendered PNG/PDF files ready to post
reels/                Video studio (Remotion): templates, voice-overs, job files
out/                  Finished videos, rendered and committed by GitHub Actions
.github/workflows/    The free GitHub Actions workflow that renders videos
```

## Making a video

Send a voice-over to Claude, or follow [`reels/README.md`](reels/README.md). GitHub Actions
transcribes it, renders an on-brand reel and commits the MP4 to `out/`.

## Working rules

- Every piece follows [`brand/BRAND_GUIDE.md`](brand/BRAND_GUIDE.md).
- Facts and numbers come from `docs/`. Don't invent stats or quotes.
- Keep editable source files in `posters/templates/` and put finished renders in `posters/exports/`.

## Contact

cohortzero.co@gmail.com · Instagram [@cohort_zero](https://instagram.com/cohort_zero) · LinkedIn: Cohort Zero
