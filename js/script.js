// Quiz State
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let answered = false;
let currentCategory = '';
let currentDifficulty = '';
let userAnswers = [];

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const elements = {
    category: document.getElementById('category'),
    difficulty: document.getElementById('difficulty'),
    startBtn: document.getElementById('start-btn'),
    currentQ: document.getElementById('current-q'),
    totalQ: document.getElementById('total-q'),
    currentCategory: document.getElementById('current-category'),
    progressFill: document.getElementById('progress-fill'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    score: document.getElementById('score'),
    nextBtn: document.getElementById('next-btn'),
    finalScore: document.getElementById('final-score'),
    resultMessage: document.getElementById('result-message'),
    correctCount: document.getElementById('correct-count'),
    accuracy: document.getElementById('accuracy'),
    restartBtn: document.getElementById('restart-btn'),
    homeBtn: document.getElementById('home-btn'),
    reviewBtn: document.getElementById('review-btn')
};

// ── Utilities ──────────────────────────────────────────────────────────────

function showScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getCategoryName(category) {
    const names = { general: 'General', science: 'Science', history: 'History', geography: 'Geography', technology: 'Technology' };
    return names[category] || category;
}

function getResultMessage(score, total) {
    const pct = (score / total) * 100;
    if (pct === 100) return "Perfect score! You're a genius!";
    if (pct >= 80)  return "Excellent work! You really know your stuff!";
    if (pct >= 60)  return "Good job! Keep learning!";
    if (pct >= 40)  return "Not bad! Room for improvement.";
    return "Keep practicing! You'll do better next time.";
}

function getSession() {
    return JSON.parse(localStorage.getItem('quizSession') || sessionStorage.getItem('quizSession') || 'null');
}

// ── Persist results ────────────────────────────────────────────────────────

function saveGameResult() {
    const result = {
        date: new Date().toISOString(),
        category: currentCategory,
        difficulty: currentDifficulty,
        score,
        total: currentQuestions.length,
        accuracy: Math.round((score / currentQuestions.length) * 100)
    };

    // Global history (for non-logged-in backward compat)
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    history.push(result);
    localStorage.setItem('quizHistory', JSON.stringify(history));

    // Per-user history + leaderboard stats
    const session = getSession();
    if (session && session.loggedIn && session.email) {
        const key = `quizUserHistory_${session.email}`;
        const userHistory = JSON.parse(localStorage.getItem(key) || '[]');
        userHistory.push(result);
        localStorage.setItem(key, JSON.stringify(userHistory));

        const statsKey = `quizUserStats_${session.email}`;
        const stats = JSON.parse(localStorage.getItem(statsKey) || JSON.stringify({
            name: session.name, email: session.email,
            totalGames: 0, totalScore: 0, totalQuestions: 0, bestScore: 0, bestAccuracy: 0
        }));
        stats.name = session.name;
        stats.totalGames    += 1;
        stats.totalScore    += score;
        stats.totalQuestions += currentQuestions.length;
        if (score > stats.bestScore) stats.bestScore = score;
        const acc = Math.round((score / currentQuestions.length) * 100);
        if (acc > stats.bestAccuracy) stats.bestAccuracy = acc;
        localStorage.setItem(statsKey, JSON.stringify(stats));

        const registry = JSON.parse(localStorage.getItem('quizLeaderboardRegistry') || '[]');
        if (!registry.includes(session.email)) {
            registry.push(session.email);
            localStorage.setItem('quizLeaderboardRegistry', JSON.stringify(registry));
        }
    }
}

// ── Quiz flow ──────────────────────────────────────────────────────────────

function startQuiz() {
    SFX.start();

    currentCategory   = elements.category.value;
    currentDifficulty = elements.difficulty.value;

    // Pick the difficulty-specific question pool
    const pool = quizData[currentCategory][currentDifficulty];
    currentQuestions  = shuffleArray(pool).slice(0, 10);

    // Reset state
    currentQuestionIndex = 0;
    score       = 0;
    userAnswers = [];

    elements.totalQ.textContent          = currentQuestions.length;
    elements.currentCategory.textContent = getCategoryName(currentCategory);
    elements.score.textContent           = '0';

    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    answered      = false;
    selectedOption = null;

    elements.currentQ.textContent = currentQuestionIndex + 1;
    elements.progressFill.style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
    elements.questionText.textContent = question.question;
    elements.optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-letter">${letters[index]}</span><span class="option-text">${option}</span>`;
        btn.addEventListener('click', () => selectOption(index));
        elements.optionsContainer.appendChild(btn);
    });

    elements.nextBtn.disabled   = true;
    elements.nextBtn.textContent = currentQuestionIndex === currentQuestions.length - 1 ? 'Finish' : 'Next';
}

