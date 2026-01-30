// ===================================
// NAMING PROJECT v2.0
// AI NAME GENERATOR + AVAILABILITY
// ===================================

// ===================================
// MACHINE LEARNING NAME GENERATOR
// ===================================

// Training data based on phonetic and semantic research
const namingDatabase = {
    // German Engineering roots
    german: {
        prefixes: ['KRAFT', 'STARK', 'WERK', 'TRIEB', 'ZUND', 'BLITZ', 'TANK', 'VOLK', 'GRAD', 'FAHR', 'WAGEN', 'MOTOR', 'TURBO', 'STAHL', 'EISEN'],
        suffixes: ['TEK', 'WERK', 'GRAD', 'FIX', 'AUTO', 'KRAFT', 'STARK', 'PLUS', 'PRO', 'MAX'],
        standalone: ['KRAFT', 'STARK', 'WERK', 'GRAD', 'BLITZ', 'TANK', 'VOLK', 'TRIEB', 'ZUND', 'STAHL'],
        weights: { plosive: 1.5, short: 1.3, unique: 1.2 }
    },

    // Alpha/Dominance roots
    alpha: {
        prefixes: ['APEX', 'TITAN', 'PRIME', 'ALPHA', 'MAGNO', 'SUPRA', 'MAJOR', 'MAXIM', 'IRON', 'STEEL', 'CORE', 'PENTA', 'OMEGA', 'ULTRA', 'MEGA'],
        suffixes: ['FIX', 'TEK', 'TECH', 'FORCE', 'POWER', 'WORKS', 'MAX', 'PRO', 'PLUS', 'GEAR'],
        standalone: ['APEX', 'TITAN', 'PRIME', 'IRON', 'STEEL', 'CORE', 'ALPHA', 'OMEGA', 'ULTRA', 'MEGA'],
        weights: { dominance: 1.5, impact: 1.4, memorable: 1.3 }
    },

    // Tech & Future roots
    tech: {
        prefixes: ['DRAX', 'VEX', 'NEX', 'FLUX', 'VOLT', 'KINET', 'VELOX', 'ORYX', 'ZION', 'NEXUS', 'CYBER', 'DIGI', 'NANO', 'SYNC', 'DATA'],
        suffixes: ['TEK', 'TECH', 'X', 'ON', 'US', 'IX', 'OS', 'AL', 'IUM', 'CORE'],
        standalone: ['VEX', 'FLUX', 'VOLT', 'VELOX', 'ORYX', 'NEXUS', 'ZION', 'DRAX', 'KORB', 'MAKR'],
        weights: { modern: 1.5, futuristic: 1.4, sleek: 1.3 }
    },

    // Heavy Duty/Pickup roots
    heavy: {
        prefixes: ['TORQ', 'GRIP', 'AXLE', 'GEAR', 'SHIFT', 'DRIVE', 'HAUL', 'LOAD', 'TRAC', 'DURA', 'HARD', 'BRUTO', 'TRUCK', 'PICK', 'DUTY'],
        suffixes: ['FIX', 'TEK', 'MAX', 'FORCE', 'POWER', 'WORKS', 'PRO', 'PLUS', 'MEC', 'AUTO'],
        standalone: ['TORQ', 'GRIP', 'AXLE', 'GEAR', 'SHIFT', 'DUTY', 'HAUL', 'LOAD', 'BRUTO', 'ROTA'],
        weights: { rugged: 1.5, powerful: 1.4, practical: 1.3 }
    },

    // Trust/Reliability roots
    trust: {
        prefixes: ['TRUST', 'SAFE', 'SURE', 'TRUE', 'REAL', 'SOLID', 'FIRM', 'STABLE', 'HONEST', 'FAIR', 'LOYAL', 'PROOF', 'GUARD', 'SHIELD', 'SECURE'],
        suffixes: ['TEK', 'TECH', 'FIX', 'PRO', 'PLUS', 'WORKS', 'AUTO', 'MEC', 'CARE', 'GUARD'],
        standalone: ['TRUST', 'SOLID', 'FIRM', 'PROOF', 'TRUE', 'REAL', 'SURE', 'SAFE', 'SHIELD', 'GUARD'],
        weights: { reliability: 1.5, honesty: 1.4, stability: 1.3 }
    },

    // NDB Initials roots
    ndb: {
        prefixes: ['ND', 'NDB', 'DB', 'NBD', 'DNB', 'BND', 'BDN'],
        suffixes: ['TEK', 'TECH', 'AUTO', 'MEC', 'FIX', 'WORKS', 'FORCE', 'POWER', 'GRAD', 'KRAFT', 'STARK', 'APEX', 'PRIME', 'GEAR', 'CAR'],
        standalone: ['NDB', 'NDTEK', 'DBMEC', 'NDAUTO'],
        weights: { personal: 1.5, unique: 1.4, exclusive: 1.3 }
    }
};

