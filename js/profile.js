// Profile Page Logic

const AVATARS = ['🦊','🐺','🦁','🐯','🐻','🐼','🐸','🦋','🐉','🦄','🌟','⚡','🔥','🌊','🌿'];

function getSession() {
    return JSON.parse(
        localStorage.getItem('quizSession') ||
        sessionStorage.getItem('quizSession') ||
        'null'
    );
}

function getCategoryName(cat) {
    const map = { general:'General Knowledge', science:'Science', history:'History', geography:'Geography', technology:'Technology' };
    return map[cat] || cat;
}

function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' });
}

function getScoreBadgeClass(acc) {
    if (acc >= 80) return 'high';
    if (acc >= 50) return 'medium';
    return 'low';
}

function loadProfile() {
    const session = getSession();

    if (!session || !session.loggedIn) {
        document.getElementById('not-logged-in').style.display = '';
        return;
    }

    document.getElementById('profile-content').style.display = '';

    // Get user record from quizUsers for createdAt
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    const user = users.find(u => u.email === session.email) || {};

    // Avatar
    const savedAvatar = localStorage.getItem(`quizAvatar_${session.email}`) || session.name.charAt(0).toUpperCase();
    document.getElementById('profile-avatar').textContent = savedAvatar;

    // Basic info
    document.getElementById('profile-name').textContent = session.name;
    document.getElementById('profile-email').textContent = session.email;
    document.getElementById('profile-member-since').textContent =
        user.createdAt ? `Member since ${formatDate(user.createdAt)}` : 'Member';

    // Load user-specific history
    const key = `quizUserHistory_${session.email}`;
    const history = JSON.parse(localStorage.getItem(key) || '[]');

    if (history.length === 0) {
        renderEmptyStats();
        renderRecentGames([]);
        return;
    }

    // Compute stats
    const totalGames = history.length;
    const totalScore = history.reduce((s, g) => s + g.score, 0);
    const totalQuestions = history.reduce((s, g) => s + g.total, 0);
    const avgAcc = Math.round((totalScore / totalQuestions) * 100);
    const bestScore = Math.max(...history.map(g => g.score));
    const bestTotal = history.find(g => g.score === bestScore)?.total || 10;

    document.getElementById('stat-games').textContent = totalGames;
    document.getElementById('stat-avg').textContent = avgAcc + '%';
    document.getElementById('stat-best').textContent = `${bestScore}/${bestTotal}`;
    document.getElementById('stat-correct').textContent = totalScore;

    // Favourite category
    const catCount = {};
    history.forEach(g => { catCount[g.category] = (catCount[g.category] || 0) + 1; });
    const favCat = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0];
    if (favCat) {
        document.getElementById('fav-category-name').textContent = getCategoryName(favCat[0]);
        document.getElementById('fav-category-sub').textContent = `${favCat[1]} game${favCat[1] > 1 ? 's' : ''} played`;
    }

    renderRecentGames(history.slice(-5).reverse());
}

function renderEmptyStats() {
    ['stat-games','stat-avg','stat-best','stat-correct'].forEach(id => {
        document.getElementById(id).textContent = id === 'stat-avg' ? '0%' : '0';
    });
}

function renderRecentGames(games) {
    const list = document.getElementById('recent-games-list');
    if (games.length === 0) {
        list.innerHTML = `
            <div class="empty-state active">
                <div class="empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                </div>
                <p class="empty-text">No games yet</p>
                <p class="empty-subtext">Start a quiz to see your history here!</p>
                <a href="index.html" class="btn btn-primary">Play Now</a>
            </div>`;
        return;
    }

    list.innerHTML = games.map(g => {
        const cls = getScoreBadgeClass(g.accuracy);
        return `
        <div class="recent-game-row">
            <div class="recent-game-meta">
                <span class="recent-game-cat">${getCategoryName(g.category)}</span>
                <span class="recent-game-diff diff-${g.difficulty}">${g.difficulty}</span>
            </div>
            <div class="recent-game-right">
                <span class="score-badge ${cls}">${g.score}/${g.total}</span>
                <span class="recent-game-date">${formatDate(g.date)}</span>
            </div>
        </div>`;
    }).join('');
}

// ── Avatar Picker ────────────────────────────────────────────────────────────

function openEditModal() {
    const session = getSession();
    document.getElementById('edit-name').value = session.name;

    const savedAvatar = localStorage.getItem(`quizAvatar_${session.email}`) || '';
    const picker = document.getElementById('avatar-picker');
    picker.innerHTML = AVATARS.map(emoji => `
        <button class="avatar-option${savedAvatar === emoji ? ' selected' : ''}" data-emoji="${emoji}">${emoji}</button>
    `).join('');

    picker.querySelectorAll('.avatar-option').forEach(btn => {
        btn.addEventListener('click', () => {
            picker.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    document.getElementById('edit-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeEditModal() {
    document.getElementById('edit-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function saveProfile() {
    const session = getSession();
    const newName = document.getElementById('edit-name').value.trim();
    if (!newName) { alert('Name cannot be empty.'); return; }

    const selectedBtn = document.querySelector('.avatar-option.selected');
    const newAvatar = selectedBtn ? selectedBtn.dataset.emoji : null;

    // Update session
    session.name = newName;
    if (localStorage.getItem('quizSession')) {
        localStorage.setItem('quizSession', JSON.stringify(session));
    } else {
        sessionStorage.setItem('quizSession', JSON.stringify(session));
    }

    // Update user record
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    const idx = users.findIndex(u => u.email === session.email);
    if (idx !== -1) { users[idx].name = newName; localStorage.setItem('quizUsers', JSON.stringify(users)); }

    // Save avatar
    if (newAvatar) localStorage.setItem(`quizAvatar_${session.email}`, newAvatar);

    closeEditModal();
    loadProfile();
}

function handleLogout() {
    localStorage.removeItem('quizSession');
    sessionStorage.removeItem('quizSession');
    window.location.href = 'login.html';
}

// Event Listeners
document.getElementById('edit-profile-btn').addEventListener('click', openEditModal);
document.getElementById('avatar-edit-btn').addEventListener('click', openEditModal);
document.getElementById('edit-close-btn').addEventListener('click', closeEditModal);
document.getElementById('edit-backdrop').addEventListener('click', closeEditModal);
document.getElementById('save-profile-btn').addEventListener('click', saveProfile);
document.getElementById('logout-btn').addEventListener('click', handleLogout);

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeEditModal(); });

// Init
loadProfile();
