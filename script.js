// data for the periodic table
// format: [atomic_number, symbol, name, group, period, category, electronegativity, atomic_radius (pm)]
const periodicData = [
    [1, "H", "Hidrógeno", 1, 1, "nonmetal", 2.2, 25],
    [2, "He", "Helio", 18, 1, "metal", "-", 120],
    [3, "Li", "Litio", 1, 2, "metal", 0.98, 145],
    [4, "Be", "Berilio", 2, 2, "metal", 1.57, 105],
    [5, "B", "Boro", 13, 2, "metalloid", 2.04, 85],
    [6, "C", "Carbono", 14, 2, "nonmetal", 2.55, 70],
    [7, "N", "Nitrógeno", 15, 2, "nonmetal", 3.04, 65],
    [8, "O", "Oxígeno", 16, 2, "nonmetal", 3.44, 60],
    [9, "F", "Flúor", 17, 2, "nonmetal", 3.98, 50],
    [10, "Ne", "Neón", 18, 2, "nonmetal", "-", 160],
    [11, "Na", "Sodio", 1, 3, "metal", 0.93, 180],
    [12, "Mg", "Magnesio", 2, 3, "metal", 1.31, 150],
    [13, "Al", "Aluminio", 13, 3, "metal", 1.61, 125],
    [14, "Si", "Silicio", 14, 3, "metalloid", 1.9, 110],
    [15, "P", "Fósforo", 15, 3, "nonmetal", 2.19, 100],
    [16, "S", "Azufre", 16, 3, "nonmetal", 2.58, 100],
    [17, "Cl", "Cloro", 17, 3, "nonmetal", 3.16, 100],
    [18, "Ar", "Argón", 18, 3, "nonmetal", "-", 71],
    [19, "K", "Potasio", 1, 4, "metal", 0.82, 220],
    [20, "Ca", "Calcio", 2, 4, "metal", 1.0, 180],
    [21, "Sc", "Escandio", 3, 4, "metal", 1.36, 160],
    [22, "Ti", "Titanio", 4, 4, "metal", 1.54, 140],
    [23, "V", "Vanadio", 5, 4, "metal", 1.63, 135],
    [24, "Cr", "Cromo", 6, 4, "metal", 1.66, 140],
    [25, "Mn", "Manganeso", 7, 4, "metal", 1.55, 140],
    [26, "Fe", "Hierro", 8, 4, "metal", 1.83, 140],
    [27, "Co", "Cobalto", 9, 4, "metal", 1.88, 135],
    [28, "Ni", "Níquel", 10, 4, "metal", 1.91, 135],
    [29, "Cu", "Cobre", 11, 4, "metal", 1.9, 135],
    [30, "Zn", "Zinc", 12, 4, "metal", 1.65, 135],
    [31, "Ga", "Galio", 13, 4, "metal", 1.81, 130],
    [32, "Ge", "Germanio", 14, 4, "metalloid", 2.01, 125],
    [33, "As", "Arsénico", 15, 4, "metalloid", 2.18, 115],
    [34, "Se", "Selenio", 16, 4, "nonmetal", 2.55, 115],
    [35, "Br", "Bromo", 17, 4, "nonmetal", 2.96, 115],
    [36, "Kr", "Kriptón", 18, 4, "nonmetal", "-", 117],
    [37, "Rb", "Rubidio", 1, 5, "metal", 0.82, 235],
    [38, "Sr", "Estroncio", 2, 5, "metal", 0.95, 200],
    [39, "Y", "Itrio", 3, 5, "metal", 1.22, 180],
    [40, "Zr", "Circonio", 4, 5, "metal", 1.33, 155],
    [41, "Nb", "Niobio", 5, 5, "metal", 1.6, 145],
    [42, "Mo", "Molibdeno", 6, 5, "metal", 2.16, 145],
    [43, "Tc", "Tecnecio", 7, 5, "metal", 2.1, 135],
    [44, "Ru", "Rutenio", 8, 5, "metal", 2.2, 130],
    [45, "Rh", "Rodio", 9, 5, "metal", 2.28, 135],
    [46, "Pd", "Paladio", 10, 5, "metal", 2.2, 140],
    [47, "Ag", "Plata", 11, 5, "metal", 1.93, 160],
    [48, "Cd", "Cadmio", 12, 5, "metal", 1.69, 155],
    [49, "In", "Indio", 13, 5, "metal", 1.78, 155],
    [50, "Sn", "Estaño", 14, 5, "metal", 1.96, 145],
    [51, "Sb", "Antimonio", 15, 5, "metalloid", 2.05, 145],
    [52, "Te", "Telurio", 16, 5, "metalloid", 2.1, 140],
    [53, "I", "Yodo", 17, 5, "nonmetal", 2.66, 140],
    [54, "Xe", "Xenón", 18, 5, "nonmetal", 2.6, 131],
    [55, "Cs", "Cesio", 1, 6, "metal", 0.79, 260],
    [56, "Ba", "Bario", 2, 6, "metal", 0.89, 215],
    [57, "La", "Lantano", 4, 9, "metal", 1.1, 195],
    [58, "Ce", "Cerio", 5, 9, "metal", 1.12, 185],
    [59, "Pr", "Praseodimio", 6, 9, "metal", 1.13, 185],
    [60, "Nd", "Neodimio", 7, 9, "metal", 1.14, 185],
    [61, "Pm", "Prometio", 8, 9, "metal", "-", 185],
    [62, "Sm", "Samario", 9, 9, "metal", 1.17, 185],
    [63, "Eu", "Europio", 10, 9, "metal", "-", 185],
    [64, "Gd", "Gadolinio", 11, 9, "metal", 1.2, 180],
    [65, "Tb", "Terbio", 12, 9, "metal", "-", 175],
    [66, "Dy", "Disprosio", 13, 9, "metal", 1.22, 175],
    [67, "Ho", "Holmio", 14, 9, "metal", 1.23, 175],
    [68, "Er", "Erbio", 15, 9, "metal", 1.24, 175],
    [69, "Tm", "Tulio", 16, 9, "metal", 1.25, 175],
    [70, "Yb", "Iterbio", 17, 9, "metal", "-", 175],
    [71, "Lu", "Lutecio", 18, 9, "metal", 1.0, 175],
    [72, "Hf", "Hafnio", 4, 6, "metal", 1.3, 155],
    [73, "Ta", "Tántalo", 5, 6, "metal", 1.5, 145],
    [74, "W", "Wolframio", 6, 6, "metal", 1.7, 135],
    [75, "Re", "Renio", 7, 6, "metal", 1.9, 135],
    [76, "Os", "Osmio", 8, 6, "metal", 2.2, 130],
    [77, "Ir", "Iridio", 9, 6, "metal", 2.2, 135],
    [78, "Pt", "Platino", 10, 6, "metal", 2.2, 135],
    [79, "Au", "Oro", 11, 6, "metal", 2.4, 135],
    [80, "Hg", "Mercurio", 12, 6, "metal", 1.9, 150],
    [81, "Tl", "Talio", 13, 6, "metal", 1.8, 190],
    [82, "Pb", "Plomo", 14, 6, "metal", 1.8, 180],
    [83, "Bi", "Bismuto", 15, 6, "metal", 1.9, 160],
    [84, "Po", "Polonio", 16, 6, "metalloid", 2.0, 190],
    [85, "At", "Astato", 17, 6, "metalloid", 2.2, 147],
    [86, "Rn", "Radón", 18, 6, "nonmetal", "-", 142],
    [87, "Fr", "Francio", 1, 7, "metal", 0.7, 223],
    [88, "Ra", "Radio", 2, 7, "metal", 0.9, 215],
    [89, "Ac", "Actinio", 4, 10, "metal", 1.1, 195],
    [90, "Th", "Torio", 5, 10, "metal", 1.3, 180],
    [91, "Pa", "Protactinio", 6, 10, "metal", 1.5, 180],
    [92, "U", "Uranio", 7, 10, "metal", 1.7, 175],
    [93, "Np", "Neptunio", 8, 10, "metal", 1.3, 175],
    [94, "Pu", "Plutonio", 9, 10, "metal", 1.3, 175],
    [95, "Am", "Americio", 10, 10, "metal", "-", 175],
    [96, "Cm", "Curio", 11, 10, "metal", "-", 166],
    [97, "Bk", "Berkelio", 12, 10, "metal", "-", 168],
    [98, "Cf", "Californio", 13, 10, "metal", "-", 168],
    [99, "Es", "Einstenio", 14, 10, "metal", "-", 165],
    [100, "Fm", "Fermio", 15, 10, "metal", "-", 167],
    [101, "Md", "Mendelevio", 16, 10, "metal", "-", 173],
    [102, "No", "Nobelio", 17, 10, "metal", "-", 176],
    [103, "Lr", "Laurencio", 18, 10, "metal", "-", 161],
    [104, "Rf", "Rutherfordio", 4, 7, "metal", "-", 157],
    [105, "Db", "Dubnio", 5, 7, "metal", "-", 149],
    [106, "Sg", "Seaborgio", 6, 7, "metal", "-", 143],
    [107, "Bh", "Bohrio", 7, 7, "metal", "-", 141],
    [108, "Hs", "Hassio", 8, 7, "metal", "-", 134],
    [109, "Mt", "Meitnerio", 9, 7, "metal", "-", 129],
    [110, "Ds", "Darmstadtio", 10, 7, "metal", "-", 128],
    [111, "Rg", "Roentgenio", 11, 7, "metal", "-", 121],
    [112, "Cn", "Copernicio", 12, 7, "metal", "-", 122],
    [113, "Nh", "Nihonio", 13, 7, "metal", "-", 136],
    [114, "Fl", "Flerovio", 14, 7, "metal", "-", 143],
    [115, "Mc", "Moscovio", 15, 7, "metal", "-", 162],
    [116, "Lv", "Livermorio", 16, 7, "metal", "-", 175],
    [117, "Ts", "Teneso", 17, 7, "nonmetal", "-", 165],
    [118, "Og", "Oganesón", 18, 7, "nonmetal", "-", 157]
];