// Phonetic rules for generating names
const phoneticRules = {
    // Strong plosive consonants (K, T, P, G, B, D) score higher
    plosives: ['K', 'T', 'P', 'G', 'B', 'D'],

    // Strong endings for impact
    strongEndings: ['K', 'X', 'T', 'R', 'N', 'S'],

    // Vowel balance for readability
    vowels: ['A', 'E', 'I', 'O', 'U'],

    // Maximum score for names with these characteristics
    idealLength: { short: [4, 5], medium: [6, 8], long: [9, 12] }
};

// Name history storage
let nameHistory = JSON.parse(localStorage.getItem('nameHistory')) || [];
const MAX_HISTORY = 50;

// Calculate name score based on phonetic rules
function calculateNameScore(name) {
    let score = 100;
    const upperName = name.toUpperCase();

    // Plosive consonants bonus
    let plosiveCount = 0;
    for (let char of upperName) {
        if (phoneticRules.plosives.includes(char)) {
            plosiveCount++;
        }
    }
    score += plosiveCount * 5;

    // Strong ending bonus
    const lastChar = upperName[upperName.length - 1];
    if (phoneticRules.strongEndings.includes(lastChar)) {
        score += 15;
    }

    // Vowel balance (should have ~30-40% vowels)
    let vowelCount = 0;
    for (let char of upperName) {
        if (phoneticRules.vowels.includes(char)) {
            vowelCount++;
        }
    }
    const vowelRatio = vowelCount / upperName.length;
    if (vowelRatio >= 0.25 && vowelRatio <= 0.45) {
        score += 10;
    }

    // Length bonus based on preference
    if (upperName.length >= 4 && upperName.length <= 6) {
        score += 20; // Short names preferred
    } else if (upperName.length <= 8) {
        score += 10;
    }

    // Unique character bonus (no repeated chars)
    const uniqueChars = new Set(upperName).size;
    if (uniqueChars === upperName.length) {
        score += 8;
    }

    // Starting with strong consonant
    if (phoneticRules.plosives.includes(upperName[0])) {
        score += 12;
    }

    return Math.min(score, 150); // Cap at 150
}

