# Invisible Pet Rescue: Zero-Cost Client-Side AI for Overlooked Shelter Pets

**Track:** Main Track + Budget Deployment Award  
**Live App:** https://rohitprajapat131986-create.github.io/invisible-pet-rescue/  
**GitHub Repo:** https://github.com/rohitprajapat131986-create/invisible-pet-rescue  
**License:** MIT (zero paid APIs, zero live scraping)

---

## 1. Problem & Core Insight

Online shelter fundraising suffers from a visibility trap: cute puppies and clean studio photos absorb most clicks and donations, while older, mixed-breed, or poorly photographed pets sit unnoticed for months. On PetFinder.my's historical Adoption Prediction data (14,993 listings), `AdoptionSpeed == 4` represents pets still unadopted after 100 days.

Every extra month in a shelter drains rescue budgets on food, boarding, and medical care. At the same time, small NGOs cannot afford $100–$240/month GPU inference servers or SaaS fraud tools.

**Invisible Pet Rescue** solves both problems at once:
1. Predicts which listings are at highest risk of becoming "invisible" (100+ day stays).
2. Diagnoses *why* the listing or photo loses attention, translating ML weights into concrete micro-donation goals (e.g., RM 240 for a vaccine + daylight portrait boost).
3. Runs the entire inference stack inside the user's browser from a **3.5 KB JSON weight file** hosted free on GitHub Pages — **$0.00 operating cost per 1,000 MAU**.

---

## 2. Data Science & Modeling Approach

Our reproducible Kaggle notebook (`invisible_pet_rescue_kaggle.ipynb`) trains three lightweight, interpretable components using only the official starter datasets (no scraping, no external proprietary APIs, zero target leakage from `RescuerID`):

### Model A — Long-Stay Risk Predictor (`PetFinder.my Adoption Prediction`)
- **Target:** Binary `long_stay = (AdoptionSpeed == 4)` across 14,993 labeled profiles.
- **Features (24 listing-time signals):** Species, age & `log1p(age)`, senior flag (36+ months), mixed-breed indicator, gender/group listing, color count, maturity size, fur length, vaccination/deworming/sterilization/injury flags, quantity, fee & `log1p(fee)`, video flag, photo count & low-photo flag (`<= 1`), named flag, description word count & short-description flag (`< 15` words).
- **Models Compared (5-fold Stratified CV):**
  - *Exportable Standardized Logistic Regression* (browser-deployed via `model_weights.json`, 3.5 KB): **ROC-AUC `[fill from Kaggle run]` | PR-AUC `[fill]` | Brier `[fill]` | Top-10% Lift `[fill]`**.
  - *HistGradientBoostingClassifier* (upper-bound reference benchmark): **ROC-AUC `[fill]` | PR-AUC `[fill]` | Brier `[fill]`**.
- **Why Logistic Regression in Production?** Minimal server/latency cost (`<1 ms` in plain JS), calibrated probability outputs, and exact per-feature log-odds attributions that power plain-English donor explanations ("Senior age", "Only 1 photo", "Not sterilized").

### Model B — Photo Fix Diagnostic (`PetFinder.my Pawpularity Contest`)
- Trained on 9,912 photo metadata records and 12 binary composition flags (`Focus`, `Eyes`, `Face`, `Near`, `Action`, `Accessory`, `Group`, `Collage`, `Human`, `Occlusion`, `Info`, `Blur`).
- Uses 5-fold Ridge Regression (`alpha = 50.0`) to quantify the marginal Pawpularity point delta per photo defect (RMSE **`[fill from Kaggle run]`**, R2 **`[fill]`**).
- Converts negative signals directly into rescuer retake checklists (e.g., removing blur or cage occlusion, cropping closer so the face fills >50% of the frame).

