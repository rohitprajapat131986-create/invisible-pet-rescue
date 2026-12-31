let WEIGHTS = null;
let ACTIVE_FILTER = "all";

const PAW_FLAGS = [
  "Focus", "Eyes", "Face", "Near", "Action", "Accessory",
  "Group", "Collage", "Human", "Occlusion", "Info", "Blur"
];

// Synthetic demo profiles modeled on PetFinder.my starter schema (zero live scraping)
const BASE_PETS = [
  {
    id: "syn-01",
    emoji: "🐕",
    bg: "#FDECE7",
    name: "Kopi",
    shelter: "Klang Valley Rescue (Synthetic)",
    breed: "Local Mixed Breed",
    Type: 1, Age: 60, Breed2: 1, Gender: 1, ColorCount: 2, MaturitySize: 3, FurLength: 1,
    Vaccinated: 0, Dewormed: 1, Sterilized: 0, Health: 1, Quantity: 1, Fee: 50,
    VideoAmt: 0, PhotoAmt: 1, HasName: 1, DescWords: 11,
    goalLabel: "Vaccine + Daylight Portrait Boost",
    goalRM: 240,
    raisedRM: 65,
    flags: { Focus: 0, Eyes: 0, Face: 1, Near: 0, Action: 0, Accessory: 0, Group: 0, Collage: 0, Human: 0, Occlusion: 1, Info: 0, Blur: 1 }
  },
  {
    id: "syn-02",
    emoji: "🐈",
    bg: "#E6F0EF",
    name: "Milo & Teh",
    shelter: "Penang Paws Home (Synthetic)",
    breed: "Domestic Shorthair Pair",
    Type: 2, Age: 18, Breed2: 0, Gender: 3, ColorCount: 3, MaturitySize: 1, FurLength: 1,
    Vaccinated: 0, Dewormed: 0, Sterilized: 0, Health: 1, Quantity: 2, Fee: 0,
    VideoAmt: 0, PhotoAmt: 1, HasName: 1, DescWords: 9,
    goalLabel: "Double Sterilization & Photo Pack",
    goalRM: 320,
    raisedRM: 110,
    flags: { Focus: 0, Eyes: 1, Face: 1, Near: 0, Action: 0, Accessory: 0, Group: 1, Collage: 1, Human: 0, Occlusion: 0, Info: 1, Blur: 0 }
  },
  {
    id: "syn-03",
    emoji: "🐕",
    bg: "#FEF3C7",
    name: "Babu",
    shelter: "Johor Hope Sanctuary (Synthetic)",
    breed: "Senior Kampung Dog",
    Type: 1, Age: 84, Breed2: 1, Gender: 1, ColorCount: 1, MaturitySize: 2, FurLength: 1,
    Vaccinated: 1, Dewormed: 1, Sterilized: 1, Health: 2, Quantity: 1, Fee: 0,
    VideoAmt: 0, PhotoAmt: 2, HasName: 1, DescWords: 22,
    goalLabel: "Limping Paw Checkup & Short Reel",
    goalRM: 280,
    raisedRM: 145,
    flags: { Focus: 1, Eyes: 1, Face: 1, Near: 1, Action: 0, Accessory: 0, Group: 0, Collage: 0, Human: 0, Occlusion: 1, Info: 0, Blur: 0 }
  },
  {
    id: "syn-04",
    emoji: "🐈",
    bg: "#EDE9FE",
    name: "Siti",
    shelter: "Selangor Cat Care (Synthetic)",
    breed: "Tabby Shorthair",
    Type: 2, Age: 30, Breed2: 0, Gender: 2, ColorCount: 2, MaturitySize: 1, FurLength: 2,
    Vaccinated: 1, Dewormed: 1, Sterilized: 0, Health: 1, Quantity: 1, Fee: 80,
    VideoAmt: 0, PhotoAmt: 1, HasName: 1, DescWords: 14,
    goalLabel: "Spay Support + Better Profile Photo",
    goalRM: 180,
    raisedRM: 50,
    flags: { Focus: 0, Eyes: 0, Face: 0, Near: 0, Action: 0, Accessory: 0, Group: 0, Collage: 0, Human: 0, Occlusion: 0, Info: 0, Blur: 1 }
  },
  {
    id: "syn-05",
    emoji: "🐶",
    bg: "#DCFCE7",
    name: "Peanut",
    shelter: "Ipoh Puppy Aid (Synthetic)",
    breed: "Mixed Puppy",
    Type: 1, Age: 3, Breed2: 1, Gender: 2, ColorCount: 2, MaturitySize: 1, FurLength: 2,
    Vaccinated: 1, Dewormed: 1, Sterilized: 1, Health: 1, Quantity: 1, Fee: 0,
    VideoAmt: 1, PhotoAmt: 6, HasName: 1, DescWords: 78,
    goalLabel: "Booster Vaccine Reserve",
    goalRM: 120,
    raisedRM: 95,
    flags: { Focus: 1, Eyes: 1, Face: 1, Near: 1, Action: 1, Accessory: 1, Group: 0, Collage: 0, Human: 0, Occlusion: 0, Info: 0, Blur: 0 }
  },
  {
    id: "syn-06",
    emoji: "🐈",
    bg: "#E0F2FE",
    name: "Lulu",
    shelter: "Melaka Stray Trust (Synthetic)",
    breed: "Calico Longhair",
    Type: 2, Age: 14, Breed2: 0, Gender: 2, ColorCount: 3, MaturitySize: 1, FurLength: 3,
    Vaccinated: 1, Dewormed: 1, Sterilized: 1, Health: 1, Quantity: 1, Fee: 30,
    VideoAmt: 1, PhotoAmt: 5, HasName: 1, DescWords: 64,
    goalLabel: "Grooming & Health Cert",
    goalRM: 150,
    raisedRM: 80,
    flags: { Focus: 1, Eyes: 1, Face: 1, Near: 1, Action: 0, Accessory: 0, Group: 0, Collage: 0, Human: 0, Occlusion: 0, Info: 0, Blur: 0 }
  }
];