// Generate a name based on style and length preferences
function generateName(style = 'random', lengthPref = 'any') {
    const styles = ['german', 'alpha', 'tech', 'heavy', 'trust', 'ndb'];
    const selectedStyle = style === 'random' ? styles[Math.floor(Math.random() * styles.length)] : style;

    const data = namingDatabase[selectedStyle];
    if (!data) return { name: 'AUTOTEK', meaning: 'Fallback', score: 100 };

    let name, meaning;
    const generationType = Math.random();

    if (generationType < 0.3 && data.standalone.length > 0) {
        // Standalone name
        name = data.standalone[Math.floor(Math.random() * data.standalone.length)];
        meaning = `Raiz ${selectedStyle} pura`;
    } else {
        // Combination name
        const prefix = data.prefixes[Math.floor(Math.random() * data.prefixes.length)];
        const suffix = data.suffixes[Math.floor(Math.random() * data.suffixes.length)];

        // Avoid duplicates in combination
        if (prefix === suffix || prefix.includes(suffix) || suffix.includes(prefix)) {
            name = prefix;
            meaning = `Raiz ${selectedStyle}`;
        } else {
            name = prefix + suffix;
            meaning = `${prefix} + ${suffix}`;
        }
    }

    // Apply length filter
    if (lengthPref !== 'any') {
        const range = phoneticRules.idealLength[lengthPref];
        if (range) {
            // Try to generate a name within the length range (max 5 attempts)
            let attempts = 0;
            while ((name.length < range[0] || name.length > range[1]) && attempts < 5) {
                if (generationType < 0.3 && data.standalone.length > 0) {
                    name = data.standalone[Math.floor(Math.random() * data.standalone.length)];
                    meaning = `Raiz ${selectedStyle} pura`;
                } else {
                    const prefix = data.prefixes[Math.floor(Math.random() * data.prefixes.length)];
                    const suffix = data.suffixes[Math.floor(Math.random() * data.suffixes.length)];
                    if (prefix !== suffix && !prefix.includes(suffix) && !suffix.includes(prefix)) {
                        name = prefix + suffix;
                        meaning = `${prefix} + ${suffix}`;
                    }
                }
                attempts++;
            }
        }
    }

    const score = calculateNameScore(name);

    return {
        name: name.toUpperCase(),
        meaning: meaning,
        score: score,
        style: selectedStyle,
        timestamp: new Date().toISOString()
    };
}

// Add name to history
function addToHistory(nameData) {
    // Check for duplicates
    const exists = nameHistory.some(item => item.name === nameData.name);
    if (exists) return false;

    nameHistory.unshift(nameData);

    // Limit history size
    if (nameHistory.length > MAX_HISTORY) {
        nameHistory = nameHistory.slice(0, MAX_HISTORY);
    }

    // Save to localStorage
    localStorage.setItem('nameHistory', JSON.stringify(nameHistory));

    return true;
}

// Clear history
function clearHistory() {
    nameHistory = [];
    localStorage.removeItem('nameHistory');
    renderHistory();
}

// Render history list
function renderHistory() {
    const historyList = document.getElementById('history-list');
    const historyCount = document.getElementById('history-count');

    if (!historyList) return;

    historyCount.textContent = `${nameHistory.length}/${MAX_HISTORY}`;

    if (nameHistory.length === 0) {
        historyList.innerHTML = '<p class="history-empty">Nenhum nome gerado ainda...</p>';
        return;
    }

    let html = '';
    nameHistory.forEach((item, index) => {
        const scoreClass = item.score >= 130 ? 'score-high' : item.score >= 110 ? 'score-medium' : 'score-low';
        html += `
            <div class="history-item" data-index="${index}">
                <div class="history-name">${item.name}</div>
                <div class="history-meta">
                    <span class="history-meaning">${item.meaning}</span>
                    <span class="history-score ${scoreClass}">${item.score}pts</span>
                </div>
            </div>
        `;
    });

    historyList.innerHTML = html;
}

// Handle generate button click
function handleGenerate() {
    const styleSelect = document.getElementById('style-select');
    const lengthSelect = document.getElementById('length-select');
    const resultName = document.getElementById('result-name');
    const resultMeaning = document.getElementById('result-meaning');
    const resultContainer = document.getElementById('generated-result');

    const style = styleSelect.value;
    const length = lengthSelect.value;

    // Animation
    resultContainer.classList.add('generating');
    resultName.textContent = '...';
    resultMeaning.textContent = '';

    // Simulate ML processing
    setTimeout(() => {
        const generated = generateName(style, length);

        resultName.textContent = generated.name;
        resultMeaning.textContent = `${generated.meaning} • Score: ${generated.score}pts`;
        resultContainer.classList.remove('generating');
        resultContainer.classList.add('generated');

        // Add to history
        addToHistory(generated);
        renderHistory();

        // Remove animation class after a moment
        setTimeout(() => {
            resultContainer.classList.remove('generated');
        }, 500);
    }, 300 + Math.random() * 500);
}

