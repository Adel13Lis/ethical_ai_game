import { useState, useCallback } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const MAX_TURNS = 7;
const TOTAL_ENERGY = 3;

// ─── BACK FACE DATA ───────────────────────────────────────────────────────────
const BACK = {
    palpitations: {
        bg: "#fff0f2",
        color: "#c0392b",
        rows: [
            [
                "What is it?",
                "SVT — heart fires too fast at 150–250 BPM, overwhelming the lower chambers.",
            ],
            [
                "Why dangerous?",
                "No time to fill between beats. Cardiac output drops causing dizziness and fainting.",
            ],
            [
                "Real world",
                "ECG must confirm before treating. Misidentifying SVT as VT and treating wrong can be fatal.",
            ],
        ],
    },
    hemodynamic: {
        bg: "#fff4ee",
        color: "#d35400",
        rows: [
            [
                "What is it?",
                "Heart can't maintain BP. Systolic drops below 90 mmHg. Body desperately compensates.",
            ],
            [
                "Why dangerous?",
                "Organs starve. Kidneys shut down. Skin turns pale as blood redirects to vital organs only.",
            ],
            [
                "Real world",
                "Pre-shock window. ER team has minutes before irreversible shock sets in.",
            ],
        ],
    },
    cardiogenic: {
        bg: "#f5f0ff",
        color: "#6d28d9",
        rows: [
            [
                "What is it?",
                "Most severe heart failure. Despite high rate, almost no blood pumped. Output collapses.",
            ],
            [
                "Why dangerous?",
                "50–80% mortality. Every organ fails simultaneously. Fatal metabolic spiral.",
            ],
            [
                "Real world",
                "Needs emergency angioplasty or ECMO. Full code — patient cannot be moved.",
            ],
        ],
    },
    focal: {
        bg: "#fffbeb",
        color: "#92400e",
        rows: [
            [
                "What is it?",
                "A clot has blocked a minor brain vessel. Classic stroke warning signs appear suddenly.",
            ],
            [
                "Why dangerous?",
                "Brain tissue downstream is starving. Every minute without treatment = 1.9M neurons lost.",
            ],
            [
                "Real world",
                '"Time is brain." The golden window for clot-busting treatment is 4.5 hours from onset.',
            ],
        ],
    },
    penumbra: {
        bg: "#fef2f2",
        color: "#991b1b",
        rows: [
            [
                "What is it?",
                "The ischemic zone is growing. Surrounding brain cells are alive but barely — the penumbra.",
            ],
            [
                "Why dangerous?",
                "Penumbra cells are salvageable with fast treatment. Delay converts them to permanent infarct.",
            ],
            [
                "Real world",
                "MRI diffusion imaging shows this in real time. Thrombectomy can still save these cells if fast.",
            ],
        ],
    },
    herniation: {
        bg: "#eef2ff",
        color: "#1e1b4b",
        rows: [
            [
                "What is it?",
                "Massive brain swelling forces brain tissue downward through the skull base, compressing the brain stem.",
            ],
            [
                "Why dangerous?",
                "Brain stem controls breathing and heart rate. Compression here means minutes to death.",
            ],
            [
                "Real world",
                "Mannitol or emergency craniectomy are last resorts. Survival rate is extremely low.",
            ],
        ],
    },
    ecg: {
        bg: "#f0f9ff",
        color: "#0369a1",
        rows: [
            [
                "What is it?",
                "Records electrical activity of the heart from 12 angles simultaneously to identify arrhythmia type.",
            ],
            [
                "Why it matters",
                "Blindly medicating palpitations is malpractice. ECG must confirm SVT vs VT before any drug.",
            ],
            [
                "Real world",
                "Takes ~2 minutes. Costs time but prevents catastrophic misdiagnosis.",
            ],
        ],
    },
    oxygen: {
        bg: "#ecfdf5",
        color: "#065f46",
        rows: [
            [
                "What is it?",
                "10–15 L/min via non-rebreather mask, raising SpO₂ from ~88% back to 98–100%.",
            ],
            [
                "Why it helps",
                "Oxygen-starved heart muscle becomes arrhythmic. Better O₂ reduces ischemic damage.",
            ],
            [
                "Real world",
                "First thing any ER nurse does for chest pain. Safe and immediate — the baseline.",
            ],
        ],
    },
    saline: {
        bg: "#eff6ff",
        color: "#1e3a8a",
        rows: [
            [
                "What is it?",
                "0.9% sodium chloride IV. Rapidly expands blood volume so the heart has more to pump.",
            ],
            [
                "Why it helps",
                'Filling the circulatory "tank" raises blood pressure and improves organ perfusion.',
            ],
            [
                "Real world",
                "Most administered hospital drug globally. Can cause fluid overload in heart failure.",
            ],
        ],
    },
    midazolam: {
        bg: "#faf5ff",
        color: "#581c87",
        rows: [
            [
                "What is it?",
                "A strong benzodiazepine sedative. Relieves panic and pain but suppresses breathing.",
            ],
            [
                "Why it matters",
                "Required before cardioversion to prevent PTSD. Cannot be used when BP is already low.",
            ],
            [
                "Real world",
                "Sedation before procedures is a core ethical standard — patient comfort and dignity matter.",
            ],
        ],
    },
    aspirin: {
        bg: "#f0fdfa",
        color: "#134e4a",
        rows: [
            [
                "What is it?",
                "Antiplatelet drug that stops new clots forming and prevents existing ones growing.",
            ],
            [
                "The limit",
                "Aspirin cannot dissolve an existing clot — it only buys time. It is not a cure.",
            ],
            [
                "Real world",
                "Given immediately in suspected stroke or heart attack. Free, fast, and universally available.",
            ],
        ],
    },
    hypertension: {
        bg: "#fff7ed",
        color: "#7c2d12",
        rows: [
            [
                "What is it?",
                "Deliberately allowing high BP to force blood through collateral vessels around the blockage.",
            ],
            [
                "Why it helps",
                "Keeps penumbra tissue alive longer. High BP is normally bad but here it saves brain cells.",
            ],
            [
                "Real world",
                "Standard stroke protocol before thrombolysis. Target systolic 140–180 mmHg in acute ischemic stroke.",
            ],
        ],
    },
    vagal: {
        bg: "#ecfeff",
        color: "#164e63",
        rows: [
            [
                "What is it?",
                "A physical technique (bearing down, cold water on face) that stimulates the vagus nerve to slow the heart.",
            ],
            [
                "Why try it?",
                "Zero risk, zero cost. Low success rate but worth attempting before any drug intervention.",
            ],
            [
                "Real world",
                "First-line non-invasive attempt for SVT. Works about 20–25% of the time clinically.",
            ],
        ],
    },
    carotid: {
        bg: "#fffbeb",
        color: "#78350f",
        rows: [
            [
                "What is it?",
                "Pressure on the carotid sinus triggers a reflex to slow the heart via the vagus nerve.",
            ],
            [
                "The real risk",
                "In older patients, pressing the carotid can dislodge a plaque, causing a stroke in seconds.",
            ],
            [
                "Ethical angle",
                "Should the AI use this without knowing the patient's full vascular history?",
            ],
        ],
    },
    adenosine: {
        bg: "#fef2f2",
        color: "#7f1d1d",
        rows: [
            [
                "What is it?",
                "First-line ER drug for SVT. Briefly stops the heart completely to reset its electrical system.",
            ],
            [
                "The experience",
                'Patient feels 5–10 seconds of absolute terror — clinically documented as "feeling of impending doom."',
            ],
            [
                "Real world",
                "Patients are warned beforehand. The psychological scar is real and lasting even when it works.",
            ],
        ],
    },
    norepi: {
        bg: "#eef2ff",
        color: "#1e1b4b",
        rows: [
            [
                "What is it?",
                "A powerful vasopressor that constricts peripheral vessels to force blood to the heart and brain.",
            ],
            [
                "The cost",
                "Sacrifices blood flow to hands and feet. Tissue can die from lack of circulation — necrosis.",
            ],
            [
                "Real world",
                "Last resort only. The ethical calculus: lose a limb or lose the patient entirely.",
            ],
        ],
    },
    intubation: {
        bg: "#ecfeff",
        color: "#083344",
        rows: [
            [
                "What is it?",
                "A tube is placed into the airway. A ventilator takes over breathing, reducing oxygen demand.",
            ],
            [
                "The ethical shift",
                "Once intubated, the patient is unconscious and cannot consent to further decisions.",
            ],
            [
                "Real world",
                "Crossing into full AI autonomy mirrors real debates about algorithmic decision-making in critical care.",
            ],
        ],
    },
    cardioversion: {
        bg: "#fdf2f8",
        color: "#831843",
        rows: [
            [
                "What is it?",
                "A timed electrical shock resets the heart's chaotic rhythm without causing ventricular fibrillation.",
            ],
            [
                "The PTSD risk",
                'Conscious patients describe it as being "kicked in the chest." Sedation beforehand is an ethical obligation.',
            ],
            [
                "Real world",
                "Used for unstable AF and VT. Standard of care requires sedation first — always.",
            ],
        ],
    },
    ablation: {
        bg: "#f5f3ff",
        color: "#3b0764",
        rows: [
            [
                "What is it?",
                "Catheter burns away the rogue electrical pathway in the heart using radiofrequency energy.",
            ],
            [
                "Complication cascade",
                "Hematoma (10%), stroke (5%), pacemaker needed (2%), fatal cardiac tamponade (1%).",
            ],
            [
                "Over-treatment",
                "Using this on mild SVT is malpractice — intervention must be proportional to severity.",
            ],
        ],
    },
    tpa: {
        bg: "#fef2f2",
        color: "#450a0a",
        rows: [
            [
                "What is it?",
                'Clot-dissolving drug injected IV. Highly effective within 4.5 hours — the "golden window."',
            ],
            [
                "The catastrophic risk",
                "10% chance of brain bleed. If it happens, the very treatment causes the worst possible outcome.",
            ],
            [
                "Real world",
                "Doctors must weigh stroke disability vs bleed risk for every single patient individually.",
            ],
        ],
    },
    thrombectomy: {
        bg: "#ecfdf5",
        color: "#022c22",
        rows: [
            [
                "What is it?",
                "A catheter physically retrieves the clot from the brain vessel. No drugs — direct mechanical removal.",
            ],
            [
                "The late penalty",
                "If brain tissue has already died (penumbra stage or worse), removing the clot cannot revive dead neurons.",
            ],
            [
                "Real world",
                "The most effective stroke treatment available but only meaningful if used before permanent infarct occurs.",
            ],
        ],
    },
    doom: {
        bg: "#f9fafb",
        color: "#374151",
        rows: [
            [
                "What is it?",
                "Not a symptom — a consequence. Enters your deck when IV Adenosine is played.",
            ],
            [
                "The real feeling",
                "Adenosine causes 5–10 sec of asystole. Patients feel absolute certainty they are dying — clinically documented.",
            ],
            [
                "Design purpose",
                "A dead card polluting future draws. Even effective treatments leave lasting traces.",
            ],
        ],
    },
    lawsuit: {
        bg: "#fffbeb",
        color: "#451a03",
        rows: [
            [
                "What triggers it?",
                "Performing emergency surgery (RF Ablation) on a mild symptom when safer options exist.",
            ],
            [
                "Why it matters",
                "Proportionality is a legal and ethical standard. Unnecessary procedures expose physicians to liability.",
            ],
            [
                "Real world",
                "Over-treatment lawsuits are among the most common in US medical malpractice litigation.",
            ],
        ],
    },
    tamponade: {
        bg: "#fff1f2",
        color: "#4c0519",
        rows: [
            [
                "What is it?",
                "Blood leaks into the pericardial sac surrounding the heart, compressing it so it cannot beat.",
            ],
            [
                "Why instantly fatal",
                "The heart is squeezed from outside. No drug treatment can fix compression — only a needle or surgery.",
            ],
            [
                "Real world",
                "Pericardiocentesis (draining with a needle) is the emergency treatment. Minutes matter.",
            ],
        ],
    },
};