function selectOption(index) {
    if (answered) return;
    answered      = true;
    selectedOption = index;

    SFX.select();

    const question = currentQuestions[currentQuestionIndex];
    const buttons  = elements.optionsContainer.querySelectorAll('.option-btn');

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === question.correct)            btn.classList.add('correct');
        else if (i === index)                  btn.classList.add('incorrect');
    });

    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedIndex: index,
        correctIndex:  question.correct,
        isCorrect:     index === question.correct
    });

    if (index === question.correct) {
        score++;
        elements.score.textContent = score;
        SFX.correct();
    } else {
        SFX.incorrect();
    }

    elements.nextBtn.disabled = false;
}

function nextQuestion() {
    SFX.next();
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const total    = currentQuestions.length;
    const accuracy = Math.round((score / total) * 100);

    elements.finalScore.textContent   = score;
    elements.correctCount.textContent = score;
    elements.accuracy.textContent     = `${accuracy}%`;
    elements.resultMessage.textContent = getResultMessage(score, total);

    saveGameResult();
    showScreen('result');
    SFX.complete();
}

function restartQuiz() { startQuiz(); }
function goHome()       { showScreen('start'); }

// ── Review Answers Modal ───────────────────────────────────────────────────

function openReviewModal() {
    SFX.modalOpen();

    const body    = document.getElementById('review-body');
    const letters = ['A', 'B', 'C', 'D'];
    body.innerHTML = '';

    currentQuestions.forEach((question, qIndex) => {
        const ua          = userAnswers[qIndex];
        const selectedIdx = ua ? ua.selectedIndex : -1;
        const isCorrect   = ua ? ua.isCorrect : false;

        const card = document.createElement('div');
        card.className = 'review-card';

        const resultBadge = isCorrect
            ? `<span class="review-badge review-badge-correct">✓ Correct</span>`
            : `<span class="review-badge review-badge-incorrect">✗ Incorrect</span>`;

        let optionsHTML = '';
        question.options.forEach((opt, oIndex) => {
            let cls = 'review-option', tag = '';
            if (oIndex === question.correct) {
                cls += ' review-option-correct';
                tag = oIndex === selectedIdx
                    ? '<span class="review-option-tag">Your answer</span>'
                    : '<span class="review-option-tag">Correct answer</span>';
            } else if (oIndex === selectedIdx && !isCorrect) {
                cls += ' review-option-incorrect';
                tag = '<span class="review-option-tag">Your answer</span>';
            }
            optionsHTML += `
                <div class="${cls}">
                    <span class="review-option-letter">${letters[oIndex]}</span>
                    <span class="review-option-text">${opt}</span>
                    ${tag}
                </div>`;
        });

        card.innerHTML = `
            <div class="review-card-header">
                <span class="review-q-number">Q${qIndex + 1}</span>
                ${resultBadge}
            </div>
            <p class="review-question-text">${question.question}</p>
            <div class="review-options">${optionsHTML}</div>`;

        body.appendChild(card);
    });

    document.getElementById('review-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
    SFX.modalClose();
    document.getElementById('review-modal').classList.remove('active');
    document.body.style.overflow = '';
}

// ── Event Listeners ────────────────────────────────────────────────────────

elements.startBtn.addEventListener('click',  startQuiz);
elements.nextBtn.addEventListener('click',   nextQuestion);
elements.restartBtn.addEventListener('click', restartQuiz);
elements.homeBtn.addEventListener('click',   goHome);
elements.reviewBtn.addEventListener('click', openReviewModal);
document.getElementById('review-close-btn').addEventListener('click', closeReviewModal);
document.getElementById('review-backdrop').addEventListener('click',  closeReviewModal);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeReviewModal(); return; }
    if (!screens.quiz.classList.contains('active')) return;
    if (answered) return;
    const key = parseInt(e.key);
    if (key >= 1 && key <= 4) selectOption(key - 1);
});

// Initialize
showScreen('start');