document.addEventListener('DOMContentLoaded', () => {
    initPeriodicTable();
    initScrollReveal();
    initQuiz();
});

// -- Periodic Table Logic --
function initPeriodicTable() {
    const tableEl = document.getElementById('periodic-table');
    
    // Create elements and place them in grid
    periodicData.forEach(data => {
        const [num, sym, name, group, period, cat, en, rad] = data;
        
        const elDiv = document.createElement('div');
        elDiv.className = `element ${cat}`;
        elDiv.style.gridColumn = group;
        elDiv.style.gridRow = period;
        
        elDiv.innerHTML = `
            <span class="el-num">${num}</span>
            <span class="el-sym">${sym}</span>
            <span class="el-name">${name}</span>
        `;
        
        // Hover effects to update panel
        elDiv.addEventListener('mouseenter', () => updateInfoPanel(data));
        
        tableEl.appendChild(elDiv);
    });
}

function updateInfoPanel(data) {
    const [num, sym, name, group, period, cat, en, rad] = data;
    
    document.querySelector('#element-panel h3').classList.add('hidden');
    document.getElementById('info-content').classList.remove('hidden');
    
    document.getElementById('info-num').textContent = num;
    document.getElementById('info-sym').textContent = sym;
    document.getElementById('info-name').textContent = name;
    
    const catNames = { "metal": "Metal", "nonmetal": "No Metal", "metalloid": "Metaloide" };
    document.getElementById('info-cat').textContent = catNames[cat] || cat;
    document.getElementById('info-el').textContent = en;
    document.getElementById('info-rad').textContent = rad !== '-' ? `${rad} pm` : '-';
}

