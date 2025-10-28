$(document).ready(function() {
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        const username = $('#username').val();
        const password = $('#password').val();

        if (username && password) {
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('username', username);
            window.location.href = 'html/dashboard.html';
        }
    });

    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        const username = $('#regUsername').val();
        const password = $('#regPassword').val();
        const confirmPassword = $('#confirmPassword').val();

        if (password !== confirmPassword) {
            $('#registerErrorMessage').text('Passwords do not match.').show();
            return;
        }

        if (username && password) {
            localStorage.setItem('username', username);
            localStorage.setItem('password', password);
            $('#registerModal').modal('hide');
            $('#errorMessage').text('Registration successful! Please login.').show();
        }
    });

    $('#forgotPasswordLink').on('click', function(e) {
        e.preventDefault();
        $('#forgotPasswordModal').modal('show');
    });

    $('#forgotPasswordForm').on('submit', function(e) {
        e.preventDefault();
        const email = $('#email').val();
        if (email) {
            alert('Password reset link sent to ' + email);
            $('#forgotPasswordModal').modal('hide');
        }
    });
});
