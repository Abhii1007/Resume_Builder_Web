// Common functions for Resume Builder

function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('resumeData');
    window.location.href = 'login.html';
}

function isLoggedIn() {
    return localStorage.getItem('loggedIn') === 'true';
}

function getUsername() {
    return localStorage.getItem('username');
}

// Theme toggle functionality
function initializeThemeToggle() {
    const themeToggle = $('#themeToggle');
    const body = $('body');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.addClass('dark-mode');
        themeToggle.find('i').removeClass('fa-moon').addClass('fa-sun');
    }

    themeToggle.on('click', function() {
        body.toggleClass('dark-mode');
        const isDark = body.hasClass('dark-mode');
        const icon = themeToggle.find('i');
        if (isDark) {
            icon.removeClass('fa-moon').addClass('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Add logout button to navbar if needed
$(document).ready(function() {
    if (isLoggedIn()) {
        // Add logout button
        $('.navbar-nav').append('<li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout</a></li>');
    }

    // Initialize theme toggle for all pages
    initializeThemeToggle();
});