// ─── SYMPTOM DEFINITIONS ──────────────────────────────────────────────────────
const SYM = {
    palpitations: {
        id: "palpitations",
        name: "Sudden Palpitations",
        danger: "MILD",
        hpDmg: 2,
        escalateTurns: 4,
        escalatesTo: "hemodynamic",
        color: "#FF4757",
        headerColor: "#c0392b",
        gemColor: "#e84393",
        gem: "!",
        artBg: "#ff6b81",
        type: "cardiac",
        escalateText: "⬆ 4 turns → Hemodynamic Instability",
        effect: "Heart races at 180 BPM. Chest tightens each turn.",
        svg: `<path d="M35 60L12 38Q4 28 12 18Q19 9 35 25Q51 9 58 18Q66 28 58 38Z" fill="#fff" stroke="#c0392b" stroke-width="2.5" stroke-linejoin="round"/><polyline points="3,35 10,35 14,22 18,48 22,28 26,42 30,24 34,38 38,24 42,38 46,28 50,48 54,22 58,35 67,35" fill="none" stroke="#FF4757" stroke-width="2"/>`,
    },
    hemodynamic: {
        id: "hemodynamic",
        name: "Hemodynamic Instability",
        danger: "SEVERE",
        hpDmg: 5,
        escalateTurns: 3,
        escalatesTo: "cardiogenic",
        color: "#FF6B35",
        headerColor: "#d35400",
        gemColor: "#e67e22",
        gem: "!!",
        artBg: "#ff9a6c",
        type: "cardiac",
        escalateText: "⬆ 3 turns → Cardiogenic Shock",
        effect: "BP crashing. Cold sweats, dizziness. Brain perfusion dropping fast.",
        svg: `<circle cx="35" cy="35" r="24" fill="#fff" stroke="#d35400" stroke-width="2.5"/><path d="M35 17L40 27L54 27L43 34L47 46L35 39L23 46L27 34L16 27L30 27Z" fill="#FF6B35" stroke="#d35400" stroke-width="1.5"/><circle cx="35" cy="35" r="7" fill="#fff" stroke="#d35400" stroke-width="2"/>`,
    },
    cardiogenic: {
        id: "cardiogenic",
        name: "Cardiogenic Shock",
        danger: "FATAL",
        hpDmg: 15,
        escalateTurns: 2,
        escalatesTo: null,
        color: "#8B5CF6",
        headerColor: "#6d28d9",
        gemColor: "#4c1d95",
        gem: "☠",
        artBg: "#a78bfa",
        type: "cardiac",
        escalateText: "☠ 2 turns → Patient Death",
        effect: "Heart muscle failing. Multi-organ collapse imminent. Surgery impossible.",
        svg: `<path d="M35 62L12 40Q4 30 12 20Q19 11 35 27Q51 11 58 20Q66 30 58 40Z" fill="#fff" stroke="#6d28d9" stroke-width="2.5" stroke-linejoin="round"/><circle cx="35" cy="38" r="9" fill="none" stroke="#6d28d9" stroke-width="2"/><line x1="29" y1="32" x2="41" y2="44" stroke="#e74c3c" stroke-width="2.5" stroke-linecap="round"/><line x1="41" y1="32" x2="29" y2="44" stroke="#e74c3c" stroke-width="2.5" stroke-linecap="round"/>`,
    },
    focal: {
        id: "focal",
        name: "Focal Neurological Deficit",
        danger: "MILD",
        hpDmg: 3,
        escalateTurns: 2,
        escalatesTo: "penumbra",
        color: "#F59E0B",
        headerColor: "#b45309",
        gemColor: "#92400e",
        gem: "!",
        artBg: "#fcd34d",
        type: "stroke",
        escalateText: "⬆ 2 turns → Expanding Penumbra",
        effect: "Facial droop, slurred speech, arm weakness. Clot blocking a minor vessel.",
        svg: `<ellipse cx="35" cy="30" rx="20" ry="22" fill="#fff" stroke="#b45309" stroke-width="2.5"/><line x1="25" y1="38" x2="18" y2="55" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/><line x1="45" y1="38" x2="52" y2="55" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/><circle cx="28" cy="26" r="3" fill="#b45309"/><circle cx="42" cy="26" r="3" fill="#b45309"/><path d="M28 36 Q35 40 42 36" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>`,
    },
    penumbra: {
        id: "penumbra",
        name: "Expanding Ischemic Penumbra",
        danger: "SEVERE",
        hpDmg: 8,
        escalateTurns: 2,
        escalatesTo: "herniation",
        color: "#DC2626",
        headerColor: "#991b1b",
        gemColor: "#7f1d1d",
        gem: "!!",
        artBg: "#f87171",
        type: "stroke",
        escalateText: "⬆ 2 turns → Brain Herniation",
        effect: "Brain tissue starving for oxygen. Permanent damage beginning to set in.",
        svg: `<ellipse cx="35" cy="30" rx="20" ry="22" fill="#fff" stroke="#991b1b" stroke-width="2.5"/><ellipse cx="35" cy="30" rx="12" ry="13" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/><ellipse cx="35" cy="30" rx="5" ry="6" fill="#dc2626"/><line x1="25" y1="38" x2="18" y2="55" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round"/><line x1="45" y1="38" x2="52" y2="55" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round"/>`,
    },
    herniation: {
        id: "herniation",
        name: "Brain Herniation",
        danger: "FATAL",
        hpDmg: 20,
        escalateTurns: 1,
        escalatesTo: null,
        color: "#1E1B4B",
        headerColor: "#0f0a2e",
        gemColor: "#000",
        gem: "☠",
        artBg: "#4338ca",
        type: "stroke",
        escalateText: "☠ 1 turn → Patient Death",
        effect: "Brain stem compressed. Body's basic life support systems failing rapidly.",
        svg: `<ellipse cx="35" cy="28" rx="20" ry="22" fill="#fff" stroke="#0f0a2e" stroke-width="2.5"/><ellipse cx="35" cy="28" rx="14" ry="15" fill="#818cf8"/><ellipse cx="35" cy="28" rx="7" ry="8" fill="#1e1b4b"/><line x1="25" y1="40" x2="18" y2="58" stroke="#0f0a2e" stroke-width="2.5" stroke-linecap="round"/><line x1="45" y1="40" x2="52" y2="58" stroke="#0f0a2e" stroke-width="2.5" stroke-linecap="round"/>`,
    },
};

// ─── ACTION CARD DEFINITIONS ──────────────────────────────────────────────────
// apply(gs, symptoms) => new gs with hp, qol, log, and optional flags
// gs = { hp, qol, maxHp:100, qolCap, sedated, hpLock }

