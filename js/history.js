// History Page JavaScript

// DOM Elements
const historyTbody    = document.getElementById('history-tbody');
const emptyState      = document.getElementById('empty-state');
const historyTable    = document.getElementById('history-table');
const clearHistoryBtn = document.getElementById('clear-history');
const totalGamesEl    = document.getElementById('total-games');
const avgScoreEl      = document.getElementById('avg-score');
const bestScoreEl     = document.getElementById('best-score');

// ── Session helpers ────────────────────────────────────────────────────────

function getSession() {
    return JSON.parse(
        localStorage.getItem('quizSession') ||
        sessionStorage.getItem('quizSession') ||
        'null'
    );
}

// Returns the localStorage key for the current user's history.
// Logged-in users: user-scoped key. Guests: global key.
function getHistoryKey() {
    const session = getSession();
    return session && session.loggedIn && session.email
        ? `quizUserHistory_${session.email}`
        : 'quizHistory';
}

function getHistory() {
    return JSON.parse(localStorage.getItem(getHistoryKey()) || '[]');
}

function saveHistory(history) {
    localStorage.setItem(getHistoryKey(), JSON.stringify(history));
}

// ── Formatters ─────────────────────────────────────────────────────────────

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    });
}

function getScoreBadgeClass(score, total) {
    const pct = (score / total) * 100;
    if (pct >= 80) return 'high';
    if (pct >= 50) return 'medium';
    return 'low';
}

function getCategoryName(category) {
    const names = { general: 'General', science: 'Science', history: 'History', geography: 'Geography', technology: 'Technology' };
    return names[category] || category;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── Render ─────────────────────────────────────────────────────────────────

function renderHistory() {
    const history = getHistory();

    // Update heading to reflect whose history this is
    const session  = getSession();
    const titleEl  = document.querySelector('.history-table-title');
    if (titleEl) {
        titleEl.textContent = session && session.loggedIn
            ? 'Your Games'
            : 'Recent Games';
    }

    if (history.length === 0) {
        historyTable.style.display = 'none';
        emptyState.classList.add('active');
        updateStats(history);
        return;
    }

    historyTable.style.display = 'table';
    emptyState.classList.remove('active');

    const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));

    historyTbody.innerHTML = sorted.map(game => `
        <tr>
            <td>${formatDate(game.date)}</td>
            <td>${getCategoryName(game.category)}</td>
            <td>${capitalize(game.difficulty)}</td>
            <td>
                <span class="score-badge ${getScoreBadgeClass(game.score, game.total)}">
                    ${game.score}/${game.total}
                </span>
            </td>
            <td>${game.accuracy}%</td>
        </tr>
    `).join('');

    updateStats(history);
}

function updateStats(history) {
    if (history.length === 0) {
        totalGamesEl.textContent = '0';
        avgScoreEl.textContent   = '0%';
        bestScoreEl.textContent  = '0';
        return;
    }

    totalGamesEl.textContent = history.length;

    const totalScore     = history.reduce((s, g) => s + g.score, 0);
    const totalQuestions = history.reduce((s, g) => s + g.total,  0);
    avgScoreEl.textContent = `${Math.round((totalScore / totalQuestions) * 100)}%`;

    bestScoreEl.textContent = Math.max(...history.map(g => g.score));
}

// ── Clear ──────────────────────────────────────────────────────────────────

function clearHistory() {
    const session = getSession();
    const label   = session && session.loggedIn ? 'your' : 'all';
    if (confirm(`Are you sure you want to clear ${label} history? This cannot be undone.`)) {
        localStorage.removeItem(getHistoryKey());
        renderHistory();
    }
}

// ── Init ───────────────────────────────────────────────────────────────────

clearHistoryBtn.addEventListener('click', clearHistory);
document.addEventListener('DOMContentLoaded', renderHistory);