// -- Quiz Logic --
const questions = [
    {
        q: "Si la diferencia de electronegatividad (Δχ) entre dos átomos es 2.3, ¿qué tipo de enlace se forma?",
        options: ["Covalente Polar", "Covalente No Polar", "Iónico", "Metálico"],
        answer: 2,
        explanation: "Correcto. Si Δχ > 1.7, hay transferencia de electrones (Enlace Iónico)."
    },
    {
        q: "Según la teoría VSEPR, ¿cuál es la geometría de la molécula de metano (CH4)?",
        options: ["Lineal", "Trigonal Plana", "Angular", "Tetraédrica"],
        answer: 3,
        explanation: "Correcto. Tiene 4 pares de electrones enlazantes que se repelen, formando un tetraedro (109.5°)."
    },
    {
        q: "¿Por qué los compuestos iónicos sólidos NO conducen la electricidad?",
        options: ["Porque no tienen electrones libres; los iones están fijos en la red cristalina", "Porque están formados por no metales", "Porque comparten electrones equitativamente", "Porque su Δχ es muy baja"],
        answer: 0,
        explanation: "Correcto. Para conducir, necesitan estar fundidos o disueltos en agua para liberar los iones."
    }
];

let currentQuestion = 0;
let score = 0;

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('quiz-block').classList.remove('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    loadQuestion();
}

function loadQuestion() {
    const qData = questions[currentQuestion];
    document.getElementById('question-text').textContent = `${currentQuestion + 1}. ${qData.q}`;
    
    // Update progress
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('quiz-progress').style.width = `${progress}%`;
    
    const optionsGrid = document.getElementById('options-grid');
    optionsGrid.innerHTML = '';
    
    document.getElementById('quiz-feedback').classList.add('hidden');
    
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(index, btn);
        optionsGrid.appendChild(btn);
    });
}

function selectAnswer(selectedIndex, btnElement) {
    const qData = questions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    // Disable all buttons
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    const feedbackEl = document.getElementById('quiz-feedback');
    feedbackEl.classList.remove('hidden', 'success', 'error');
    
    if (selectedIndex === qData.answer) {
        btnElement.classList.add('correct');
        feedbackEl.classList.add('success');
        feedbackEl.innerHTML = `<i class="fas fa-check-circle"></i> ${qData.explanation}`;
        score++;
    } else {
        btnElement.classList.add('wrong');
        options[qData.answer].classList.add('correct');
        feedbackEl.classList.add('error');
        feedbackEl.innerHTML = `<i class="fas fa-times-circle"></i> Incorrecto. ${qData.explanation}`;
    }
    
    // Next question button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-primary mt-1';
    nextBtn.textContent = currentQuestion < questions.length - 1 ? "Siguiente Pregunta" : "Ver Resultados";
    nextBtn.onclick = () => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    };
    feedbackEl.appendChild(document.createElement('br'));
    feedbackEl.appendChild(nextBtn);
}

function showResults() {
    document.getElementById('quiz-progress').style.width = `100%`;
    document.getElementById('quiz-block').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');
    document.getElementById('score-display').textContent = score;
}

// -- Scroll Reveal Animation --
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver(revealCallback, observerOptions);
    
    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}
