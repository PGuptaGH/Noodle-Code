var form = document.getElementById('form');

form.onsubmit = function(event) {
    event.preventDefault();

    if (form.User.value === '') {
        alert('You must provide your Username!');
        return false;
    }
    if (form.email.value === '') {
        alert('You must provide your email address!');
        return false;
    }
    else if (form.password.value === '') {
        alert('You must provide a password!');
        return false;
    }
    else if (form.password.value !== form.confirmation.value) {
        alert('Your passwords do not match!');
        return false;
    }
    else if (!form.agreement.checked) {
        alert('You must agree to the terms and conditions!');
        return false;
    }

    window.location.href = 'search.html';
};