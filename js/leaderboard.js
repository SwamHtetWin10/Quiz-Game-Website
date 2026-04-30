// Leaderboard Page Logic

let currentSort = 'avgAccuracy';

function getSession() {
    return JSON.parse(
        localStorage.getItem('quizSession') ||
        sessionStorage.getItem('quizSession') ||
        'null'
    );
}

function getAllPlayerStats() {
    const registry = JSON.parse(localStorage.getItem('quizLeaderboardRegistry') || '[]');
    const players = [];

    registry.forEach(email => {
        const stats = JSON.parse(localStorage.getItem(`quizUserStats_${email}`) || 'null');
        if (!stats || stats.totalGames === 0) return;

        const avgAccuracy = stats.totalQuestions > 0
            ? Math.round((stats.totalScore / stats.totalQuestions) * 100)
            : 0;

        const avatar = localStorage.getItem(`quizAvatar_${email}`) || stats.name.charAt(0).toUpperCase();

        players.push({
            name: stats.name,
            email,
            avatar,
            totalGames: stats.totalGames,
            avgAccuracy,
            bestScore: stats.bestScore,
            bestAccuracy: stats.bestAccuracy
        });
    });

    return players;
}

function sortPlayers(players, sort) {
    return [...players].sort((a, b) => {
        if (sort === 'avgAccuracy') return b.avgAccuracy - a.avgAccuracy;
        if (sort === 'bestScore') return b.bestScore - a.bestScore;
        if (sort === 'totalGames') return b.totalGames - a.totalGames;
        return 0;
    });
}

function getMedalEmoji(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
}

function renderPodium(players) {
    const podium = document.getElementById('lb-podium');
    if (players.length === 0) { podium.innerHTML = ''; return; }

    // Arrange: 2nd | 1st | 3rd
    const slots = [
        players[1] || null,
        players[0] || null,
        players[2] || null
    ];
    const positions = [2, 1, 3];

    podium.innerHTML = slots.map((p, i) => {
        if (!p) return `<div class="podium-slot podium-slot-empty podium-pos-${positions[i]}"></div>`;
        const session = getSession();
        const isMe = session && session.email === p.email;
        return `
            <div class="podium-slot podium-pos-${positions[i]}${isMe ? ' podium-me' : ''}">
                <div class="podium-avatar">${p.avatar}</div>
                <div class="podium-medal">${getMedalEmoji(positions[i])}</div>
                <div class="podium-name">${p.name}${isMe ? ' <span class="podium-you">(you)</span>' : ''}</div>
                <div class="podium-stat">${currentSort === 'totalGames' ? p.totalGames + ' games' : currentSort === 'bestScore' ? p.bestScore + '/10' : p.avgAccuracy + '%'}</div>
                <div class="podium-base podium-base-${positions[i]}"></div>
            </div>`;
    }).join('');
}

function renderTable(players) {
    const tbody = document.getElementById('lb-tbody');
    const empty = document.getElementById('lb-empty');
    const tableEl = document.getElementById('lb-table');

    document.getElementById('lb-total-players').textContent =
        players.length + ' player' + (players.length !== 1 ? 's' : '');

    if (players.length === 0) {
        tableEl.style.display = 'none';
        empty.classList.add('active');
        return;
    }

    tableEl.style.display = '';
    empty.classList.remove('active');

    const session = getSession();

    tbody.innerHTML = players.map((p, i) => {
        const rank = i + 1;
        const medal = getMedalEmoji(rank);
        const isMe = session && session.email === p.email;
        const accCls = p.avgAccuracy >= 80 ? 'high' : p.avgAccuracy >= 50 ? 'medium' : 'low';

        return `
            <tr class="${isMe ? 'lb-row-me' : ''}">
                <td class="lb-rank">${medal || rank}</td>
                <td>
                    <div class="lb-player">
                        <span class="lb-player-avatar">${p.avatar}</span>
                        <span class="lb-player-name">${p.name}${isMe ? ' <span class="lb-you-tag">You</span>' : ''}</span>
                    </div>
                </td>
                <td>${p.totalGames}</td>
                <td><span class="score-badge ${accCls}">${p.avgAccuracy}%</span></td>
                <td>${p.bestScore}/10</td>
            </tr>`;
    }).join('');
}

function render() {
    const players = getAllPlayerStats();
    const sorted = sortPlayers(players, currentSort);
    renderPodium(sorted);
    renderTable(sorted);
}

// Sort controls
document.querySelectorAll('.lb-sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.lb-sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSort = btn.dataset.sort;
        render();
    });
});

// Init
render();
