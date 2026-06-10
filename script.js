// =========================================================================
// --- BASE DE DONNÉES CONSOLIDÉE (140 Mots de l'Anatomie sur 7 Niveaux) ---
// =========================================================================
const anatomyData = [
    // NIVEAU 1 : Les Parties du Corps Externes (20 mots)
    { en: "Head", fr: "Tête", emoji: "👤", level: 1 },
    { en: "Face", fr: "Visage", emoji: "👤", level: 1 },
    { en: "Eye", fr: "Œil", emoji: "👁️", level: 1 },
    { en: "Ear", fr: "Oreille", emoji: "👂", level: 1 },
    { en: "Nose", fr: "Nez", emoji: "👃", level: 1 },
    { en: "Mouth", fr: "Bouche", emoji: "👄", level: 1 },
    { en: "Neck", fr: "Cou", emoji: "🧣", level: 1 },
    { en: "Shoulder", fr: "Épaule", emoji: "🤷", level: 1 },
    { en: "Arm", fr: "Bras", emoji: "💪", level: 1 },
    { en: "Hand", fr: "Main", emoji: "✋", level: 1 },
    { en: "Finger", fr: "Doigt", emoji: "☝️", level: 1 },
    { en: "Leg", fr: "Jambe", emoji: "🦵", level: 1 },
    { en: "Knee", fr: "Genou", emoji: "🦵", level: 1 },
    { en: "Foot", fr: "Pied", emoji: "🦶", level: 1 },
    { en: "Toe", fr: "Orteil", emoji: "🦶", level: 1 },
    { en: "Hair", fr: "Cheveux", emoji: "💇", level: 1 },
    { en: "Skin", fr: "Peau", emoji: "✋", level: 1 },
    { en: "Chest", fr: "Torse", emoji: "👕", level: 1 },
    { en: "Back", fr: "Dos", emoji: "🧍", level: 1 },
    { en: "Stomach", fr: "Estomac", emoji: "🤰", level: 1 },

    // NIVEAU 2 : Les Organes Vitaux & Internes (20 mots)
    { en: "Brain", fr: "Cerveau", emoji: "🧠", level: 2 },
    { en: "Heart", fr: "Cœur", emoji: "❤️", level: 2 },
    { en: "Lungs", fr: "Poumons", emoji: "🫁", level: 2 },
    { en: "Liver", fr: "Foie", emoji: "🪵", level: 2 },
    { en: "Stomach", fr: "Estomac", emoji: "🤰", level: 2 },
    { en: "Kidneys", fr: "Reins", emoji: "🫘", level: 2 },
    { en: "Intestines", fr: "Intestins", emoji: "🪱", level: 2 },
    { en: "Bladder", fr: "Vessie", emoji: "💧", level: 2 },
    { en: "Pancreas", fr: "Pancréas", emoji: "⚙️", level: 2 },
    { en: "Gallbladder", fr: "Vésicule biliaire", emoji: "🧪", level: 2 },
    { en: "Spleen", fr: "Rate", emoji: "🛡️", level: 2 },
    { en: "Appendix", fr: "Appendice", emoji: "📍", level: 2 },
    { en: "Vein", fr: "Veine", emoji: "🟦", level: 2 },
    { en: "Artery", fr: "Artère", emoji: "🟥", level: 2 },
    { en: "Throat", fr: "Gorge", emoji: "🗣️", level: 2 },
    { en: "Windpipe", fr: "Trachée", emoji: "🫁", level: 2 },
    { en: "Esophagus", fr: "Œsophage", emoji: "🥢", level: 2 },
    { en: "Skull", fr: "Crâne", emoji: "💀", level: 2 },
    { en: "Spine", fr: "Colonne vertébrale", emoji: "🦴", level: 2 },
    { en: "Ribcage", fr: "Cage thoracique", emoji: "🩻", level: 2 },

    // NIVEAU 3 : Le Squelette & Les Articulations (20 mots)
    { en: "Bone", fr: "Os", emoji: "🦴", level: 3 },
    { en: "Skeleton", fr: "Squelette", emoji: "💀", level: 3 },
    { en: "Rib", fr: "Côte", emoji: "🦴", level: 3 },
    { en: "Joint", fr: "Articulation", emoji: "🦵", level: 3 },
    { en: "Jaw", fr: "Mâchoire", emoji: "🦷", level: 3 },
    { en: "Hip", fr: "Hanche", emoji: "🩲", level: 3 },
    { en: "Elbow", fr: "Coude", emoji: "💪", level: 3 },
    { en: "Wrist", fr: "Poignet", emoji: "⌚", level: 3 },
    { en: "Ankle", fr: "Cheville", emoji: "🧦", level: 3 },
    { en: "Spine bone", fr: "Vertèbre", emoji: "🦴", level: 3 },
    { en: "Cartilage", fr: "Cartilage", emoji: "🛡️", level: 3 },
    { en: "Ligament", fr: "Ligament", emoji: "🔗", level: 3 },
    { en: "Tendon", fr: "Tendon", emoji: "🧵", level: 3 },
    { en: "Collarbone", fr: "Clavicule", emoji: "🦴", level: 3 },
    { en: "Kneecap", fr: "Rotule", emoji: "🦵", level: 3 },
    { en: "Thighbone", fr: "Fémur", emoji: "🦴", level: 3 },
    { en: "Shinbone", fr: "Tibia", emoji: "🦴", level: 3 },
    { en: "Shoulder blade", fr: "Omoplate", emoji: "🦴", level: 3 },
    { en: "Bone marrow", fr: "Moelle osseuse", emoji: "🧪", level: 3 },
    { en: "Fracture", fr: "Fracture", emoji: "🩻", level: 3 },

    // NIVEAU 4 : Le Système Musculaire, Liquides & Tissus (20 mots)
    { en: "Muscle", fr: "Muscle", emoji: "💪", level: 4 },
    { en: "Tissue", fr: "Tissu biologique", emoji: "🧬", level: 4 },
    { en: "Blood", fr: "Sang", emoji: "🩸", level: 4 },
    { en: "Nerve", fr: "Nerf", emoji: "⚡", level: 4 },
    { en: "Vessel", fr: "Vaisseau sanguin", emoji: "🟦", level: 4 },
    { en: "Flesh", fr: "Chair", emoji: "🥩", level: 4 },
    { en: "Fat", fr: "Graisse / Lipide", emoji: "⚖️", level: 4 },
    { en: "Cell", fr: "Cellule", emoji: "🧫", level: 4 },
    { en: "Sweat", fr: "Transpiration", emoji: "😰", level: 4 },
    { en: "Tears", fr: "Larmes", emoji: "😢", level: 4 },
    { en: "Saliva", fr: "Salive", emoji: "🤤", level: 4 },
    { en: "Mucus", fr: "Mucus", emoji: "🤧", level: 4 },
    { en: "Bile", fr: "Bile", emoji: "🧪", level: 4 },
    { en: "Urine", fr: "Urine", emoji: "💧", level: 4 },
    { en: "Plasma", fr: "Plasma", emoji: "🩸", level: 4 },
    { en: "Hemoglobin", fr: "Hémoglobine", emoji: "🟥", level: 4 },
    { en: "Pulse", fr: "Pouls", emoji: "⏱️", level: 4 },
    { en: "Fiber", fr: "Fibre musculaire", emoji: "🧵", level: 4 },
    { en: "Reflex", fr: "Réflexe", emoji: "⚡", level: 4 },
    { en: "Pore", fr: "Pore de la peau", emoji: "🔲", level: 4 },

    // NIVEAU 5 : Les Sens & Le Système Nerveux (20 mots)
    { en: "Sight", fr: "Vue / Vision", emoji: "👁️", level: 5 },
    { en: "Hearing", fr: "Ouïe / Audition", emoji: "👂", level: 5 },
    { en: "Taste", fr: "Goût", emoji: "👅", level: 5 },
    { en: "Smell", fr: "Odorat", emoji: "👃", level: 5 },
    { en: "Touch", fr: "Toucher", emoji: "✋", level: 5 },
    { en: "Spinal cord", fr: "Moelle épinière", emoji: "🧠", level: 5 },
    { en: "Neuron", fr: "Neurone", emoji: "⚡", level: 5 },
    { en: "Synapse", fr: "Synapse", emoji: "🔗", level: 5 },
    { en: "Sensation", fr: "Sensation", emoji: "✨", level: 5 },
    { en: "Memory", fr: "Mémoire", emoji: "💾", level: 5 },
    { en: "Cortex", fr: "Cortex cérébral", emoji: "🧠", level: 5 },
    { en: "Nerve impulse", fr: "Influx nerveux", emoji: "⚡", level: 5 },
    { en: "Perception", fr: "Perception", emoji: "👁️‍🗨️", level: 5 },
    { en: "Balance", fr: "Équilibre", emoji: "⚖️", level: 5 },
    { en: "Signal", fr: "Signal biologique", emoji: "〰️", level: 5 },
    { en: "Stimulus", fr: "Stimulus", emoji: "💥", level: 5 },
    { en: "Receptor", fr: "Récepteur sensoriel", emoji: "📡", level: 5 },
    { en: "Vision", fr: "Vision", emoji: "🕶️", level: 5 },
    { en: "Audio path", fr: "Conduit auditif", emoji: "👂", level: 5 },
    { en: "Taste bud", fr: "Papille gustative", emoji: "👅", level: 5 },

    // NIVEAU 6 : Les Systèmes Immunitaire & Digestif (20 mots)
    { en: "Immune system", fr: "Système immunitaire", emoji: "🛡️", level: 6 },
    { en: "Hormone", fr: "Hormone", emoji: "🧪", level: 6 },
    { en: "Digestion", fr: "Digestion", emoji: "🥗", level: 6 },
    { en: "Metabolism", fr: "Métabolisme", emoji: "⚙️", level: 6 },
    { en: "Gland", fr: "Glande", emoji: "🧪", level: 6 },
    { en: "Antibody", fr: "Anticorps", emoji: "🛡️", level: 6 },
    { en: "White blood cell", fr: "Globule blanc", emoji: "🛡️", level: 6 },
    { en: "Red blood cell", fr: "Globule rouge", emoji: "🔴", level: 6 },
    { en: "Lymph", fr: "Lymphe", emoji: "💧", level: 6 },
    { en: "Enzyme", fr: "Enzyme", emoji: "⚡", level: 6 },
    { en: "Gastric acid", fr: "Acide gastrique", emoji: "🧪", level: 6 },
    { en: "Insulin", fr: "Insuline", emoji: "💉", level: 6 },
    { en: "Thyroid", fr: "Thyroïde", emoji: "🦋", level: 6 },
    { en: "Defense", fr: "Défenses immunitaires", emoji: "🛡️", level: 6 },
    { en: "Infection", fr: "Infection", emoji: "🦠", level: 6 },
    { en: "Absorption", fr: "Absorption", emoji: "📥", level: 6 },
    { en: "T-cell", fr: "Lymphocyte T", emoji: "🛡️", level: 6 },
    { en: "Pathogen", fr: "Agent pathogène", emoji: "🦠", level: 6 },
    { en: "Antibody count", fr: "Charge virale", emoji: "📊", level: 6 },
    { en: "Secretion", fr: "Sécrétion", emoji: "💧", level: 6 },

    // NIVEAU 7 : Génétique & Bio-hacking Cellulaire (20 mots)
    { en: "DNA", fr: "ADN", emoji: "🧬", level: 7 },
    { en: "Gene", fr: "Gène", emoji: "🧬", level: 7 },
    { en: "Chromosome", fr: "Chromosome", emoji: "❌", level: 7 },
    { en: "Genome", fr: "Génome", emoji: "🧬", level: 7 },
    { en: "Mutation", fr: "Mutation", emoji: "👾", level: 7 },
    { en: "Evolution", fr: "Évolution", emoji: "📈", level: 7 },
    { en: "Clone", fr: "Clone", emoji: "👥", level: 7 },
    { en: "Anatomy", fr: "Anatomie", emoji: "🩻", level: 7 },
    { en: "Physiology", fr: "Physiologie", emoji: "🔬", level: 7 },
    { en: "Pathology", fr: "Pathologie", emoji: "🦠", level: 7 },
    { en: "Symptom", fr: "Symptôme", emoji: "📋", level: 7 },
    { en: "Diagnosis", fr: "Diagnostic", emoji: "📋", level: 7 },
    { en: "Therapy", fr: "Thérapie", emoji: "🛋️", level: 7 },
    { en: "Regeneration", fr: "Régénération", emoji: "✨", level: 7 },
    { en: "Longevity", fr: "Longévité", emoji: "⏳", level: 7 },
    { en: "Bio-hacking", fr: "Bio-hacking", emoji: "🦾", level: 7 },
    { en: "Synthesis", fr: "Synthèse cellulaire", emoji: "⚗️", level: 7 },
    { en: "Microscopic", fr: "Microscopique", emoji: "🔬", level: 7 },
    { en: "Sequence", fr: "Séquence génétique", emoji: "🔢", level: 7 },
    { en: "Stem cell", fr: "Cellule souche", emoji: "🧫", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES ULTRA-GAMING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Séquence Pure ! 🎯", desc: "Un perfect de 10/10 en Examen Clinique. Zéro imperfection.", icon: "🩻", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Supra-Conducteur ! 🔥", desc: "Série légendaire de 15 influx nerveux décodés sans erreur.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Neuro-Hacker 🕒", desc: "20 structures stabilisées en mode Arythmie Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Généticien de l'Ombre 🦾", desc: "Tu as percé les codes d'évolution moléculaire de niveau 7.", icon: "🧬", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = anatomyData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_anatomy', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-dna text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-dna text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FFCC', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES LOGS D'ERREURS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_anatomy', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_anatomy', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE GRADES CYBER ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Sujet d'Essai 🧫";
    if (pLevel >= 3) title = "Assistant de Laboratoire 🔬";
    if (pLevel >= 6) title = "Anatomiste de Terrain 🩻";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ingénieur en Génie Génétique 🧬";
    if (pLevel >= 12) title = "Neurochirurgien Cybernétique 🦾";
    if (pLevel >= 15) title = "Architecte Humain G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de la mémoire flash et l'écrasement de tes segments d'apprentissage Anatomie ?")) {
        const keysToRemove = ['oe_total_points_anatomy', 'oe_high_quiz_anatomy', 'oe_high_speak_anatomy', 'oe_high_timeattack_anatomy', 'oe_max_streak_anatomy', 'oe_fav_anatomy', 'oe_error_history_anatomy', 'oe_unlocked_badges_anatomy'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("EEPROM effacée. Prêt pour un nouveau cycle de boot biologique !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_anatomy', totalPoints);
    localStorage.setItem('oe_high_quiz_anatomy', highScores.quiz);
    localStorage.setItem('oe_high_speak_anatomy', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_anatomy', highScores.timeattack);
    localStorage.setItem('oe_max_streak_anatomy', maxStreak);
}

// Charge les statistiques sauvegardées
function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_anatomy')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_anatomy')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_anatomy')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_anatomy')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_anatomy')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_anatomy')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_anatomy')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_anatomy')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}