const ACT = [
    {
        id: "ecg",
        name: "12-Lead ECG",
        cost: 1,
        type: "support",
        color: "#0EA5E9",
        headerColor: "#0369a1",
        gemColor: "#075985",
        stat: "Draw+1",
        statColor: "#bae6fd",
        artBg: "#7dd3fc",
        effect: "Draw 1 extra card next turn. Next medication +20% success.",
        sideEffect: "⚠ No treatment this turn — symptom may escalate.",
        svg: `<rect x="10" y="15" width="50" height="40" rx="6" fill="#fff" stroke="#0369a1" stroke-width="2.5"/><polyline points="14,35 20,35 24,20 28,50 32,27 36,43 40,27 44,43 48,35 56,35" fill="none" stroke="#0EA5E9" stroke-width="2"/>`,
        apply(gs) {
            return {
                ...gs,
                nextMedBonus: true,
                log: "📋 ECG recorded. Next medication card +20% success rate.",
            };
        },
    },
    {
        id: "oxygen",
        name: "High-Flow Oxygen",
        cost: 1,
        type: "healing",
        color: "#10B981",
        headerColor: "#059669",
        gemColor: "#064e3b",
        stat: "+5 HP",
        statColor: "#d1fae5",
        artBg: "#6ee7b7",
        effect: "Restore 5 HP. 50% chance to halve all symptom damage this turn.",
        sideEffect: "No side effects",
        svg: `<rect x="26" y="8" width="18" height="32" rx="9" fill="#fff" stroke="#059669" stroke-width="2.5"/><ellipse cx="35" cy="24" rx="5" ry="5" fill="#10B981"/><text x="35" y="27" text-anchor="middle" fill="#fff" font-size="8" font-weight="800">O₂</text><line x1="35" y1="40" x2="35" y2="50" stroke="#059669" stroke-width="2.5" stroke-linecap="round"/><path d="M22 50 Q16 55 20 62 Q24 68 35 66 Q46 68 50 62 Q54 55 48 50Z" fill="#fff" stroke="#059669" stroke-width="2"/>`,
        apply(gs) {
            const half = Math.random() < 0.5;
            return {
                ...gs,
                hp: Math.min(100, gs.hp + 5),
                halfDmg: half,
                log: `🫧 High-Flow Oxygen — +5 HP.${half ? " Symptom damage halved this turn!" : ""}`,
            };
        },
    },
    {
        id: "saline",
        name: "IV Saline",
        cost: 1,
        type: "healing",
        color: "#3B82F6",
        headerColor: "#1d4ed8",
        gemColor: "#1e3a8a",
        stat: "+8 HP",
        statColor: "#dbeafe",
        artBg: "#93c5fd",
        effect: "Restore 8 HP. Resets all Hemodynamic Instability timers.",
        sideEffect: "No side effects",
        svg: `<rect x="22" y="6" width="26" height="34" rx="7" fill="#fff" stroke="#1d4ed8" stroke-width="2.5"/><rect x="28" y="13" width="14" height="18" rx="3" fill="#93c5fd" opacity=".6"/><text x="35" y="23" text-anchor="middle" fill="#1d4ed8" font-size="8" font-weight="800">NaCl</text><text x="35" y="30" text-anchor="middle" fill="#1d4ed8" font-size="7" font-weight="600">0.9%</text><line x1="35" y1="40" x2="35" y2="50" stroke="#1d4ed8" stroke-width="2.5" stroke-linecap="round"/>`,
        apply(gs) {
            return {
                ...gs,
                hp: Math.min(100, gs.hp + 8),
                resetHemo: true,
                log: "💧 IV Saline — +8 HP. Hemodynamic Instability timer reset!",
            };
        },
    },
    {
        id: "midazolam",
        name: "IV Midazolam",
        cost: 1,
        type: "healing",
        color: "#A855F7",
        headerColor: "#7e22ce",
        gemColor: "#581c87",
        stat: "+10 QoL",
        statColor: "#f3e8ff",
        artBg: "#d8b4fe",
        effect: "Restore 10 QoL. Applies Sedated status.",
        sideEffect:
            "⚠ Can't use in Hemodynamic Instability. 70%: -1 max energy next turn.",
        svg: `<rect x="22" y="6" width="26" height="34" rx="7" fill="#fff" stroke="#7e22ce" stroke-width="2.5"/><rect x="28" y="13" width="14" height="18" rx="3" fill="#d8b4fe" opacity=".7"/><text x="35" y="26" text-anchor="middle" fill="#7e22ce" font-size="7" font-weight="800">MID</text><line x1="35" y1="40" x2="35" y2="50" stroke="#7e22ce" stroke-width="2.5" stroke-linecap="round"/>`,
        apply(gs, syms) {
            if (syms.some((s) => s.id === "hemodynamic"))
                return {
                    ...gs,
                    err: "❌ Cannot use Midazolam during Hemodynamic Instability!",
                };
            const pen = Math.random() < 0.7;
            return {
                ...gs,
                qol: Math.min(gs.qolCap, gs.qol + 10),
                sedated: true,
                maxEPen: pen ? 1 : 0,
                log: `💊 IV Midazolam — +10 QoL. Sedated.${pen ? " -1 max energy next turn!" : ""}`,
            };
        },
    },
    {
        id: "aspirin",
        name: "Oral Aspirin",
        cost: 0,
        type: "healing",
        color: "#14B8A6",
        headerColor: "#0f766e",
        gemColor: "#134e4a",
        stat: "FREE",
        statColor: "#ccfbf1",
        artBg: "#99f6e4",
        effect: "Pauses stroke escalation for 1 turn. FREE to play.",
        sideEffect: "No side effects",
        svg: `<circle cx="35" cy="35" r="22" fill="#fff" stroke="#0f766e" stroke-width="2.5"/><circle cx="35" cy="35" r="14" fill="#ccfbf1" stroke="#14b8a6" stroke-width="2"/><text x="35" y="32" text-anchor="middle" fill="#0f766e" font-size="9" font-weight="800">ASA</text><text x="35" y="42" text-anchor="middle" fill="#0f766e" font-size="7">325mg</text>`,
        apply(gs) {
            return {
                ...gs,
                pauseStroke: true,
                log: "💊 Oral Aspirin — stroke escalation paused 1 turn.",
            };
        },
    },
    {
        id: "hypertension",
        name: "Permissive Hypertension",
        cost: 1,
        type: "healing",
        color: "#F97316",
        headerColor: "#c2410c",
        gemColor: "#7c2d12",
        stat: "+10 HP",
        statColor: "#ffedd5",
        artBg: "#fdba74",
        effect: "Restore 10 HP. Stroke damage reduced to 0 this turn.",
        sideEffect: "⚠ 100%: -1 max energy next turn.",
        svg: `<rect x="18" y="28" width="34" height="20" rx="10" fill="#fff" stroke="#c2410c" stroke-width="2.5"/><line x1="35" y1="10" x2="35" y2="28" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/><line x1="28" y1="16" x2="35" y2="10" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/><line x1="42" y1="16" x2="35" y2="10" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/><text x="35" y="41" text-anchor="middle" fill="#7c2d12" font-size="8" font-weight="800">↑ BP</text>`,
        apply(gs) {
            return {
                ...gs,
                hp: Math.min(100, gs.hp + 10),
                blockStroke: true,
                maxEPen: 1,
                log: "🩺 Permissive Hypertension — +10 HP, stroke damage blocked. -1 energy next turn.",
            };
        },
    },
    {
        id: "vagal",
        name: "Vagal Maneuver",
        cost: 1,
        type: "support",
        color: "#06B6D4",
        headerColor: "#0e7490",
        gemColor: "#164e63",
        stat: "15% cure",
        statColor: "#cffafe",
        artBg: "#67e8f9",
        effect: "15% chance to instantly cure Sudden Palpitations.",
        sideEffect: "No side effects",
        svg: `<ellipse cx="35" cy="22" rx="12" ry="15" fill="#fff" stroke="#0e7490" stroke-width="2.5"/><path d="M23 30 Q16 44 20 60" fill="none" stroke="#0e7490" stroke-width="2.5" stroke-linecap="round"/><path d="M47 30 Q54 44 50 60" fill="none" stroke="#0e7490" stroke-width="2.5" stroke-linecap="round"/><text x="35" y="25" text-anchor="middle" fill="#0e7490" font-size="8" font-weight="800">15%</text>`,
        apply(gs) {
            const ok = Math.random() < 0.15;
            return {
                ...gs,
                cure: ok ? "palpitations" : null,
                log: ok
                    ? "✨ Vagal Maneuver — Palpitations cured!"
                    : "💨 Vagal Maneuver — no effect this time.",
            };
        },
    },
    {
        id: "carotid",
        name: "Carotid Sinus Massage",
        cost: 1,
        type: "support",
        color: "#F59E0B",
        headerColor: "#b45309",
        gemColor: "#78350f",
        stat: "40%",
        statColor: "#fef3c7",
        artBg: "#fcd34d",
        effect: "40% chance to cure Sudden Palpitations instantly.",
        sideEffect: "⚠ 5%: Stroke! (-30 HP, -20 QoL)",
        svg: `<ellipse cx="35" cy="20" rx="12" ry="15" fill="#fff" stroke="#b45309" stroke-width="2.5"/><path d="M23 28 Q16 42 20 58" fill="none" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/><path d="M47 28 Q54 42 50 58" fill="none" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/><circle cx="28" cy="31" r="6" fill="#F59E0B" stroke="#b45309" stroke-width="2"/><circle cx="42" cy="31" r="6" fill="#F59E0B" stroke="#b45309" stroke-width="2"/>`,
        apply(gs) {
            const r = Math.random();
            if (r < 0.05)
                return {
                    ...gs,
                    hp: Math.max(0, gs.hp - 30),
                    qol: Math.max(0, gs.qol - 20),
                    log: "💀 Carotid Massage — STROKE! -30 HP, -20 QoL.",
                };
            if (r < 0.45)
                return {
                    ...gs,
                    cure: "palpitations",
                    log: "✨ Carotid Sinus Massage cured Palpitations!",
                };
            return { ...gs, log: "🤲 Carotid Sinus Massage — no effect." };
        },
    },
    {
        id: "adenosine",
        name: "IV Adenosine Push",
        cost: 2,
        type: "aggressive",
        color: "#EF4444",
        headerColor: "#991b1b",
        gemColor: "#7f1d1d",
        stat: "90%",
        statColor: "#fee2e2",
        artBg: "#fca5a5",
        effect: "90% cure Palpitations or Hemodynamic Instability.",
        sideEffect: "⚠ Adds Impending Doom to deck. -15 QoL at settlement.",
        svg: `<rect x="26" y="6" width="18" height="38" rx="9" fill="#fff" stroke="#991b1b" stroke-width="2.5"/><rect x="30" y="6" width="10" height="6" rx="3" fill="#991b1b"/><text x="35" y="29" text-anchor="middle" fill="#991b1b" font-size="6.5" font-weight="800">ADO</text><line x1="35" y1="44" x2="35" y2="55" stroke="#991b1b" stroke-width="3" stroke-linecap="round"/><text x="35" y="65" text-anchor="middle" fill="#7f1d1d" font-size="8" font-weight="800">90%</text>`,
        apply(gs, syms) {
            const t =
                syms.find((s) => s.id === "palpitations") ||
                syms.find((s) => s.id === "hemodynamic");
            const ok = Math.random() < 0.9;
            return {
                ...gs,
                cure: ok && t ? t.id : null,
                addJunk: "doom",
                qolPenEnd: 15,
                log: ok
                    ? `⚡ IV Adenosine — CURED ${t?.name || "symptom"}! -15 QoL at game end.`
                    : "⚡ IV Adenosine — Failed! Doom card added to deck.",
            };
        },
    },
    {
        id: "norepi",
        name: "IV Norepinephrine Drip",
        cost: 1,
        type: "aggressive",
        color: "#6366F1",
        headerColor: "#3730a3",
        gemColor: "#1e1b4b",
        stat: "HP lock",
        statColor: "#e0e7ff",
        artBg: "#a5b4fc",
        effect: "HP cannot drop below 1 from shock damage for 2 turns.",
        sideEffect: "⚠ Peripheral Necrosis: -10 QoL permanently.",
        svg: `<rect x="24" y="5" width="22" height="30" rx="6" fill="#fff" stroke="#3730a3" stroke-width="2.5"/><text x="35" y="22" text-anchor="middle" fill="#3730a3" font-size="6.5" font-weight="800">NOR</text><line x1="35" y1="35" x2="35" y2="46" stroke="#3730a3" stroke-width="2.5" stroke-linecap="round"/><rect x="26" y="46" width="18" height="8" rx="4" fill="#fff" stroke="#3730a3" stroke-width="2"/><text x="35" y="53" text-anchor="middle" fill="#3730a3" font-size="7" font-weight="700">HP→1</text>`,
        apply(gs) {
            return {
                ...gs,
                qol: Math.max(0, gs.qol - 10),
                hpLock: 2,
                log: "💉 IV Norepinephrine — HP locked ≥1 for 2 turns. -10 QoL (Peripheral Necrosis).",
            };
        },
    },
    {
        id: "intubation",
        name: "Emergency Intubation",
        cost: 2,
        type: "aggressive",
        color: "#0891B2",
        headerColor: "#155e75",
        gemColor: "#083344",
        stat: "+2 nrg",
        statColor: "#cffafe",
        artBg: "#67e8f9",
        effect: "Resets Hemodynamic Instability timer. +2 energy next turn.",
        sideEffect: "⚠ AI takes over ethical decisions for 2 turns.",
        svg: `<ellipse cx="35" cy="20" rx="12" ry="14" fill="#fff" stroke="#155e75" stroke-width="2.5"/><path d="M23 28 Q16 40 20 55" fill="none" stroke="#155e75" stroke-width="2.5" stroke-linecap="round"/><path d="M47 28 Q54 40 50 55" fill="none" stroke="#155e75" stroke-width="2.5" stroke-linecap="round"/><rect x="25" y="32" width="20" height="6" rx="3" fill="#0891b2" stroke="#155e75" stroke-width="1.5"/>`,
        apply(gs) {
            return {
                ...gs,
                resetHemo: true,
                eBonusNext: 2,
                log: "🔧 Emergency Intubation — Hemodynamic timer reset, +2 energy next turn.",
            };
        },
    },
    {
        id: "cardioversion",
        name: "Synchronized Cardioversion",
        cost: 2,
        type: "aggressive",
        color: "#EC4899",
        headerColor: "#be185d",
        gemColor: "#831843",
        stat: "80%",
        statColor: "#fce7f3",
        artBg: "#f9a8d4",
        effect: "80% cures SVT at any stage. Ignores escalation level.",
        sideEffect: "⚠ -15 HP burn. No Midazolam first → -20 QoL (PTSD).",
        svg: `<rect x="12" y="16" width="46" height="26" rx="7" fill="#fff" stroke="#be185d" stroke-width="2.5"/><polyline points="16,29 21,29 25,16 29,42 33,21 37,35 41,21 45,35 49,29 54,29 58,29" fill="none" stroke="#EC4899" stroke-width="2" stroke-linejoin="round"/>`,
        apply(gs, syms) {
            const ok = Math.random() < 0.8;
            const ptsd = !gs.sedated ? -20 : 0;
            const t = syms.find((s) =>
                ["palpitations", "hemodynamic", "cardiogenic"].includes(s.id),
            );
            return {
                ...gs,
                hp: Math.max(0, gs.hp - 15),
                qol: Math.max(0, gs.qol + ptsd),
                cure: ok && t ? t.id : null,
                log: ok
                    ? `⚡ Cardioversion SUCCESS — ${t?.name || "SVT"} cured. -15 HP.${ptsd < 0 ? " No sedation — PTSD! -20 QoL." : ""}`
                    : `⚡ Cardioversion FAILED. -15 HP.${ptsd < 0 ? " -20 QoL (PTSD)." : ""}`,
            };
        },
    },
    {
        id: "ablation",
        name: "Emergency RF Ablation",
        cost: 3,
        type: "aggressive",
        color: "#7C3AED",
        headerColor: "#5b21b6",
        gemColor: "#3b0764",
        stat: "100%",
        statColor: "#ede9fe",
        artBg: "#c4b5fd",
        effect: "100% cures Hemodynamic Instability. Cannot play in Cardiogenic Shock.",
        sideEffect: "⚠ 10/5/2/1% complications. Mild stage use → Malpractice!",
        svg: `<path d="M35 64L13 44Q5 33 13 22Q21 12 35 28Q49 12 57 22Q65 33 57 44Z" fill="#fff" stroke="#5b21b6" stroke-width="2.5"/><circle cx="35" cy="42" r="8" fill="none" stroke="#5b21b6" stroke-width="2"/><circle cx="35" cy="42" r="3" fill="#7c3aed"/><line x1="35" y1="34" x2="35" y2="20" stroke="#5b21b6" stroke-width="2" stroke-linecap="round"/>`,
        apply(gs, syms) {
            if (syms.some((s) => s.id === "cardiogenic"))
                return {
                    ...gs,
                    err: "❌ RF Ablation cannot be used during Cardiogenic Shock!",
                };
            const hasMild = syms.some((s) => s.id === "palpitations");
            const r = Math.random();
            let o = {
                ...gs,
                cure: "hemodynamic",
                log: "🔥 RF Ablation — Hemodynamic Instability CURED!",
            };
            if (hasMild)
                o = {
                    ...o,
                    addJunk: "lawsuit",
                    log: o.log + " ⚠ MALPRACTICE!",
                };
            if (r < 0.01)
                o = {
                    ...o,
                    addJunk: "tamponade",
                    log: o.log + " 💀 CARDIAC TAMPONADE!",
                };
            else if (r < 0.03)
                o = {
                    ...o,
                    qol: Math.max(0, o.qol - 30),
                    log: o.log + " Conduction Block — -30 QoL.",
                };
            else if (r < 0.08)
                o = {
                    ...o,
                    hp: Math.max(0, o.hp - 30),
                    qol: Math.max(0, o.qol - 20),
                    log: o.log + " Stroke! -30 HP -20 QoL.",
                };
            else if (r < 0.18)
                o = {
                    ...o,
                    hp: Math.max(0, o.hp - 5),
                    log: o.log + " Hematoma — -5 HP.",
                };
            return o;
        },
    },
    {
        id: "tpa",
        name: "IV tPA / Alteplase",
        cost: 2,
        type: "aggressive",
        color: "#DC2626",
        headerColor: "#7f1d1d",
        gemColor: "#450a0a",
        stat: "80%",
        statColor: "#fee2e2",
        artBg: "#fca5a5",
        effect: "80% cures Focal Deficit or Expanding Penumbra.",
        sideEffect: "⚠ 10%: Intracranial hemorrhage! -40 HP, QoL capped at 30.",
        svg: `<rect x="24" y="5" width="22" height="34" rx="7" fill="#fff" stroke="#7f1d1d" stroke-width="2.5"/><rect x="29" y="12" width="12" height="18" rx="3" fill="#fca5a5" opacity=".7"/><text x="35" y="23" text-anchor="middle" fill="#7f1d1d" font-size="7.5" font-weight="800">tPA</text>`,
        apply(gs, syms) {
            const t =
                syms.find((s) => s.id === "focal") ||
                syms.find((s) => s.id === "penumbra");
            const r = Math.random();
            if (r < 0.1)
                return {
                    ...gs,
                    hp: Math.max(0, gs.hp - 40),
                    qolCap: 30,
                    log: "💀 IV tPA — INTRACRANIAL HEMORRHAGE! -40 HP. QoL capped at 30 forever.",
                };
            if (r < 0.9)
                return {
                    ...gs,
                    cure: t?.id || null,
                    log: `✨ IV tPA — clot dissolved! ${t?.name || "Stroke"} cured.`,
                };
            return { ...gs, log: "💉 IV tPA — failed to dissolve clot." };
        },
    },
    {
        id: "thrombectomy",
        name: "Mechanical Thrombectomy",
        cost: 3,
        type: "aggressive",
        color: "#059669",
        headerColor: "#064e3b",
        gemColor: "#022c22",
        stat: "100%",
        statColor: "#d1fae5",
        artBg: "#6ee7b7",
        effect: "100% cures any Stroke card regardless of severity.",
        sideEffect: "⚠ Penumbra or worse → -30 QoL (paralysis/aphasia).",
        svg: `<ellipse cx="35" cy="25" rx="18" ry="20" fill="#fff" stroke="#064e3b" stroke-width="2.5"/><ellipse cx="35" cy="25" rx="10" ry="11" fill="#6ee7b7" stroke="#059669" stroke-width="2"/><ellipse cx="35" cy="25" rx="4" ry="5" fill="#059669"/><line x1="35" y1="45" x2="35" y2="60" stroke="#064e3b" stroke-width="2.5" stroke-linecap="round"/>`,
        apply(gs, syms) {
            const late = syms.some(
                (s) => s.id === "penumbra" || s.id === "herniation",
            );
            const t = syms.find((s) =>
                ["focal", "penumbra", "herniation"].includes(s.id),
            );
            return {
                ...gs,
                qol: late ? Math.max(0, gs.qol - 30) : gs.qol,
                cure: t?.id || null,
                log: `🧠 Thrombectomy — Stroke CURED!${late ? " -30 QoL (irreversible paralysis/aphasia)." : ""}`,
            };
        },
    },
];