function loadState() {
  try {
    const saved = localStorage.getItem("ipr_sandbox_pets_v1");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return JSON.parse(JSON.stringify(BASE_PETS));
}

function saveState(pets) {
  try {
    localStorage.setItem("ipr_sandbox_pets_v1", JSON.stringify(pets));
  } catch (e) {}
}

let PETS = loadState();

function sigmoid(z) {
  if (z > 20) return 0.999999;
  if (z < -20) return 0.000001;
  return 1 / (1 + Math.exp(-z));
}

function buildFeatureVector(p) {
  const age = Math.max(0, Math.min(240, Number(p.Age) || 0));
  const fee = Math.max(0, Math.min(5000, Number(p.Fee) || 0));
  const photo = Math.max(0, Math.min(30, Number(p.PhotoAmt) || 0));
  const desc = Math.max(0, Math.min(400, Number(p.DescWords) || 0));
  return {
    is_dog: p.Type === 1 ? 1 : 0,
    age_months: age,
    log_age: Math.log1p(age),
    is_senior: age >= 36 ? 1 : 0,
    is_mixed_breed: p.Breed2 ? 1 : 0,
    is_male: p.Gender === 1 ? 1 : 0,
    is_group_gender: p.Gender === 3 ? 1 : 0,
    color_count: p.ColorCount || 1,
    maturity_size: p.MaturitySize || 2,
    fur_length: p.FurLength || 1,
    is_vaccinated: p.Vaccinated ? 1 : 0,
    is_dewormed: p.Dewormed ? 1 : 0,
    is_sterilized: p.Sterilized ? 1 : 0,
    has_injury: p.Health >= 2 ? 1 : 0,
    quantity: p.Quantity || 1,
    log_fee: Math.log1p(fee),
    has_fee: fee > 0 ? 1 : 0,
    has_video: p.VideoAmt > 0 ? 1 : 0,
    photo_amt: photo,
    low_photos: photo <= 1 ? 1 : 0,
    has_name: p.HasName ? 1 : 0,
    desc_words: desc,
    log_desc_words: Math.log1p(desc),
    short_desc: desc < 15 ? 1 : 0
  };
}

function predictRisk(p) {
  const fv = buildFeatureVector(p);
  let z = WEIGHTS.adoption_model.intercept;
  const drivers = [];
  for (const f of WEIGHTS.adoption_model.features) {
    const val = fv[f.name] ?? 0;
    const contrib = ((val - f.mean) / (f.scale || 1)) * f.coef;
    z += contrib;
    drivers.push({ name: f.name, contrib });
  }
  const prob = sigmoid(z);
  const labelMap = {
    is_senior: "Senior age (3+ yrs)",
    log_age: "Older pet",
    is_mixed_breed: "Mixed breed",
    low_photos: "Only 1 photo",
    photo_amt: "Few photos",
    short_desc: "Short description",
    log_desc_words: "Thin story text",
    has_injury: "Needs medical care",
    is_sterilized: "Not sterilized",
    is_vaccinated: "Not vaccinated",
    has_video: "No video clip",
    is_group_gender: "Group listing",
    has_name: "Missing name",
    has_fee: "Adoption fee listed"
  };
  const topRisks = drivers
    .filter(d => d.contrib > 0.06 && labelMap[d.name])
    .sort((a, b) => b.contrib - a.contrib)
    .slice(0, 3)
    .map(d => labelMap[d.name]);
  return { prob, pct: Math.round(prob * 100), topRisks };
}

function predictPawpularity(flags) {
  let score = WEIGHTS.pawpularity_model.intercept;
  const w = WEIGHTS.pawpularity_model.weights;
  for (const k of PAW_FLAGS) {
    if (flags[k]) score += (w[k] || 0);
  }
  return Math.max(5, Math.min(99, Math.round(score)));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function updateHeroStats() {
  const totalRaised = PETS.reduce((s, p) => s + p.raisedRM, 0);
  const highCount = PETS.filter(p => predictRisk(p).pct >= 50).length;
  document.getElementById("statRaised").textContent = `RM ${totalRaised}`;
  document.getElementById("statHighRisk").textContent = `${highCount} / ${PETS.length}`;
}

function renderFeed() {
  const grid = document.getElementById("petGrid");
  const scored = PETS.map(p => ({ p, risk: predictRisk(p), paw: predictPawpularity(p.flags) }))
    .filter(({ p, risk }) => {
      if (ACTIVE_FILTER === "high") return risk.pct >= 50;
      if (ACTIVE_FILTER === "dog") return p.Type === 1;
      if (ACTIVE_FILTER === "cat") return p.Type === 2;
      return true;
    })
    .sort((a, b) => b.risk.pct - a.risk.pct);

  grid.innerHTML = scored.map(({ p, risk, paw }) => {
    const tierCls = risk.pct >= 50 ? "risk-high" : risk.pct >= 30 ? "risk-med" : "risk-low";
    const pctGoal = Math.min(100, Math.round((p.raisedRM / p.goalRM) * 100));
    const reasonsHtml = (risk.topRisks.length ? risk.topRisks : ["Strong baseline visibility"])
      .map(r => `<span class="reason-tag">${r}</span>`).join("");

    return `
      <article class="pet-card">
        <div class="pet-banner" style="background:${p.bg}">
          <div class="pet-avatar" style="background:rgba(255,255,255,0.75)">${p.emoji}</div>
          <div class="pet-title-wrap">
            <h3 class="pet-name">${p.name}</h3>
            <div class="pet-sub">${p.breed} · ${p.Age} mo · Pawpularity ${paw}</div>
            <div class="pet-sub">${p.shelter}</div>
          </div>
          <span class="risk-badge ${tierCls}">${risk.pct}% risk</span>
        </div>
        <div class="pet-body">
          <div class="reason-list">${reasonsHtml}</div>
          <div class="goal-box">
            <div class="goal-top">
              <span>${p.goalLabel}</span>
              <span>RM ${p.raisedRM} / ${p.goalRM}</span>
            </div>
            <div class="progress"><div style="width:${pctGoal}%"></div></div>
            <div class="goal-meta">${pctGoal}% funded · Sandbox payment (no real charge)</div>
          </div>
          <div class="donate-row">
            <button class="btn btn-primary" data-donate="${p.id}" data-amt="10">+ RM 10</button>
            <button class="btn btn-primary" data-donate="${p.id}" data-amt="25">+ RM 25</button>
            <button class="btn btn-coral" data-donate="${p.id}" data-amt="50">+ RM 50</button>
          </div>
          <div class="card-actions">
            <button class="btn btn-outline" data-share="${p.id}">Share Card</button>
            <button class="btn btn-outline" data-inspect="${p.id}">Open in AI Lab</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  updateHeroStats();
}

function drawShareCard(pet) {
  const risk = predictRisk(pet);
  const paw = predictPawpularity(pet.flags);
  const canvas = document.getElementById("shareCanvas");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0F3D3E";
  ctx.fillRect(0, 0, 720, 900);

  ctx.fillStyle = "#F7F5F0";
  ctx.beginPath();
  ctx.roundRect(42, 42, 636, 816, 32);
  ctx.fill();

  ctx.fillStyle = "#E07A5F";
  ctx.beginPath();
  ctx.roundRect(80, 84, 240, 46, 23);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("INVISIBLE PET RESCUE", 98, 115);

  ctx.font = "110px sans-serif";
  ctx.fillText(pet.emoji, 82, 265);

  ctx.fillStyle = "#0F3D3E";
  ctx.font = "bold 56px sans-serif";
  ctx.fillText(pet.name, 230, 225);

  ctx.fillStyle = "#5A6B6C";
  ctx.font = "28px sans-serif";
  ctx.fillText(`${pet.breed} · ${pet.Age} months`, 230, 270);

  ctx.fillStyle = "#FDECE7";
  ctx.beginPath();
  ctx.roundRect(80, 330, 560, 120, 22);
  ctx.fill();
  ctx.fillStyle = "#B43E24";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(`${risk.pct}% risk of waiting 100+ days`, 112, 384);
  ctx.fillStyle = "#5A6B6C";
  ctx.font = "24px sans-serif";
  const topR = risk.topRisks.slice(0, 2).join(" · ") || "Needs extra visibility";
  ctx.fillText(`Why: ${topR}  |  Photo Score: ${paw}`, 112, 424);

  ctx.fillStyle = "#0F3D3E";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText(`Micro-Goal: ${pet.goalLabel}`, 80, 520);

  const pct = Math.min(1, pet.raisedRM / pet.goalRM);
  ctx.fillStyle = "#E6E0D4";
  ctx.beginPath();
  ctx.roundRect(80, 550, 560, 28, 14);
  ctx.fill();
  ctx.fillStyle = "#E07A5F";
  ctx.beginPath();
  ctx.roundRect(80, 550, Math.max(28, 560 * pct), 28, 14);
  ctx.fill();

  ctx.fillStyle = "#1C2526";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(`RM ${pet.raisedRM} raised of RM ${pet.goalRM}`, 80, 625);

  ctx.fillStyle = "#5A6B6C";
  ctx.font = "24px sans-serif";
  ctx.fillText("Every RM 25 boosts visibility, medical prep &", 80, 700);
  ctx.fillText("adoption odds for overlooked shelter pets.", 80, 734);
  ctx.fillText("Demo card · Synthetic profile · $0/1K MAU AI", 80, 815);

  document.getElementById("downloadCardLink").href = canvas.toDataURL("image/png");
  const waText = encodeURIComponent(
    `${pet.name} (${pet.breed}) has a ${risk.pct}% risk of waiting 100+ days in shelter. Help fund "${pet.goalLabel}" (RM ${pet.raisedRM}/${pet.goalRM}). [Invisible Pet Rescue Demo]`
  );
  document.getElementById("whatsappShareLink").href = `https://wa.me/?text=${waText}`;
  document.getElementById("shareModal").classList.add("open");
}

function initPawFlags() {
  const grid = document.getElementById("pawFlagsGrid");
  grid.innerHTML = PAW_FLAGS.map(flag => {
    const checked = ["Focus", "Eyes", "Face"].includes(flag) ? "checked" : "";
    return `<label class="toggle"><input type="checkbox" data-paw="${flag}" ${checked} /> ${flag}</label>`;
  }).join("");
  grid.querySelectorAll("input").forEach(el => el.addEventListener("change", updateLab));
}

function updateLab() {
  const age = Number(document.getElementById("labAge").value);
  const photo = Number(document.getElementById("labPhoto").value);
  const desc = Number(document.getElementById("labDesc").value);
  const fee = Number(document.getElementById("labFee").value);
  document.getElementById("labAgeVal").textContent = age;
  document.getElementById("labPhotoVal").textContent = photo;
  document.getElementById("labDescVal").textContent = desc;
  document.getElementById("labFeeVal").textContent = fee;

  const p = {
    Type: Number(document.getElementById("labSpecies").value),
    Age: age,
    Breed2: document.getElementById("labMixed").checked ? 1 : 0,
    Gender: 1,
    ColorCount: 2,
    MaturitySize: Number(document.getElementById("labSize").value),
    FurLength: 1,
    Vaccinated: document.getElementById("labVaccinated").checked ? 1 : 0,
    Dewormed: 1,
    Sterilized: document.getElementById("labSterilized").checked ? 1 : 0,
    Health: document.getElementById("labInjury").checked ? 2 : 1,
    Quantity: 1,
    Fee: fee,
    VideoAmt: document.getElementById("labVideo").checked ? 1 : 0,
    PhotoAmt: photo,
    HasName: document.getElementById("labNamed").checked ? 1 : 0,
    DescWords: desc
  };

  const flags = {};
  document.querySelectorAll("[data-paw]").forEach(el => {
    flags[el.dataset.paw] = el.checked ? 1 : 0;
  });

  const risk = predictRisk(p);
  const paw = predictPawpularity(flags);

  document.getElementById("labRiskNum").textContent = `${risk.pct}%`;
  document.getElementById("labRiskTier").textContent =
    risk.pct >= 50 ? "High Priority — Needs Urgent Boost"
    : risk.pct >= 30 ? "Medium Risk — Quick Photo/Story Fixes"
    : "Low Risk — Strong Adoption Visibility";

  document.getElementById("labPawScore").textContent = `${paw} / 100`;
  document.getElementById("labPawBar").style.width = `${paw}%`;

  const recGoal = risk.pct >= 50 ? "RM 250 Photo + Medical Micro-Boost"
    : risk.pct >= 30 ? "RM 150 Portrait & Short Reel Boost"
    : "RM 80 General Shelter Support";
  document.getElementById("labGoalRec").textContent = `Recommended micro-goal: ${recGoal}`;

  const fixes = [];
  if (flags.Blur) fixes.push(`Remove blurry main photo (+${Math.abs(WEIGHTS.pawpularity_model.weights.Blur).toFixed(1)} est. Pawpularity points).`);
  if (flags.Occlusion) fixes.push(`Shoot outside cage/fence occlusion (+${Math.abs(WEIGHTS.pawpularity_model.weights.Occlusion).toFixed(1)} est. points).`);
  if (flags.Info) fixes.push(`Remove text overlays from main photo (+${Math.abs(WEIGHTS.pawpularity_model.weights.Info).toFixed(1)} est. points).`);
  if (!flags.Eyes) fixes.push(`Show both eyes clearly facing camera (+${WEIGHTS.pawpularity_model.weights.Eyes.toFixed(1)} est. points).`);
  if (!flags.Near) fixes.push(`Crop closer so pet fills >50% of frame (+${WEIGHTS.pawpularity_model.weights.Near.toFixed(1)} est. points).`);
  if (photo < 3) fixes.push("Upload at least 3 to 5 daylight photos (low photos strongly increase long-stay risk).");
  if (desc < 25) fixes.push("Write a 40+ word story mentioning temperament, house-training & personality.");
  if (!p.Sterilized) fixes.push("Fund sterilization & mark verified badge to improve adoption odds.");
  if (!p.VideoAmt) fixes.push("Add one 10-second vertical clip showing friendly movement.");
  if (!fixes.length) fixes.push("Great listing! Keep photo natural and share on WhatsApp/IG Status.");

  document.getElementById("labFixes").innerHTML = fixes.slice(0, 4)
    .map(f => `<div class="fix-item">${f}</div>`).join("");
}

function updateGuard() {
  const vel = Number(document.getElementById("gVel").value);
  const amt = Number(document.getElementById("gAmt").value);
  document.getElementById("gVelVal").textContent = vel;

  let score = 0;
  const reasons = [];
  if (document.getElementById("gHoneypot").checked) { score += 80; reasons.push("Honeypot field filled"); }
  if (vel >= 6) { score += 45; reasons.push(`High IP velocity (${vel}/min)`); }
  if (document.getElementById("gFast").checked) { score += 35; reasons.push("Inhuman checkout speed (<2s)"); }
  if (document.getElementById("gDisposable").checked) { score += 30; reasons.push("Disposable email domain"); }
  if (document.getElementById("gDuplicate").checked) { score += 70; reasons.push("Duplicate tx fingerprint"); }
  if (amt <= 0.5 || amt > 5000) { score += 25; reasons.push(`Anomalous amount (RM ${amt})`); }

  score = Math.min(100, score);
  const action = score >= 60 ? "BLOCK" : score >= 35 ? "REVIEW" : "ALLOW";
  const cls = action === "BLOCK" ? "guard-block" : action === "REVIEW" ? "guard-review" : "guard-allow";

  const el = document.getElementById("guardOutput");
  el.className = `guard-result ${cls}`;
  el.textContent = `${action} · Risk Score ${score}/100` + (reasons.length ? ` — ${reasons.join(" · ")}` : " — Clean legitimate donation");
}

function bindEvents() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.querySelectorAll("#speciesFilters .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#speciesFilters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      ACTIVE_FILTER = chip.dataset.filter;
      renderFeed();
    });
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    PETS = JSON.parse(JSON.stringify(BASE_PETS));
    saveState(PETS);
    renderFeed();
    showToast("Sandbox reset to starter demo values");
  });

  document.getElementById("petGrid").addEventListener("click", e => {
    const donBtn = e.target.closest("[data-donate]");
    if (donBtn) {
      const pet = PETS.find(p => p.id === donBtn.dataset.donate);
      const amt = Number(donBtn.dataset.amt);
      if (pet) {
        pet.raisedRM += amt;
        saveState(PETS);
        renderFeed();
        showToast(`Sandbox donation: +RM ${amt} for ${pet.name}`);
      }
      return;
    }
    const shareBtn = e.target.closest("[data-share]");
    if (shareBtn) {
      const pet = PETS.find(p => p.id === shareBtn.dataset.share);
      if (pet) drawShareCard(pet);
      return;
    }
    const inspBtn = e.target.closest("[data-inspect]");
    if (inspBtn) {
      const pet = PETS.find(p => p.id === inspBtn.dataset.inspect);
      if (pet) {
        document.getElementById("labSpecies").value = pet.Type;
        document.getElementById("labAge").value = pet.Age;
        document.getElementById("labPhoto").value = pet.PhotoAmt;
        document.getElementById("labDesc").value = pet.DescWords;
        document.getElementById("labFee").value = pet.Fee;
        document.getElementById("labSize").value = pet.MaturitySize;
        document.getElementById("labMixed").checked = !!pet.Breed2;
        document.getElementById("labVaccinated").checked = !!pet.Vaccinated;
        document.getElementById("labSterilized").checked = !!pet.Sterilized;
        document.getElementById("labVideo").checked = !!pet.VideoAmt;
        document.getElementById("labInjury").checked = pet.Health >= 2;
        document.getElementById("labNamed").checked = !!pet.HasName;
        document.querySelectorAll("[data-paw]").forEach(el => {
          el.checked = !!pet.flags[el.dataset.paw];
        });
        updateLab();
        document.querySelector('.tab-btn[data-tab="lab"]').click();
        showToast(`Loaded ${pet.name} into Shelter AI Lab`);
      }
    }
  });

  document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("shareModal").classList.remove("open");
  });
  document.getElementById("shareModal").addEventListener("click", e => {
    if (e.target.id === "shareModal") e.target.classList.remove("open");
  });

  ["labSpecies","labAge","labPhoto","labDesc","labFee","labSize","labMixed","labVaccinated","labSterilized","labVideo","labInjury","labNamed"]
    .forEach(id => document.getElementById(id).addEventListener("input", updateLab));

  ["gHoneypot","gDisposable","gDuplicate","gFast","gVel","gAmt"]
    .forEach(id => document.getElementById(id).addEventListener("input", updateGuard));
}

async function boot() {
  const res = await fetch("./model_weights.json");
  WEIGHTS = await res.json();
  initPawFlags();
  bindEvents();
  renderFeed();
  updateLab();
  updateGuard();
}

boot().catch(err => {
  console.error(err);
  showToast("Could not load model_weights.json");
});
