# Invisible Pet Rescue

Zero-cost client-side AI fundraising platform built for the **PetFinder.my - AI Fur Good** Kaggle Hackathon (Main Track + Budget Deployment Award).

- **Live Demo:** https://rohitprajapat131986-create.github.io/invisible-pet-rescue/
- **Operating Cost:** `$0.00 / 1,000 MAU` (GitHub Pages + 3.5 KB JSON model weights running in browser)
- **Compliance:** Zero live scraping of `petfinder.my`, synthetic demo profiles, sandbox payments, MIT license.

## Repository Contents

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `app.js` | Mobile-first static web app (Rescue Feed, Shelter AI Lab, Trust & Cost Dashboard, Canvas Share Card) |
| `model_weights.json` | Lightweight JSON model weights consumed client-side (starter prior included; replace with Kaggle export after running notebook) |
| `invisible_pet_rescue_kaggle.ipynb` | Reproducible Kaggle ML notebook (AdoptionSpeed long-stay risk, Pawpularity 12-flag photo diagnostic, bot guard eval, JSON exporter) |
| `WRITEUP.md` | Kaggle submission writeup (`<= 1,500` words) |
| `DEMO_VIDEO_SCRIPT.md` | Tight `2:45` min YouTube demo walkthrough script |

## How to Run the ML Pipeline on Kaggle

1. Upload `invisible_pet_rescue_kaggle.ipynb` to Kaggle.
2. Attach the `petfinder-ai-fur-good` competition data (or `petfinder-adoption-prediction` + `petfinder-pawpularity-score`).
3. Run all cells to train, benchmark, evaluate, and export `model_weights.json`.
4. Replace `model_weights.json` in this repo with the exported file and update the CV metrics table in `WRITEUP.md`.

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```
