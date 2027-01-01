// Header scroll state & mobile navigation
const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

function setMenuState(isOpen) {
  mainNav.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  setMenuState(!mainNav.classList.contains('open'));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuState(false));
});

// Dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal observer
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// Subjects Data & Filterable Grid
const subjects = [
  {
    id: 'anatomy',
    title: 'Human Anatomy',
    category: 'preclinical',
    tag: 'Pre-Clinical',
    modules: '8 modules',
    level: 'Foundations',
    summary: 'Regional osteology, neurovascular bundles, muscles, and high-yield clinical correlations.',
    syllabus: [
      ['Module 01', 'Upper Limb & Brachial Plexus'],
      ['Module 02', 'Lower Limb & Gait Mechanics'],
      ['Module 03', 'Thorax & Mediastinum'],
      ['Module 04', 'Abdomen, Pelvis & Perineum'],
      ['Module 05', 'Head, Neck & Cranial Nerves']
    ]
  },
  {
    id: 'physiology',
    title: 'Medical Physiology',
    category: 'preclinical',
    tag: 'Pre-Clinical',
    modules: '7 modules',
    level: 'Foundations',
    summary: 'Core homeostasis, membrane transport, autonomic signaling, and organ-level mechanics.',
    syllabus: [
      ['Module 01', 'Cell & Membrane Electrophysiology'],
      ['Module 02', 'Autonomic Nervous System'],
      ['Module 03', 'Pulmonary Mechanics & Gas Exchange'],
      ['Module 04', 'Renal Filtration & Acid–Base'],
      ['Module 05', 'Endocrine Feedback Axes']
    ]
  },
  {
    id: 'cardiology',
    title: 'Cardiovascular System',
    category: 'systems',
    tag: 'Organ Systems',
    modules: '6 modules',
    level: 'Core Block',
    summary: 'Hemodynamics, ECG interpretation, valvular disease, heart failure, and arrhythmias.',
    syllabus: [
      ['Module 01', 'Cardiac Cycle & Pressure-Volume Loops'],
      ['Module 02', 'ECG Essentials & Arrhythmias'],
      ['Module 03', 'Ischemic Heart Disease'],
      ['Module 04', 'Valvular Lesions & Murmurs'],
      ['Module 05', 'Heart Failure & Hypertension']
    ]
  },
  {
    id: 'pathology',
    title: 'Systemic Pathology',
    category: 'systems',
    tag: 'Organ Systems',
    modules: '9 modules',
    level: 'Core Block',
    summary: 'Mechanisms of cell injury, inflammation, neoplasia, and hallmark diagnostic findings.',
    syllabus: [
      ['Module 01', 'Cell Injury & Adaptation'],
      ['Module 02', 'Acute & Chronic Inflammation'],
      ['Module 03', 'Hemodynamic Disorders'],
      ['Module 04', 'Neoplasia & Tumor Markers'],
      ['Module 05', 'High-Yield Biopsy Patterns']
    ]
  },
  {
    id: 'pharmacology',
    title: 'Clinical Pharmacology',
    category: 'clinical',
    tag: 'Clinical Core',
    modules: '8 modules',
    level: 'Applied',
    summary: 'Mechanisms of action, therapeutic indications, key toxicities, and drug interactions.',
    syllabus: [
      ['Module 01', 'Pharmacokinetics & Dynamics'],
      ['Module 02', 'Autonomic & Cardiovascular Drugs'],
      ['Module 03', 'Antimicrobial Therapy'],
      ['Module 04', 'CNS & Analgesic Agents'],
      ['Module 05', 'Endocrine & Toxicology Review']
    ]
  },
  {
    id: 'microbiology',
    title: 'Medical Microbiology',
    category: 'clinical',
    tag: 'Clinical Core',
    modules: '7 modules',
    level: 'Applied',
    summary: 'Pathogen identification, virulence mechanisms, classic syndromes, and lab diagnostics.',
    syllabus: [
      ['Module 01', 'High-Yield Gram-Positive Bacteria'],
      ['Module 02', 'Gram-Negative Rods & Diplococci'],
      ['Module 03', 'Clinical Virology Essentials'],
      ['Module 04', 'Mycology & Opportunistic Infections'],
      ['Module 05', 'Diagnostic Staining & Culture']
    ]
  }
];

const subjectsGrid = document.getElementById('subjectsGrid');
const filterTabs = document.querySelectorAll('.filter-tab');

function renderSubjects(filter = 'all') {
  const filtered = filter === 'all'
    ? subjects
    : subjects.filter((subject) => subject.category === filter);

  subjectsGrid.innerHTML = filtered.map((subject) => `
    <article class="subject-card">
      <div class="subject-head">
        <span class="subject-badge">${subject.tag}</span>
        <span class="subject-modules">${subject.modules}</span>
      </div>
      <div>
        <h3>${subject.title}</h3>
        <p>${subject.summary}</p>
      </div>
      <div class="subject-footer">
        <span class="subject-level">${subject.level}</span>
        <button class="syllabus-btn" type="button" data-syllabus="${subject.id}">Preview syllabus →</button>
      </div>
    </article>
  `).join('');

  subjectsGrid.querySelectorAll('[data-syllabus]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = subjects.find((item) => item.id === btn.dataset.syllabus);
      if (!selected) return;
      openModal({
        eyebrow: `${selected.tag} · ${selected.modules}`,
        title: `${selected.title} Syllabus`,
        description: `${selected.summary} This is a sample module outline for the front-end prototype.`,
        items: selected.syllabus
      });
    });
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderSubjects(tab.dataset.filter);
  });
});

