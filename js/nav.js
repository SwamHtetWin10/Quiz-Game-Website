// Shared navigation state — included on every page
(function () {
    function getSession() {
        return JSON.parse(
            localStorage.getItem('quizSession') ||
            sessionStorage.getItem('quizSession') ||
            'null'
        );
    }

    function updateNav() {
        const session = getSession();
        const profileLink = document.getElementById('nav-profile-link');
        const loginLink = document.getElementById('nav-login-link');

        if (!profileLink || !loginLink) return;

        if (session && session.loggedIn) {
            // Show first name on Profile link
            const firstName = (session.name || 'Profile').split(' ')[0];
            profileLink.textContent = firstName;
            profileLink.style.display = '';
            loginLink.style.display = 'none';
        } else {
            profileLink.style.display = 'none';
            loginLink.style.display = '';
        }
    }

    document.addEventListener('DOMContentLoaded', updateNav);
    // Also run immediately in case DOM is already ready
    if (document.readyState !== 'loading') updateNav();
})();