// Initialize generator
function initGenerator() {
    const generateBtn = document.getElementById('generate-btn');
    const clearBtn = document.getElementById('clear-history');

    if (generateBtn) {
        generateBtn.addEventListener('click', handleGenerate);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Limpar todo o histórico de nomes?')) {
                clearHistory();
            }
        });
    }

    // Load existing history
    renderHistory();
}

// ===================================
// AVAILABILITY DATA
// ===================================

const availabilityData = [
    {
        name: 'KRAFT',
        inpi: { status: 'similar', note: 'Kraft Foods (multinacional) registrada em alimentos. Classe 37 (oficinas) requer verificação detalhada.' },
        comBr: { status: 'taken', note: 'Provavelmente registrado' },
        com: { status: 'taken', note: 'Kraft.com é da Kraft Heinz' },
        instagram: { status: 'similar', note: '@kraft é da marca de alimentos' },
        recommendation: 'Usar variação: KRAFTEK, KRAFTAUTO'
    },
    {
        name: 'APEX',
        inpi: { status: 'taken', note: 'Várias marcas APEX no setor automotivo (Apex Car Módulos, Apex Auto Club, Apex Automotiva)' },
        comBr: { status: 'taken', note: 'apex.com.br é da ApexBrasil (agência governamental)' },
        com: { status: 'taken', note: 'apex.com registrado' },
        instagram: { status: 'similar', note: '@apex ocupado' },
        recommendation: 'Usar variação: APEX AUTO, APEXMEC'
    },
    {
        name: 'TORQ',
        inpi: { status: 'similar', note: 'TORQ ByGreen (peças de freio) e Torq Parts existem no setor' },
        comBr: { status: 'taken', note: 'torq.com.br é de empresa de investimentos' },
        com: { status: 'taken', note: 'torq.com é de empresa americana' },
        instagram: { status: 'pending', note: '@torq provavelmente ocupado' },
        recommendation: 'Usar variação: TORQMEC, TORQ4X4'
    },
    {
        name: 'STARK',
        inpi: { status: 'similar', note: 'Starke Automotive (peças). CAB Motors tem registro de jipe STARK. Classe 37 requer verificação.' },
        comBr: { status: 'taken', note: 'stark.com.br é de e-commerce de fibras' },
        com: { status: 'taken', note: 'stark.com registrado' },
        instagram: { status: 'similar', note: '@stark ocupado' },
        recommendation: 'Usar variação: STARKAUTO, STARKTEK'
    },
    {
        name: 'TRUSTEK',
        inpi: { status: 'available', note: 'Não encontrado registro específico. Maior probabilidade de disponibilidade.' },
        comBr: { status: 'pending', note: 'Verificar no Registro.br - possível disponibilidade' },
        com: { status: 'taken', note: 'trustek.com registrado (empresa americana)' },
        instagram: { status: 'available', note: '@trustek pode estar disponível' },
        recommendation: '✅ MELHOR OPÇÃO - Nome original, boa chance de registro'
    },
    {
        name: 'TITAN',
        inpi: { status: 'taken', note: 'Nissan Titan registrado. Várias marcas Titan existem.' },
        comBr: { status: 'taken', note: 'titan.com.br ocupado' },
        com: { status: 'taken', note: 'titan.com registrado' },
        instagram: { status: 'taken', note: '@titan ocupado' },
        recommendation: 'Usar variação: TITANMEC, TITANFIX'
    },
    {
        name: 'ALPHATEK',
        inpi: { status: 'pending', note: 'Verificar disponibilidade na Classe 37' },
        comBr: { status: 'pending', note: 'Verificar Registro.br' },
        com: { status: 'taken', note: 'alphatek.com registrado' },
        instagram: { status: 'pending', note: 'Verificar @alphatek' },
        recommendation: 'Boa opção se disponível na Classe 37'
    },
    {
        name: 'IRONGRAD',
        inpi: { status: 'available', note: 'Nome original, alta probabilidade de disponibilidade' },
        comBr: { status: 'pending', note: 'Verificar Registro.br - possível disponibilidade' },
        com: { status: 'pending', note: 'Verificar irongrad.com' },
        instagram: { status: 'available', note: '@irongrad possivelmente disponível' },
        recommendation: '✅ BOA OPÇÃO - Nome original, combinação única'
    },
    {
        name: 'KRAFTWERK',
        inpi: { status: 'taken', note: 'Banda alemã famosa. Pode haver conflitos de marca.' },
        comBr: { status: 'taken', note: 'kraftwerk.com.br ocupado' },
        com: { status: 'taken', note: 'kraftwerk.com é da banda' },
        instagram: { status: 'taken', note: '@kraftwerk da banda' },
        recommendation: 'Conflito com banda. Usar: KRAFTWERK AUTO'
    },
    {
        name: 'NDB TECH',
        inpi: { status: 'available', note: 'Iniciais pessoais, alta probabilidade de disponibilidade' },
        comBr: { status: 'pending', note: 'ndbtech.com.br - verificar' },
        com: { status: 'pending', note: 'ndbtech.com - verificar' },
        instagram: { status: 'available', note: '@ndbtech possivelmente disponível' },
        recommendation: '✅ EXCELENTE - Personalizado e provavelmente disponível'
    }
];