renderSubjects('all');

// Interactive Sample MCQ Quiz
const quizQuestions = [
  {
    subject: 'Anatomy',
    question: 'Following a fracture of the surgical neck of the humerus, a patient has difficulty abducting the arm beyond 15° and decreased sensation over the lateral shoulder. Which nerve is most likely injured?',
    options: [
      'Radial nerve',
      'Axillary nerve',
      'Musculocutaneous nerve',
      'Ulnar nerve'
    ],
    answer: 1,
    explanation: 'The axillary nerve travels close to the surgical neck of the humerus. It innervates the deltoid (abduction from 15° to 90°) and provides sensation over the lateral shoulder ("regimental badge" area).'
  },
  {
    subject: 'Cardiology',
    question: 'Which heart sound is classically generated during rapid passive ventricular filling in early diastole and can indicate volume overload in adults?',
    options: [
      'S1',
      'S2',
      'S3',
      'S4'
    ],
    answer: 2,
    explanation: 'S3 occurs in early diastole during rapid passive ventricular filling. While it can be physiologic in young athletes or pregnancy, in older adults it commonly suggests volume overload such as systolic heart failure.'
  },
  {
    subject: 'Pharmacology',
    question: 'A patient started on an ACE inhibitor for hypertension develops a persistent dry, non-productive cough. Increased levels of which mediator are primarily responsible?',
    options: [
      'Angiotensin II',
      'Aldosterone',
      'Bradykinin',
      'Renin'
    ],
    answer: 2,
    explanation: 'ACE normally degrades bradykinin. Inhibiting ACE causes bradykinin to accumulate in the airways, triggering the classic dry cough (and, rarely, angioedema).'
  },
  {
    subject: 'Microbiology',
    question: 'Which organism is the most common bacterial cause of typical community-acquired pneumonia in adults?',
    options: [
      'Streptococcus pneumoniae',
      'Mycoplasma pneumoniae',
      'Legionella pneumophila',
      'Klebsiella pneumoniae'
    ],
    answer: 0,
    explanation: 'Streptococcus pneumoniae (a lancet-shaped, Gram-positive diplococcus) remains the leading bacterial cause of typical community-acquired pneumonia across adult age groups.'
  }
];