### Model C — Zero-Cost Anti-Spam & Bot Donation Guard
- Deterministic anomaly filter scoring donation attempts across 6 signals: hidden honeypot trigger, IP transaction velocity, sub-2-second checkout speed, disposable email domains, duplicate transaction fingerprint, and extreme amount outliers.
- Thresholds route events to `ALLOW` (`<35`), `REVIEW` (`35–59`), or `BLOCK` (`>=60`). Tested on a documented synthetic batch of 1,000 events (800 legitimate + 200 simulated bots) inside the notebook.

---

## 3. Impact & Viability

Instead of asking donors to "give generally," Invisible Pet Rescue turns AI risk scores into **small, verifiable, emotionally clear micro-goals**:
- **Targeted Allocation:** Sorts the donor feed highest-risk-first so overlooked senior and mixed-breed pets stop getting buried.
- **Concrete Outcomes:** RM 10 / RM 25 / RM 50 gifts visibly fill specific goals (e.g., "Double Sterilization & Photo Pack", "Limping Paw Checkup & Short Reel").
- **Zero-Cost Viral Distribution:** One-tap **Shareable Fundraiser Card** renders a clean 720x900 PNG right on HTML5 `<canvas>` with a pre-filled WhatsApp share link so rescuers can spread campaigns organically on Status/Instagram Stories with no paid ads.

---

## 4. Functionality & User Experience

Built as a zero-dependency mobile-first static web app (HTML, CSS, vanilla JS) in three focused views:
1. **Rescue Feed (Donor View):** Filter by All / High Risk (50%+) / Dogs / Cats, inspect live risk % and top reasons, trigger simulated sandbox donations with instant progress bar updates, or generate a downloadable WhatsApp/IG fundraiser card.
2. **Shelter AI Lab (Live Calculator):** Adjust species, age, medical status, photo count, description length, and all 12 Pawpularity photo flags to see real-time risk %, estimated Pawpularity score, top actionable fixes, and recommended micro-goal.
3. **Trust & Cost Dashboard (Judge View):** Interactively trigger bot-spam flags to test the `ALLOW / REVIEW / BLOCK` guard and inspect transparent unit economics.

All synthetic demo profiles, sandbox payments, and starter prior weights are explicitly disclosed in the UI banner.

---

## 5. Operating Cost & Margin per 1,000 MAU

| Cost Component | Typical AI/GPU Stack | Invisible Pet Rescue |
|---|---|---|
| Frontend Hosting | $20.00 / mo | **$0.00** (GitHub Pages) |
| ML Inference API / GPU | $45.00 – $180.00 / mo | **$0.00** (In-browser JS + 3.5 KB JSON) |
| Database / Auth | $25.00 / mo | **$0.00** (Static catalog + client state) |
| Anti-Bot SaaS | $15.00 / mo | **$0.00** (Client/edge rule guard) |
| **Total Operating Cost / 1,000 MAU** | **$105.00 – $240.00 / mo** | **$0.00 / mo** |

**Unit Margin Illustration (1,000 MAU):**
- Conservative 2.5% donor conversion = 25 donors/month.
- Average gift RM 35 = **RM 875 gross raised/month**.
- With **$0.00 infrastructure cost**, ~97%+ of funds reach shelters net of standard payment processor fees only (whereas a $105+/mo backend consumes nearly half of early-stage small-shelter proceeds).

*(Optional production upgrade: adding a custom domain costs ~$1/mo and a lightweight serverless webhook for live FPX/Stripe receipts remains well inside free tiers up to 100k requests/month.)*

---

## 6. Compliance, Safety & Reproducibility

- **No Live Scraping:** Zero automated requests to `petfinder.my`; demo profiles are clearly marked synthetic records modeled on Kaggle starter schemas.
- **Sandbox Payments:** No real money changes hands during judging.
- **Open Licenses:** MIT license, standard `scikit-learn` / `pandas` / `numpy` libraries, zero restricted NC models.
- **Reproducibility:**
  1. Upload `invisible_pet_rescue_kaggle.ipynb` to Kaggle.
  2. Attach `petfinder-ai-fur-good` (or both starter datasets) and run all cells.
  3. Replace the starter `model_weights.json` in the repo with the freshly exported JSON artifact and fill the exact CV metrics above.