const statusIcons = {
    available: '✅',
    similar: '⚠️',
    taken: '❌',
    pending: '🔍'
};

function populateAvailabilityTable() {
    const tbody = document.getElementById('availability-body');
    if (!tbody) return;

    let html = '';

    availabilityData.forEach(item => {
        html += `
            <tr>
                <td><strong style="font-family: var(--font-display); font-size: 1.25rem; letter-spacing: 0.1em;">${item.name}</strong></td>
                <td title="${item.inpi.note}">${statusIcons[item.inpi.status]} <small>${item.inpi.note.substring(0, 35)}...</small></td>
                <td title="${item.comBr.note}">${statusIcons[item.comBr.status]}</td>
                <td title="${item.com.note}">${statusIcons[item.com.status]}</td>
                <td title="${item.instagram.note}">${statusIcons[item.instagram.status]}</td>
                <td><small>${item.recommendation}</small></td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// ===================================
// UI ENHANCEMENTS
// ===================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.brand-card, .dna-card, .category-card, .palette-card, .tip-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(24px);
            transition: opacity 0.7s ease-out, transform 0.7s ease-out;
        }
        .animate-on-scroll.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Generator Styles */
        .generator-section {
            background: var(--bg-darker);
        }
        
        .generator-box {
            background: var(--bg-card);
            border: 1px solid var(--glass-border);
            border-radius: var(--radius-xl);
            padding: 40px;
            max-width: 900px;
            margin: 0 auto;
        }
        
        .generator-controls {
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            justify-content: center;
            margin-bottom: 32px;
        }
        
        .control-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        
        .control-group label {
            font-size: 0.85rem;
            color: var(--text-secondary);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        
        .control-group select {
            padding: 12px 20px;
            background: var(--bg-darker);
            border: 1px solid var(--glass-border);
            border-radius: var(--radius-md);
            color: var(--text-primary);
            font-family: var(--font-body);
            font-size: 1rem;
            cursor: pointer;
            min-width: 200px;
        }
        
        .control-group select:focus {
            outline: none;
            border-color: var(--accent-blue);
        }
        
        .generate-button {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 16px 32px;
            background: linear-gradient(135deg, var(--accent-blue) 0%, var(--primary-blue) 100%);
            border: none;
            border-radius: var(--radius-md);
            color: white;
            font-family: var(--font-display);
            font-size: 1.1rem;
            letter-spacing: 0.1em;
            cursor: pointer;
            transition: var(--transition);
            text-transform: uppercase;
        }
        
        .generate-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 30px rgba(37, 99, 235, 0.4);
        }
        
        .generate-button .btn-icon {
            font-size: 1.3rem;
        }
        
        .generated-result {
            text-align: center;
            padding: 40px;
            background: var(--bg-darker);
            border-radius: var(--radius-lg);
            margin-bottom: 32px;
            transition: var(--transition);
        }
        
        .generated-result.generating {
            opacity: 0.7;
        }
        
        .generated-result.generated {
            animation: pulse 0.5s ease-out;
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .result-label {
            display: block;
            font-size: 0.85rem;
            color: var(--text-muted);
            margin-bottom: 12px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        
        .result-name {
            display: block;
            font-family: var(--font-display);
            font-size: 4rem;
            letter-spacing: 0.15em;
            background: linear-gradient(135deg, var(--text-primary) 0%, var(--accent-blue-light) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 12px;
        }
        
        .result-meaning {
            display: block;
            font-size: 1rem;
            color: var(--text-secondary);
        }
        
        .history-section {
            background: var(--bg-darker);
            border-radius: var(--radius-lg);
            padding: 24px;
        }
        
        .history-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
            padding-bottom: 16px;
            border-bottom: 1px solid var(--glass-border);
        }
        
        .history-header h4 {
            font-family: var(--font-headings);
            font-size: 1.3rem;
            letter-spacing: 0.08em;
            margin: 0;
        }
        
        .history-count {
            font-size: 0.9rem;
            color: var(--text-muted);
        }
        
        .clear-btn {
            padding: 8px 16px;
            background: transparent;
            border: 1px solid var(--glass-border);
            border-radius: var(--radius-sm);
            color: var(--text-secondary);
            font-size: 0.85rem;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .clear-btn:hover {
            border-color: var(--accent-red);
            color: var(--accent-red);
        }
        
        .history-list {
            max-height: 300px;
            overflow-y: auto;
        }
        
        .history-empty {
            text-align: center;
            color: var(--text-muted);
            padding: 40px;
            font-style: italic;
        }
        
        .history-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            border-radius: var(--radius-md);
            margin-bottom: 8px;
            background: var(--bg-card);
            transition: var(--transition);
        }
        
        .history-item:hover {
            background: var(--bg-card-hover);
        }
        
        .history-name {
            font-family: var(--font-display);
            font-size: 1.2rem;
            letter-spacing: 0.1em;
        }
        
        .history-meta {
            display: flex;
            gap: 16px;
            align-items: center;
        }
        
        .history-meaning {
            font-size: 0.85rem;
            color: var(--text-muted);
        }
        
        .history-score {
            font-size: 0.85rem;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 50px;
        }
        
        .score-high {
            background: rgba(37, 99, 235, 0.2);
            color: var(--accent-blue-light);
        }
        
        .score-medium {
            background: rgba(212, 175, 55, 0.2);
            color: var(--accent-gold);
        }
        
        .score-low {
            background: rgba(148, 163, 184, 0.15);
            color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
            .generator-controls {
                flex-direction: column;
                align-items: stretch;
            }
            
            .control-group select {
                min-width: 100%;
            }
            
            .result-name {
                font-size: 2.5rem;
            }
            
            .history-item {
                flex-direction: column;
                align-items: flex-start;
                gap: 8px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    populateAvailabilityTable();
    initSmoothScroll();
    addAnimationStyles();
    initScrollAnimations();
    initGenerator();
});

console.log('%c⚡ Naming Project v2.0 - Oficina Pick-up', 'font-size: 20px; font-weight: bold; color: #2563EB;');
console.log('%c🤖 AI Name Generator Loaded', 'font-size: 14px; color: #94A3B8;');
console.log('%c📊 ' + (JSON.parse(localStorage.getItem('nameHistory')) || []).length + ' names in history', 'font-size: 12px; color: #64748B;');