const quizSubject = document.getElementById('quizSubject');
const quizCounter = document.getElementById('quizCounter');
const quizScore = document.getElementById('quizScore');
const quizProgress = document.getElementById('quizProgress');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizExplanation = document.getElementById('quizExplanation');
const explanationLabel = document.getElementById('explanationLabel');
const explanationText = document.getElementById('explanationText');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizResetBtn = document.getElementById('quizResetBtn');
const quizBody = document.getElementById('quizBody');
const quizComplete = document.getElementById('quizComplete');
const completeScoreText = document.getElementById('completeScoreText');
const completeTitle = document.getElementById('completeTitle');
const completeMessage = document.getElementById('completeMessage');
const quizRetryBtn = document.getElementById('quizRetryBtn');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const item = quizQuestions[currentQuestionIndex];
  const letters = ['A', 'B', 'C', 'D'];
  answered = false;

  quizBody.hidden = false;
  quizComplete.hidden = true;
  quizSubject.textContent = item.subject;
  quizCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
  quizScore.textContent = String(score);
  quizProgress.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
  quizQuestion.textContent = item.question;
  quizExplanation.hidden = true;
  quizExplanation.classList.remove('is-correct');
  quizNextBtn.disabled = true;
  quizNextBtn.textContent = currentQuestionIndex === quizQuestions.length - 1
    ? 'View summary →'
    : 'Next question →';

  quizOptions.innerHTML = item.options.map((opt, idx) => `
    <button class="quiz-option" type="button" data-option="${idx}">
      <span class="option-letter">${letters[idx]}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  quizOptions.querySelectorAll('.quiz-option').forEach((button) => {
    button.addEventListener('click', () => handleAnswer(Number(button.dataset.option)));
  });
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const item = quizQuestions[currentQuestionIndex];
  const isCorrect = selectedIndex === item.answer;
  if (isCorrect) {
    score += 1;
    quizScore.textContent = String(score);
  }

  quizOptions.querySelectorAll('.quiz-option').forEach((button, idx) => {
    button.disabled = true;
    if (idx === item.answer) button.classList.add('correct');
    if (idx === selectedIndex && !isCorrect) button.classList.add('incorrect');
  });

  explanationLabel.textContent = isCorrect ? 'Correct — Clinical Reasoning' : 'Not Quite — Clinical Reasoning';
  explanationText.textContent = item.explanation;
  quizExplanation.classList.toggle('is-correct', isCorrect);
  quizExplanation.hidden = false;
  quizNextBtn.disabled = false;
}

function showQuizSummary() {
  quizBody.hidden = true;
  quizComplete.hidden = false;
  completeScoreText.textContent = `${score}/${quizQuestions.length}`;

  if (score === quizQuestions.length) {
    completeTitle.textContent = 'Outstanding recall!';
    completeMessage.textContent = 'You answered every sample vignette accurately. Ready to dive deeper into a subject?';
  } else if (score >= 2) {
    completeTitle.textContent = 'Solid momentum!';
    completeMessage.textContent = 'Good grasp of the fundamentals. Review the clinical rationales and run another pass anytime.';
  } else {
    completeTitle.textContent = 'Great warm-up!';
    completeMessage.textContent = 'Every missed question is a high-yield takeaway. Retry the set to lock these concepts in.';
  }
}

function resetQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  renderQuestion();
}

quizNextBtn.addEventListener('click', () => {
  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    showQuizSummary();
  }
});

quizResetBtn.addEventListener('click', resetQuiz);
quizRetryBtn.addEventListener('click', resetQuiz);

renderQuestion();

// Study Materials & Community Modals
const modalContent = {
  community: {
    eyebrow: 'STUDENT COMMUNITY · PREVIEW',
    title: 'Learn together, not alone.',
    description: 'The Medcology community hub is planned for the next phase once backend accounts are connected. Here is what it will support:',
    items: [
      ['Case Discussion Threads', 'Step-by-step clinical reasoning'],
      ['Peer Mnemonics Vault', 'Student-contributed memory aids'],
      ['Study Rooms', 'Focused Pomodoro & revision groups'],
      ['Mentor Q&A', 'Clarify tough exam topics fast']
    ]
  },
  cranial: {
    eyebrow: 'HIGH-YIELD NOTE · NEUROANATOMY',
    title: 'Cranial Nerves Quick-Matrix',
    description: 'Sample high-yield summary card highlighting classic exam exit foramina and primary functions.',
    items: [
      ['CN I · Olfactory', 'Cribriform plate · Smell'],
      ['CN II · Optic', 'Optic canal · Vision'],
      ['CN III, IV, VI', 'Superior orbital fissure · Eye movement'],
      ['CN V (V1 / V2 / V3)', 'SOF / Rotundum / Ovale · Facial sensation & mastication'],
      ['CN VII · Facial', 'Internal acoustic meatus · Facial expression'],
      ['CN X · Vagus', 'Jugular foramen · Autonomic visceral supply']
    ]
  },
  murmurs: {
    eyebrow: 'HIGH-YIELD NOTE · CARDIOLOGY',
    title: 'Heart Murmurs & Bedside Timing',
    description: 'Quick timing overview for differentiating the most frequently tested valvular murmurs.',
    items: [
      ['Aortic Stenosis', 'Systolic crescendo-decrescendo · Right 2nd ICS'],
      ['Mitral Regurgitation', 'Holosystolic blowing · Apex → axilla'],
      ['Mitral Stenosis', 'Diastolic rumble + opening snap'],
      ['Aortic Regurgitation', 'Early diastolic decrescendo · Leaning forward'],
      ['MVP', 'Mid-systolic click · Late systolic murmur']
    ]
  },
  antibiotics: {
    eyebrow: 'HIGH-YIELD NOTE · PHARMACOLOGY',
    title: 'Antimicrobial Mechanisms Sheet',
    description: 'Major antibiotic classes grouped cleanly by their primary bacterial target.',
    items: [
      ['Cell Wall Synthesis', 'Beta-lactams, Vancomycin, Bacitracin'],
      ['30S Ribosome', 'Aminoglycosides, Tetracyclines'],
      ['50S Ribosome', 'Macrolides, Clindamycin, Linezolid'],
      ['DNA Gyrase / Synthesis', 'Fluoroquinolones, Metronidazole'],
      ['Folate Pathway', 'TMP-SMX (Sulfamethoxazole / Trimethoprim)']
    ]
  }
};

const modalBackdrop = document.getElementById('modalBackdrop');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalDismiss = document.getElementById('modalDismiss');
let lastFocusedElement = null;

function openModal({ eyebrow, title, description, items }) {
  lastFocusedElement = document.activeElement;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = `
    <p>${description}</p>
    <ul class="modal-list">
      ${items.map(([label, detail]) => `
        <li><strong>${label}</strong><span>${detail}</span></li>
      `).join('')}
    </ul>
  `;
  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll('[data-open-modal]').forEach((el) => {
  el.addEventListener('click', () => {
    const content = modalContent[el.dataset.openModal];
    if (content) openModal(content);
  });
});

document.querySelectorAll('[data-material]').forEach((el) => {
  el.addEventListener('click', () => {
    const content = modalContent[el.dataset.material];
    if (content) openModal(content);
  });
});

modalClose.addEventListener('click', closeModal);
modalDismiss.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