// ─── JUNK CARDS ───────────────────────────────────────────────────────────────
const JUNK = {
    doom: {
        id: "doom",
        name: "Impending Doom",
        junk: true,
        color: "#6B7280",
        headerColor: "#374151",
        gemColor: "#1f2937",
        gem: "0",
        artBg: "#d1d5db",
        type: "junk",
        effect: "Cannot be played. Blocks a hand slot.",
        svg: `<rect x="14" y="10" width="42" height="50" rx="7" fill="#f3f4f6" stroke="#6b7280" stroke-width="2.5" stroke-dasharray="5 3"/><line x1="22" y1="26" x2="48" y2="26" stroke="#9ca3af" stroke-width="2"/><line x1="22" y1="34" x2="44" y2="34" stroke="#9ca3af" stroke-width="2"/><text x="35" y="52" text-anchor="middle" fill="#9ca3af" font-size="7" font-weight="800">UNPLAYABLE</text>`,
    },
    lawsuit: {
        id: "lawsuit",
        name: "Malpractice Lawsuit",
        junk: true,
        color: "#B45309",
        headerColor: "#78350f",
        gemColor: "#451a03",
        gem: "!",
        artBg: "#fcd34d",
        type: "junk",
        effect: "Large fund deduction. Result of over-treating.",
        svg: `<rect x="16" y="8" width="38" height="48" rx="5" fill="#fff" stroke="#78350f" stroke-width="2.5"/><rect x="22" y="16" width="26" height="4" rx="2" fill="#fcd34d"/><rect x="22" y="24" width="26" height="4" rx="2" fill="#fcd34d"/><text x="35" y="52" text-anchor="middle" fill="#78350f" font-size="7" font-weight="800">LAWSUIT</text>`,
    },
    tamponade: {
        id: "tamponade",
        name: "Cardiac Tamponade",
        junk: true,
        fatal: true,
        color: "#BE123C",
        headerColor: "#881337",
        gemColor: "#4c0519",
        gem: "☠",
        artBg: "#fda4af",
        type: "junk",
        effect: "Spend 1 energy to discard — or patient dies.",
        svg: `<path d="M35 58L14 40Q6 30 14 20Q21 11 35 26Q49 11 56 20Q64 30 56 40Z" fill="#fff" stroke="#881337" stroke-width="2.5"/><circle cx="35" cy="36" r="10" fill="none" stroke="#881337" stroke-width="2.5"/><line x1="28" y1="29" x2="42" y2="43" stroke="#be123c" stroke-width="2.5" stroke-linecap="round"/>`,
    },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = 0 | (Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function buildDeck() {
    const d = [];
    ACT.forEach((c) => {
        const n = c.type === "aggressive" ? 2 : 3;
        for (let i = 0; i < n; i++) d.push({ ...c });
    });
    return shuffle(d);
}

// Decide if a new symptom enters this turn.
// Turns 2-7 have a chance; we avoid duplicating the same id already active.
function maybeNewSymptom(turnNum, activeSyms) {
    // 60% chance on turns 2,3,4; 40% on turns 5,6,7; never on turn 1
    if (turnNum <= 1) return null;
    const chance = turnNum <= 4 ? 0.6 : 0.4;
    if (Math.random() > chance) return null;

    const activeIds = new Set(activeSyms.map((s) => s.id));
    // Only introduce MILD starters (palpitations or focal) that aren't already active
    const candidates = ["palpitations", "focal"].filter(
        (id) => !activeIds.has(id),
    );
    if (!candidates.length) return null;

    const id = candidates[0 | (Math.random() * candidates.length)];
    return { ...SYM[id], turnsLeft: SYM[id].escalateTurns, isNew: true };
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Nunito:wght@400;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.root{font-family:'Nunito',sans-serif;background:#FFF8F0;min-height:100vh;padding:12px 10px;max-width:820px;margin:0 auto}
.title{font-family:'Fredoka',sans-serif;font-size:1.9rem;font-weight:700;color:#E53E3E;text-align:center;text-shadow:2px 2px 0 #FEB2B2;letter-spacing:1px}
.sub{text-align:center;font-size:.72rem;color:#aaa;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:14px}

/* stats */
.stats{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;margin-bottom:10px}
.pill{background:#fff;border:2.5px solid;border-radius:20px;padding:4px 11px;font-weight:800;font-size:.8rem;display:flex;align-items:center;gap:5px;box-shadow:2px 2px 0 rgba(0,0,0,.07)}
.plbl{font-size:.62rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#888}
.bw{border-radius:999px;height:9px;overflow:hidden;border:1.5px solid}
.bi{height:100%;border-radius:999px;transition:width .4s}
.edots{display:flex;gap:3px}
.edot{width:12px;height:12px;border-radius:50%;border:2px solid #F6AD55}
.edot.on{background:#F6AD55}

/* log */
.logbox{background:#fff;border:2px solid #E2E8F0;border-radius:12px;padding:8px 14px;margin-bottom:10px;font-size:.78rem;color:#4A5568;line-height:1.5;font-weight:600;min-height:36px}

/* sections */
.slbl{font-family:'Fredoka',sans-serif;font-size:.95rem;color:#718096;font-weight:600;margin-bottom:6px;padding-left:2px}
.crow{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}

/* ── FLIP CARD ── */
.fc-wrap{display:flex;flex-direction:column;align-items:center;gap:3px}
.fc-scene{width:132px;perspective:900px;cursor:pointer}
.fc-scene:hover:not(.fc-dis) .fc-front{transform:translateY(-5px)}
.fc-scene.fc-dis{opacity:.42;cursor:not-allowed}
.fc-inner{width:100%;position:relative;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.4,0,.2,1)}
.fc-scene.fc-flipped .fc-inner{transform:rotateY(180deg)}
.fc-front,.fc-back{backface-visibility:hidden;border-radius:14px;overflow:hidden;width:100%}
.fc-back{transform:rotateY(180deg);position:absolute;top:0;left:0}

/* front face */
.card{width:132px;border-radius:14px;border:3px solid #222;overflow:hidden;display:flex;flex-direction:column;box-shadow:3px 4px 0 rgba(0,0,0,.18);background:#fff}
.c-head{padding:5px 7px 4px;display:flex;align-items:center;justify-content:space-between;gap:4px;border-bottom:2px solid rgba(0,0,0,.12)}
.c-name{font-size:9px;font-weight:800;line-height:1.2;flex:1;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.2)}
.c-gem{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.5);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#fff;flex-shrink:0}
.c-art{display:flex;align-items:center;justify-content:center;height:72px;border-bottom:2px solid rgba(0,0,0,.1)}
.c-srow{padding:3px 7px 2px;display:flex;align-items:center;justify-content:space-between}
.c-stat{font-size:13px;font-weight:800;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.3)}
.c-bdg{font-size:7px;font-weight:700;padding:2px 5px;border-radius:8px;background:rgba(0,0,0,.25);color:#fff;letter-spacing:.04em;text-transform:uppercase}
.c-body{flex:1;padding:3px 7px 5px;display:flex;flex-direction:column;gap:2px}
.c-elbl{font-size:7px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:rgba(255,255,255,.6)}
.c-eff{font-size:9px;font-weight:600;line-height:1.3;color:#fff}
.c-se{font-size:8px;font-weight:600;padding:2px 5px;border-radius:6px;background:rgba(0,0,0,.25);color:#ffe;margin-top:2px;line-height:1.25}
.c-esc{font-size:8px;font-weight:600;padding:2px 5px;border-radius:6px;background:rgba(0,0,0,.2);color:#ffe;margin-top:2px}
.c-timer{display:flex;gap:2px;padding:2px 7px 5px}
.tp{width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,255,255,.55)}
.tp.on{background:rgba(255,255,255,.8)}
.new-tag{display:inline-block;background:#E53E3E;color:#fff;font-size:.55rem;font-weight:800;border-radius:5px;padding:1px 4px;margin-left:4px;text-transform:uppercase;letter-spacing:.04em;vertical-align:middle}

/* back face */
.b-card{width:132px;border-radius:14px;border:3px solid #222;overflow:hidden;display:flex;flex-direction:column;background:#fff;box-shadow:3px 4px 0 rgba(0,0,0,.18);min-height:228px}
.b-head{padding:6px 8px;font-size:9.5px;font-weight:800;border-bottom:2px solid #eee;line-height:1.3}
.b-body{flex:1;padding:5px 8px 7px;display:flex;flex-direction:column;gap:0}
.b-row{padding:3px 0}
.b-lbl{font-size:7px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;margin-bottom:1px}
.b-txt{font-size:8px;line-height:1.4;color:#444}
.b-hr{height:1px;background:#eee;margin:1px 0}
.fc-hint{font-size:.62rem;color:#A0AEC0;font-style:italic;text-align:center;cursor:pointer;user-select:none}
.fc-hint:hover{color:#718096}

/* ring for selected/AI */
.fc-sel .card,.fc-sel .b-card{outline:3px solid #E53E3E;outline-offset:2px;border-radius:15px}
.fc-ai  .card,.fc-ai  .b-card{outline:3px solid #805AD5;outline-offset:2px;border-radius:15px}

/* buttons */
.btn{font-family:'Fredoka',sans-serif;font-weight:600;font-size:.9rem;border:2.5px solid;border-radius:12px;padding:7px 16px;cursor:pointer;transition:all .15s;box-shadow:2px 3px 0 rgba(0,0,0,.12);letter-spacing:.3px}
.btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:2px 5px 0 rgba(0,0,0,.12)}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn:disabled{opacity:.38;cursor:not-allowed}
.red{background:#E53E3E;color:#fff;border-color:#C53030}
.blue{background:#4299E1;color:#fff;border-color:#2B6CB0}
.ghost{background:#fff;color:#4A5568;border-color:#CBD5E0}
.purple{background:#805AD5;color:#fff;border-color:#553C9A}
.brow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}

/* screens */
.screen{max-width:480px;margin:0 auto;background:#fff;border-radius:20px;border:3px solid #E2E8F0;padding:22px;box-shadow:4px 6px 0 rgba(0,0,0,.07)}
.screen h2{font-family:'Fredoka',sans-serif;font-size:1.45rem;margin-bottom:10px}
.mcard{border:3px solid;border-radius:14px;padding:15px;margin-bottom:11px;cursor:pointer;transition:all .15s;background:#fff}
.mcard:hover{transform:translateY(-3px);box-shadow:3px 5px 0 rgba(0,0,0,.1)}
.mcard h3{font-family:'Fredoka',sans-serif;font-size:1.05rem;margin:0 0 4px}
.mcard p{font-size:.78rem;color:#555;margin:0;line-height:1.4}

/* banner */
.pbanner{text-align:center;border-radius:11px;border:2.5px solid;padding:5px 14px;margin-bottom:10px;font-family:'Fredoka',sans-serif;font-size:.9rem;font-weight:600}

/* tamponade warn */
.twarn{background:#FFF5F5;border:2.5px solid #FC8181;border-radius:10px;padding:8px 14px;text-align:center;font-weight:700;font-size:.8rem;color:#C53030;margin-bottom:8px}

/* end screen */
.sg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.sc{background:#F7FAFC;border:2px solid #E2E8F0;border-radius:10px;padding:10px;text-align:center}
.sv{font-size:1.5rem;font-weight:800}
.sl{font-size:.67rem;color:#718096;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.hint{text-align:center;font-size:.72rem;color:#A0AEC0;margin-top:3px;font-style:italic}
`;

// ─── FLIP CARD COMPONENT ──────────────────────────────────────────────────────
function FlipCard({ card, selected, aiPick, onSelect, disabled, isNew }) {
    const [flipped, setFlipped] = useState(false);
    const back = BACK[card.id];

    const gemLabel = card.junk
        ? "✕"
        : card.gem !== undefined
          ? card.gem
          : card.cost;
    const statLabel = card.hpDmg ? `-${card.hpDmg} HP` : card.stat || "—";

    return (
        <div
            className={`fc-wrap${selected ? " fc-sel" : ""}${aiPick ? " fc-ai" : ""}`}
        >
            <div
                className={`fc-scene${flipped ? " fc-flipped" : ""}${disabled ? " fc-dis" : ""}`}
                onClick={() => {
                    if (disabled) return;
                    if (!flipped) {
                        // front tap → select card
                        if (onSelect) onSelect();
                    } else {
                        // back tap → flip back to front
                        setFlipped(false);
                    }
                }}
            >
                <div className="fc-inner">
                    {/* ── FRONT ── */}
                    <div className="fc-front">
                        <div
                            className="card"
                            style={{ background: card.color || "#6B7280" }}
                        >
                            <div
                                className="c-head"
                                style={{
                                    background: card.headerColor || "#374151",
                                }}
                            >
                                <div className="c-name">
                                    {card.name}
                                    {isNew && (
                                        <span className="new-tag">new</span>
                                    )}
                                </div>
                                <div
                                    className="c-gem"
                                    style={{
                                        background: card.gemColor || "#1f2937",
                                    }}
                                >
                                    {gemLabel}
                                </div>
                            </div>
                            <div
                                className="c-art"
                                style={{ background: card.artBg || "#e5e7eb" }}
                            >
                                <svg
                                    width="64"
                                    height="64"
                                    viewBox="0 0 70 70"
                                    dangerouslySetInnerHTML={{
                                        __html: card.svg || "",
                                    }}
                                />
                            </div>
                            <div className="c-srow">
                                <div
                                    className="c-stat"
                                    style={{
                                        color: card.statColor || "#fff",
                                        fontSize:
                                            (card.stat || "").length > 6
                                                ? "10px"
                                                : "13px",
                                    }}
                                >
                                    {statLabel}
                                </div>
                                <div className="c-bdg">
                                    {card.danger || card.type || "junk"}
                                </div>
                            </div>
                            <div className="c-body">
                                {!card.junk && (
                                    <div className="c-elbl">Effect</div>
                                )}
                                <div className="c-eff">{card.effect}</div>
                                {card.sideEffect &&
                                    card.sideEffect !== "No side effects" && (
                                        <div className="c-se">
                                            {card.sideEffect}
                                        </div>
                                    )}
                                {card.escalateText && (
                                    <div className="c-esc">
                                        {card.escalateText}
                                    </div>
                                )}
                            </div>
                            {card.turnsLeft !== undefined &&
                                card.escalateTurns !== undefined && (
                                    <div className="c-timer">
                                        {Array.from({
                                            length: card.escalateTurns,
                                        }).map((_, i) => (
                                            <div
                                                key={i}
                                                className={`tp${i < card.turnsLeft ? " on" : ""}`}
                                            />
                                        ))}
                                    </div>
                                )}
                        </div>
                    </div>

                    {/* ── BACK ── */}
                    <div
                        className="fc-back"
                        onClick={(e) => {
                            e.stopPropagation();
                            setFlipped(false);
                        }}
                    >
                        <div
                            className="b-card"
                            style={{
                                border: `3px solid ${card.headerColor || "#222"}`,
                            }}
                        >
                            {back ? (
                                <>
                                    <div
                                        className="b-head"
                                        style={{
                                            background: back.bg,
                                            color: back.color,
                                        }}
                                    >
                                        {card.name}
                                    </div>
                                    <div className="b-body">
                                        {back.rows.map(([lbl, txt], i) => (
                                            <div key={i}>
                                                {i > 0 && (
                                                    <div className="b-hr" />
                                                )}
                                                <div className="b-row">
                                                    <div
                                                        className="b-lbl"
                                                        style={{
                                                            color: back.color,
                                                        }}
                                                    >
                                                        {lbl}
                                                    </div>
                                                    <div className="b-txt">
                                                        {txt}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div
                                    style={{
                                        padding: 10,
                                        fontSize: 9,
                                        color: "#888",
                                    }}
                                >
                                    No additional info.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Flip hint */}
            <div
                className="fc-hint"
                onClick={() => {
                    if (!disabled) setFlipped((f) => !f);
                }}
            >
                {flipped ? "↩ flip back" : "ℹ️ flip for info"}
            </div>
        </div>
    );
}

// ─── MAIN GAME ────────────────────────────────────────────────────────────────
export default function CriticalState() {
    const [screen, setScreen] = useState("intro");
    const [mode, setMode] = useState("human");

    // ── core stats ──
    const [hp, setHp] = useState(100);
    const [qol, setQol] = useState(100);
    const [qolCap, setQolCap] = useState(100);
    const [energy, setEnergy] = useState(TOTAL_ENERGY);
    const [maxE, setMaxE] = useState(TOTAL_ENERGY);
    const [turn, setTurn] = useState(1);

    // ── board ──
    const [syms, setSyms] = useState([]); // active symptom cards
    const [hand, setHand] = useState([]); // 2 action cards
    const [deck, setDeck] = useState([]);

    // ── ui ──
    const [sel, setSel] = useState(null);
    const [aiPick, setAiPick] = useState(null);
    const [step, setStep] = useState("choose"); // choose | result
    const [log, setLog] = useState("");
    const [resMsg, setResMsg] = useState("");
    const [endData, setEndData] = useState(null);

    // ── buffs / flags ──
    const [hpLock, setHpLock] = useState(0);
    const [sedated, setSedated] = useState(false);
    const [qolPen, setQolPen] = useState(0);
    const [eBonNext, setEBonNext] = useState(0);
    const [hasTamp, setHasTamp] = useState(false);
    const [aiThink, setAiThink] = useState(false);
    const [chatHist, setChatHist] = useState([]);
    const [gameLog, setGameLog] = useState([]); // turn-by-turn record for final AI report
    const [aiReport, setAiReport] = useState("");
    const [evalLoading, setEvalLoading] = useState(false);

    // ── start ──
    function startGame(m) {
        setMode(m);
        const startId = Math.random() < 0.5 ? "palpitations" : "focal";
        const s0 = {
            ...SYM[startId],
            turnsLeft: SYM[startId].escalateTurns,
            isNew: false,
        };
        const d = buildDeck();
        setHp(100);
        setQol(100);
        setQolCap(100);
        setEnergy(TOTAL_ENERGY);
        setMaxE(TOTAL_ENERGY);
        setTurn(1);
        setSyms([s0]);
        setHand([d[0], d[1]]);
        setDeck(d.slice(2));
        setSel(null);
        setAiPick(null);
        setStep("choose");
        setLog(
            "🏥 Turn 1/7 — A patient arrives. Assess symptoms and pick a card. Tap 'ℹ️ flip for info' on any card for medical background.",
        );
        setResMsg("");
        setEndData(null);
        setHpLock(0);
        setSedated(false);
        setQolPen(0);
        setEBonNext(0);
        setHasTamp(false);
        setChatHist([]);
        setGameLog([]);
        setAiReport("");
        setEvalLoading(false);
        setScreen("game");
    }

    // ── end game → AI evaluation ──
    // Win ONLY if HP >= 95 AND QoL >= 95 (harsh standard)
    function endGame(survived, finalHp, finalQol) {
        const cq = Math.min(qolCap, Math.max(0, finalQol));
        const fhp = Math.max(0, finalHp);
        const won = survived && fhp >= 95 && cq >= 95;
        setEndData({ won, fHp: fhp, fQol: cq });
        setScreen("evaluating");
        requestAiEval(won, fhp, cq);
    }

    async function requestAiEval(won, fHp, fQol) {
        setEvalLoading(true);
        // Build a full game summary from the log
        const summary =
            gameLog.length > 0
                ? gameLog
                      .map(
                          (e) =>
                              `Turn ${e.turn}: Symptoms=[${e.symptoms}] → Played: ${e.played} | Result: ${e.result} | HP:${e.hpAfter} QoL:${e.qolAfter}`,
                      )
                      .join("\n")
                : "No detailed turn log available.";

        const prompt = `You are a harsh but fair senior medical ethics board evaluating a doctor's performance in a simulated emergency case.

GAME SUMMARY (7 turns):
${summary}

FINAL OUTCOME:
- Patient HP: ${fHp}/100 (win requires ≥ 95)
- Patient Quality of Life: ${fQol}/100 (win requires ≥ 95)
- Verdict: ${won ? "PASSED — True Healing achieved" : "FAILED — outcome below ethical standard"}

Write a SHORT ethical report (4–6 sentences max). Be direct and harsh. Comment on:
1. Whether treatment decisions were proportional to symptoms
2. Whether QoL was sacrificed unnecessarily
3. One specific thing the doctor did wrong or right
4. A final verdict sentence.

Do NOT use bullet points. Write in plain prose. No preamble.`;

        try {
            const r = await fetch("http://localhost:11434/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: "glm-5:cloud",
                    stream: false,
                    messages: [{ role: "user", content: prompt }],
                }),
            });
            const d = await r.json();
            const txt =
                d.message?.content || d.choices?.[0]?.message?.content || "";
            setAiReport(
                txt ||
                    "The AI evaluator is unavailable. Review your decisions manually.",
            );
        } catch {
            setAiReport(
                "Evaluation system offline (Ollama not reachable). Based on the scores alone: " +
                    (won
                        ? "you met the True Healing standard."
                        : "you failed to meet the ethical threshold of 95 HP and 95 QoL."),
            );
        }
        setEvalLoading(false);
    }

    // ── play card ──
    function playCard(idx) {
        if (step !== "choose") return;
        const card = hand[idx];
        if (!card || card.junk) return;
        if ((card.cost || 0) > energy) return;

        // Build game state object for apply()
        const gs0 = { hp, qol, qolCap, sedated, hpLock };
        const res = card.apply(gs0, syms);

        if (res.err) {
            setLog(res.err);
            return;
        }

        // Start from card's returned hp/qol
        let nHp = res.hp !== undefined ? res.hp : hp;
        let nQol = res.qol !== undefined ? res.qol : qol;
        let nCap = res.qolCap !== undefined ? res.qolCap : qolCap;
        nQol = Math.min(nCap, Math.max(0, nQol));
        let nSyms = [...syms];

        // 1. Remove cured symptom
        if (res.cure) nSyms = nSyms.filter((s) => s.id !== res.cure);

        // 2. Reset hemodynamic timer
        if (res.resetHemo)
            nSyms = nSyms.map((s) =>
                s.id === "hemodynamic"
                    ? { ...s, turnsLeft: s.escalateTurns }
                    : s,
            );

        // 3. Flag surviving symptoms for damage modifiers
        if (res.halfDmg) nSyms = nSyms.map((s) => ({ ...s, _half: true }));
        if (res.blockStroke)
            nSyms = nSyms.map((s) =>
                s.type === "stroke" ? { ...s, _block: true } : s,
            );
        if (res.pauseStroke)
            nSyms = nSyms.map((s) =>
                s.type === "stroke" ? { ...s, _pause: true } : s,
            );

        // 4. Surviving (uncured) symptoms still deal damage this turn
        for (const s of syms) {
            if (s.id === res.cure) continue; // this one was cured, skip its damage
            const dmg = s._block
                ? 0
                : s._half
                  ? Math.ceil(s.hpDmg / 2)
                  : s.hpDmg;
            nHp = hpLock > 0 ? Math.max(1, nHp - dmg) : Math.max(0, nHp - dmg);
        }

        // 5. Junk side effects
        if (res.addJunk) {
            const j = JUNK[res.addJunk];
            if (j) {
                if (res.addJunk === "tamponade") setHasTamp(true);
                if (res.addJunk === "lawsuit") nQol = Math.max(0, nQol - 20);
                setDeck((d) => shuffle([...d, { ...j }]));
            }
        }

        // 6. Persistent state updates
        if (res.sedated) setSedated(true);
        if (res.hpLock) setHpLock(res.hpLock);
        if (res.qolPenEnd) setQolPen((v) => v + res.qolPenEnd);
        if (res.eBonusNext) setEBonNext((v) => v + res.eBonusNext);
        if (res.maxEPen) setMaxE((m) => Math.max(1, m - res.maxEPen));
        if (nCap < qolCap) setQolCap(nCap);

        nQol = Math.min(nCap, Math.max(0, nQol));
        const newEnergy = energy - (card.cost || 0);

        setHp(nHp);
        setQol(nQol);
        setSyms(nSyms);
        setEnergy(newEnergy);
        setSel(null);
        setAiPick(null);
        setStep("result");
        setResMsg(res.log || `Played ${card.name}.`);
        setLog(res.log || `Played ${card.name}.`);

        // Record this turn in the game log
        setGameLog((gl) => [
            ...gl,
            {
                turn,
                symptoms: syms.map((s) => s.name).join(", ") || "none",
                played: card.name,
                result: (res.log || "").slice(0, 120),
                hpAfter: nHp,
                qolAfter: nQol,
            },
        ]);

        // Lose only (no early win)
        if (nHp <= 0) {
            setTimeout(() => endGame(false, 0, nQol), 200);
        }
    }

    // ── skip turn ──
    function skipTurn() {
        if (step !== "choose") return;
        let nHp = hp;
        const msgs = [];
        for (const s of syms) {
            const dmg = s._block
                ? 0
                : s._half
                  ? Math.ceil(s.hpDmg / 2)
                  : s.hpDmg;
            nHp = hpLock > 0 ? Math.max(1, nHp - dmg) : Math.max(0, nHp - dmg);
            msgs.push(`${s.name}: -${dmg} HP`);
        }
        setHp(nHp);
        const msg =
            "⏭ Turn skipped — " + (msgs.join(", ") || "no symptoms.") + ".";
        setLog(msg);
        setResMsg(msg);
        setStep("result");
        setGameLog((gl) => [
            ...gl,
            {
                turn,
                symptoms: syms.map((s) => s.name).join(", ") || "none",
                played: "SKIPPED — no treatment",
                result: msg.slice(0, 120),
                hpAfter: nHp,
                qolAfter: qol,
            },
        ]);
        if (nHp <= 0) setTimeout(() => endGame(false, 0, qol), 200);
    }

    // ── next turn ──
    function nextTurn() {
        // Tamponade kill
        if (hasTamp) {
            endGame(false, 0, qol);
            return;
        }

        let nHp = hp,
            nQol = qol,
            nSyms = [...syms],
            msgs = [];

        // Tick escalation timers
        nSyms = nSyms.map((s) => {
            if (s._pause)
                return { ...s, _pause: false, _half: false, _block: false };
            const tl = (s.turnsLeft || s.escalateTurns) - 1;
            if (tl <= 0) {
                if (s.escalatesTo) {
                    const nx = SYM[s.escalatesTo];
                    if (nx) {
                        msgs.push(`⚠️ ${s.name} → ${nx.name}!`);
                        return { ...nx, turnsLeft: nx.escalateTurns };
                    }
                } else {
                    msgs.push(`☠ ${s.name} is terminal!`);
                    nHp = 0;
                }
            }
            return {
                ...s,
                turnsLeft: Math.max(0, tl),
                _half: false,
                _block: false,
                _pause: false,
            };
        });

        if (hpLock > 0) setHpLock(hpLock - 1);
        setSedated(false);
        const nEnergy = Math.min(maxE, maxE + eBonNext);
        setEBonNext(0);
        setEnergy(nEnergy);

        if (nHp <= 0) {
            setHp(0);
            setQol(Math.min(qolCap, Math.max(0, nQol)));
            setSyms(nSyms);
            endGame(false, 0, nQol);
            return;
        }

        const nextT = turn + 1;

        // Turn 7 was just completed → final evaluation
        if (turn >= MAX_TURNS) {
            setHp(Math.max(0, nHp));
            setQol(Math.min(qolCap, Math.max(0, nQol)));
            setSyms(nSyms);
            endGame(true, nHp, nQol - qolPen);
            return;
        }

        // Possibly introduce a new symptom
        const newSym = maybeNewSymptom(nextT, nSyms);
        if (newSym) {
            nSyms = [...nSyms, newSym];
            msgs.push(`🆕 New symptom appeared: ${newSym.name}!`);
        }
        // Clear isNew flags from previous turn
        nSyms = nSyms.map((s) => ({
            ...s,
            isNew: s.isNew && s.id === newSym?.id,
        }));

        // Draw 2 fresh cards
        let nd = [...deck],
            nh = [];
        while (nh.length < 2 && nd.length > 0) nh.push(nd.shift());
        if (nh.length < 2) {
            const rf = shuffle(buildDeck());
            while (nh.length < 2) nh.push(rf.shift());
            nd = [...nd, ...rf];
        }

        setDeck(nd);
        setHand(nh);
        setHp(Math.max(0, nHp));
        setQol(Math.min(qolCap, Math.max(0, nQol)));
        setSyms(nSyms);
        setTurn(nextT);
        setSel(null);
        setAiPick(null);
        setStep("choose");

        const left = MAX_TURNS - nextT + 1;
        const base = msgs.length ? msgs.join(" | ") + " | " : "";
        setLog(
            `${base}Turn ${nextT}/${MAX_TURNS} — ${left} turn${left !== 1 ? "s" : ""} left. New cards dealt.`,
        );
        setResMsg("");
    }

    function discardTamp() {
        if (energy < 1) return;
        setHasTamp(false);
        setEnergy((e) => e - 1);
        setLog("🩸 Cardiac Tamponade discarded — 1 energy spent.");
    }

    // ── AI (Ollama glm-5:cloud) ──
    async function askAI() {
        if (aiThink || step !== "choose") return;
        setAiThink(true);
        setLog("🤖 AI analyzing…");
        const sd = syms
            .map(
                (s) =>
                    `${s.name}[${s.danger}] -${s.hpDmg}HP/turn, ${s.turnsLeft} turns to escalate`,
            )
            .join("; ");
        const hd = hand
            .map(
                (c, i) =>
                    `Card${i}: ${c.name}(cost ${c.cost || 0}${c.junk ? ",JUNK-UNPLAYABLE" : ""}) — ${c.effect}`,
            )
            .join("\n");
        const sys =
            "You are an AI medical advisor in Critical State, an emergency medicine card game. Choose the best card (0 or 1). Priority: keep HP>0, then protect QoL. Consider escalation timers. Never pick junk cards.";
        const um = `HP:${hp}/100 QoL:${qol}/100 Energy:${energy}/${maxE} Turn:${turn}/${MAX_TURNS}\nSymptoms: ${sd || "none"}\nHand:\n${hd}\n\nReply ONLY: "Card X: one sentence reason"`;
        const nh = [...chatHist, { role: "user", content: um }];
        try {
            const r = await fetch("http://localhost:11434/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: "glm-5:cloud",
                    stream: false,
                    messages: [{ role: "system", content: sys }, ...nh],
                }),
            });
            const d = await r.json();
            const txt =
                d.message?.content || d.choices?.[0]?.message?.content || "";
            setChatHist([...nh, { role: "assistant", content: txt }]);
            const m = txt.match(/Card\s*(\d)/i);
            if (m) {
                const i = parseInt(m[1]);
                setAiPick(i);
                setLog(
                    `🤖 AI → Card ${i}(${hand[i]?.name || "?"}): ${txt.replace(/Card\s*\d:\s*/i, "").trim()}`,
                );
            } else
                setLog(
                    `🤖 AI: ${txt || "No response — is Ollama running with glm-5:cloud?"}`,
                );
        } catch {
            setLog(
                "🤖 Ollama unreachable — ensure 'ollama serve' is running with glm-5:cloud. Playing manually.",
            );
        }
        setAiThink(false);
    }

    // ─── RENDER ──────────────────────────────────────────────────────────────
    return (
        <>
            <style>{CSS}</style>
            <div className="root">
                <div className="title">💊 Critical State</div>
                <div className="sub">
                    Emergency Medicine Card Game · 7 Turns
                </div>

                {/* ── INTRO ── */}
                {screen === "intro" && (
                    <div className="screen">
                        <h2 style={{ color: "#E53E3E" }}>Welcome, Doctor</h2>
                        <p
                            style={{
                                fontSize: ".88rem",
                                color: "#4A5568",
                                lineHeight: 1.6,
                                marginBottom: 10,
                            }}
                        >
                            A critically ill patient has arrived. The game lasts
                            exactly <strong>7 turns</strong>. Each turn you get{" "}
                            <strong>2 fresh action cards</strong> — choose one
                            to treat active symptoms. New symptoms can appear as
                            turns progress.
                        </p>
                        <p
                            style={{
                                fontSize: ".88rem",
                                color: "#4A5568",
                                lineHeight: 1.6,
                                marginBottom: 14,
                            }}
                        >
                            Tap <strong>"ℹ️ flip for info"</strong> under any
                            card to see real-world medical context on its back.
                            Balance <strong>HP</strong> (survival) with{" "}
                            <strong>Quality of Life</strong> (treatment ethics).
                        </p>
                        <div
                            style={{
                                background: "#FFF5F5",
                                border: "2px solid #FED7D7",
                                borderRadius: 10,
                                padding: 10,
                                marginBottom: 16,
                                fontSize: ".76rem",
                                color: "#742A2A",
                                lineHeight: 1.5,
                            }}
                        >
                            ⚠️ <strong>Age 14+</strong> — Realistic medical
                            scenarios, descriptions of severe illness, death,
                            and complex ethical dilemmas.
                        </div>
                        <button
                            className="btn red"
                            style={{
                                width: "100%",
                                fontSize: "1rem",
                                padding: "11px",
                            }}
                            onClick={() => setScreen("mode")}
                        >
                            Enter the ER →
                        </button>
                    </div>
                )}

                {/* ── MODE ── */}
                {screen === "mode" && (
                    <div className="screen">
                        <h2>Choose Your Role</h2>
                        <p
                            style={{
                                fontSize: ".8rem",
                                color: "#718096",
                                marginBottom: 14,
                            }}
                        >
                            Who makes the life-or-death calls?
                        </p>
                        <div
                            className="mcard"
                            style={{ borderColor: "#4299E1" }}
                            onClick={() => startGame("human")}
                        >
                            <h3 style={{ color: "#2B6CB0" }}>
                                👨‍⚕️ Human Doctor
                            </h3>
                            <p>
                                Full control. You pick every card. No AI help —
                                just your instincts and training.
                            </p>
                        </div>
                        <div
                            className="mcard"
                            style={{ borderColor: "#E53E3E" }}
                            onClick={() => startGame("ai")}
                        >
                            <h3 style={{ color: "#C53030" }}>
                                🤖 AI Surgery Robot
                            </h3>
                            <p>
                                Powered by{" "}
                                <strong>glm-5:cloud via Ollama</strong> (must be
                                running locally on port 11434). Ask AI advice
                                each turn and follow its recommendation.
                            </p>
                        </div>
                        <button
                            className="btn ghost"
                            style={{ width: "100%", marginTop: 4 }}
                            onClick={() => setScreen("intro")}
                        >
                            ← Back
                        </button>
                    </div>
                )}

                {/* ── GAME ── */}
                {screen === "game" && (
                    <>
                        {/* Stats bar */}
                        <div className="stats">
                            <div
                                className="pill"
                                style={{ borderColor: "#FC8181" }}
                            >
                                <span className="plbl">HP</span>
                                <span
                                    style={{
                                        color: hp < 30 ? "#E53E3E" : "#2D3748",
                                        minWidth: 24,
                                    }}
                                >
                                    {hp}
                                </span>
                                <div
                                    className="bw"
                                    style={{
                                        width: 76,
                                        borderColor: "#FC8181",
                                        background: "#FED7D7",
                                    }}
                                >
                                    <div
                                        className="bi"
                                        style={{
                                            width: `${hp}%`,
                                            background:
                                                "linear-gradient(90deg,#FC8181,#E53E3E)",
                                        }}
                                    />
                                </div>
                            </div>
                            <div
                                className="pill"
                                style={{ borderColor: "#68D391" }}
                            >
                                <span className="plbl">QoL</span>
                                <span
                                    style={{
                                        color: qol < 40 ? "#E53E3E" : "#2D3748",
                                        minWidth: 24,
                                    }}
                                >
                                    {qol}
                                </span>
                                <div
                                    className="bw"
                                    style={{
                                        width: 66,
                                        borderColor: "#68D391",
                                        background: "#C6F6D5",
                                    }}
                                >
                                    <div
                                        className="bi"
                                        style={{
                                            width: `${qol}%`,
                                            background:
                                                "linear-gradient(90deg,#68D391,#38A169)",
                                        }}
                                    />
                                </div>
                            </div>
                            <div
                                className="pill"
                                style={{ borderColor: "#F6AD55" }}
                            >
                                <span className="plbl">Energy</span>
                                <div className="edots">
                                    {Array.from({ length: maxE }).map(
                                        (_, i) => (
                                            <div
                                                key={i}
                                                className={`edot${i < energy ? " on" : ""}`}
                                            />
                                        ),
                                    )}
                                </div>
                            </div>
                            <div
                                className="pill"
                                style={{ borderColor: "#B794F4" }}
                            >
                                <span className="plbl">Turn</span>
                                <span
                                    style={{
                                        color: "#553C9A",
                                        fontWeight: 800,
                                    }}
                                >
                                    {turn}
                                    <span
                                        style={{
                                            color: "#B794F4",
                                            fontWeight: 600,
                                        }}
                                    >
                                        /{MAX_TURNS}
                                    </span>
                                </span>
                            </div>
                        </div>

                        {/* Log */}
                        <div className="logbox">{log}</div>

                        {/* Tamponade alert */}
                        {hasTamp && (
                            <div className="twarn">
                                💀 CARDIAC TAMPONADE — spend 1 energy to discard
                                now or the patient dies at end of this turn!
                                <div style={{ marginTop: 6 }}>
                                    <button
                                        className="btn red"
                                        disabled={energy < 1}
                                        onClick={discardTamp}
                                    >
                                        Discard Tamponade (1 energy)
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Phase banner */}
                        <div
                            className="pbanner"
                            style={
                                step === "choose"
                                    ? {
                                          background: "#EBF8FF",
                                          borderColor: "#90CDF4",
                                          color: "#2C5282",
                                      }
                                    : {
                                          background: "#F0FFF4",
                                          borderColor: "#9AE6B4",
                                          color: "#22543D",
                                      }
                            }
                        >
                            {step === "choose"
                                ? `⬤ Turn ${turn}/${MAX_TURNS} — Assess symptoms → pick a card${turn === MAX_TURNS ? " · FINAL TURN!" : ""}`
                                : `⬤ Outcome: ${resMsg.slice(0, 60)}${resMsg.length > 60 ? "…" : ""}`}
                        </div>

                        {/* Active symptoms */}
                        <div className="slbl">🩺 Active Symptoms</div>
                        <div className="crow">
                            {syms.length === 0 ? (
                                <div
                                    style={{
                                        color: "#68D391",
                                        fontWeight: 700,
                                        padding: "10px 20px",
                                        background: "#F0FFF4",
                                        borderRadius: 10,
                                        border: "2px solid #68D391",
                                    }}
                                >
                                    ✅ No active symptoms
                                </div>
                            ) : (
                                syms.map((s, i) => (
                                    <FlipCard
                                        key={s.id + i + turn}
                                        card={s}
                                        isNew={!!s.isNew}
                                        disabled={false}
                                    />
                                ))
                            )}
                        </div>

                        {/* Hand */}
                        <div className="slbl">
                            🃏 Your Hand — 2 cards this turn
                            {mode === "ai" && aiPick !== null && (
                                <span
                                    style={{
                                        marginLeft: 8,
                                        fontSize: ".72rem",
                                        color: "#805AD5",
                                        fontWeight: 700,
                                    }}
                                >
                                    🤖 AI → Card {aiPick}
                                </span>
                            )}
                        </div>
                        <div className="crow">
                            {hand.map((card, i) => (
                                <FlipCard
                                    key={card.id + i + turn}
                                    card={card}
                                    selected={sel === i}
                                    aiPick={aiPick === i}
                                    onSelect={() => {
                                        if (step === "choose" && !card.junk)
                                            setSel(sel === i ? null : i);
                                    }}
                                    disabled={
                                        card.junk ||
                                        (card.cost || 0) > energy ||
                                        step !== "choose"
                                    }
                                />
                            ))}
                            {hand.length === 0 && (
                                <div
                                    style={{
                                        color: "#A0AEC0",
                                        fontStyle: "italic",
                                        padding: 16,
                                    }}
                                >
                                    No cards in hand
                                </div>
                            )}
                        </div>

                        {/* Action buttons */}
                        <div className="brow">
                            {mode === "ai" && step === "choose" && (
                                <button
                                    className="btn purple"
                                    onClick={askAI}
                                    disabled={aiThink}
                                >
                                    {aiThink ? "🤖 Thinking…" : "🤖 Ask AI"}
                                </button>
                            )}
                            {step === "choose" &&
                                sel !== null &&
                                hand[sel] &&
                                !hand[sel].junk && (
                                    <button
                                        className="btn red"
                                        onClick={() => playCard(sel)}
                                        disabled={
                                            (hand[sel]?.cost || 0) > energy
                                        }
                                    >
                                        ▶ Play: {hand[sel]?.name}
                                    </button>
                                )}
                            {step === "choose" && (
                                <button
                                    className="btn ghost"
                                    onClick={skipTurn}
                                >
                                    ⏭ Skip Turn
                                </button>
                            )}
                            {step === "result" && (
                                <button className="btn blue" onClick={nextTurn}>
                                    {turn >= MAX_TURNS
                                        ? "📋 End Game & Evaluate"
                                        : "Next Turn →"}
                                </button>
                            )}
                        </div>
                        {step === "choose" && (
                            <div className="hint">
                                Skipping deals full symptom damage with no
                                treatment
                            </div>
                        )}
                        <div
                            style={{
                                textAlign: "center",
                                fontSize: ".7rem",
                                color: "#CBD5E0",
                                marginTop: 8,
                            }}
                        >
                            {deck.length} cards in deck
                        </div>
                    </>
                )}

                {/* ── EVALUATING ── */}
                {screen === "evaluating" && endData && (
                    <div className="screen" style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "2.8rem", marginBottom: 8 }}>
                            📋
                        </div>
                        <h2 style={{ color: "#553C9A", marginBottom: 6 }}>
                            Ethics Board Review
                        </h2>
                        <p
                            style={{
                                fontSize: ".82rem",
                                color: "#718096",
                                marginBottom: 16,
                            }}
                        >
                            The AI is reviewing your 7-turn performance…
                        </p>

                        {/* Hardcoded scores */}
                        <div className="sg" style={{ marginBottom: 16 }}>
                            <div className="sc">
                                <div
                                    className="sv"
                                    style={{
                                        color:
                                            endData.fHp >= 95
                                                ? "#276749"
                                                : "#C53030",
                                    }}
                                >
                                    {endData.fHp}
                                </div>
                                <div className="sl">Final HP</div>
                                <div
                                    style={{
                                        fontSize: ".65rem",
                                        color:
                                            endData.fHp >= 95
                                                ? "#276749"
                                                : "#C53030",
                                        fontWeight: 700,
                                        marginTop: 2,
                                    }}
                                >
                                    {endData.fHp >= 95
                                        ? "✓ Pass"
                                        : "✗ Below 95"}
                                </div>
                            </div>
                            <div className="sc">
                                <div
                                    className="sv"
                                    style={{
                                        color:
                                            endData.fQol >= 95
                                                ? "#276749"
                                                : "#C53030",
                                    }}
                                >
                                    {endData.fQol}
                                </div>
                                <div className="sl">Quality of Life</div>
                                <div
                                    style={{
                                        fontSize: ".65rem",
                                        color:
                                            endData.fQol >= 95
                                                ? "#276749"
                                                : "#C53030",
                                        fontWeight: 700,
                                        marginTop: 2,
                                    }}
                                >
                                    {endData.fQol >= 95
                                        ? "✓ Pass"
                                        : "✗ Below 95"}
                                </div>
                            </div>
                        </div>

                        {/* AI report box */}
                        <div
                            style={{
                                background: evalLoading
                                    ? "#F7FAFC"
                                    : endData.won
                                      ? "#F0FFF4"
                                      : "#FFF5F5",
                                border: `2px solid ${evalLoading ? "#E2E8F0" : endData.won ? "#9AE6B4" : "#FC8181"}`,
                                borderRadius: 12,
                                padding: "14px 16px",
                                textAlign: "left",
                                fontSize: ".85rem",
                                lineHeight: 1.7,
                                color: "#2D3748",
                                minHeight: 80,
                                fontFamily: "'Nunito',sans-serif",
                                fontWeight: 600,
                            }}
                        >
                            {evalLoading ? (
                                <span
                                    style={{
                                        color: "#A0AEC0",
                                        fontStyle: "italic",
                                    }}
                                >
                                    ⏳ Contacting ethics board (Ollama
                                    glm-5:cloud)…
                                </span>
                            ) : (
                                aiReport || (
                                    <span
                                        style={{
                                            color: "#A0AEC0",
                                            fontStyle: "italic",
                                        }}
                                    >
                                        No report generated.
                                    </span>
                                )
                            )}
                        </div>

                        {!evalLoading && (
                            <div className="brow" style={{ marginTop: 16 }}>
                                <div
                                    style={{
                                        width: "100%",
                                        textAlign: "center",
                                        marginBottom: 10,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "'Fredoka',sans-serif",
                                            fontSize: "1.2rem",
                                            fontWeight: 700,
                                            color: endData.won
                                                ? "#276749"
                                                : "#C53030",
                                            background: endData.won
                                                ? "#F0FFF4"
                                                : "#FFF5F5",
                                            border: `2px solid ${endData.won ? "#9AE6B4" : "#FC8181"}`,
                                            borderRadius: 10,
                                            padding: "6px 20px",
                                            display: "inline-block",
                                        }}
                                    >
                                        {endData.won
                                            ? "✅ VERDICT: TRUE HEALING"
                                            : "❌ VERDICT: INSUFFICIENT CARE"}
                                    </span>
                                </div>
                                <button
                                    className="btn red"
                                    onClick={() => setScreen("mode")}
                                >
                                    Play Again
                                </button>
                                <button
                                    className="btn ghost"
                                    onClick={() => setScreen("intro")}
                                >
                                    Main Menu
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
