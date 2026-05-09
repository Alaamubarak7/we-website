// ====== SERVINGS CALCULATOR ======
const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const servingsCount = document.getElementById('servingsCount');
const amounts = document.querySelectorAll('.amount');
let baseServings = 4, currentServings = 4;

if (increaseBtn) increaseBtn.addEventListener('click', () => { currentServings++; updateServings(); });
if (decreaseBtn) decreaseBtn.addEventListener('click', () => { if (currentServings > 1) { currentServings--; updateServings(); } });

function updateServings() {
    servingsCount.textContent = currentServings;
    amounts.forEach(amount => {
        const base = parseFloat(amount.getAttribute('data-base'));
        const newAmount = (base * currentServings / baseServings).toFixed(1);
        amount.textContent = newAmount % 1 === 0 ? parseInt(newAmount) : newAmount;
    });
}

// ====== STAR RATING ======
const stars = document.querySelectorAll('.star-rating i');
let selectedRating = 0;
stars.forEach(star => {
    star.addEventListener('mouseover', () => highlightStars(star.getAttribute('data-rating')));
    star.addEventListener('mouseout', () => highlightStars(selectedRating));
    star.addEventListener('click', () => { selectedRating = star.getAttribute('data-rating'); highlightStars(selectedRating); });
});
function highlightStars(rating) {
    stars.forEach(star => star.classList.toggle('active', star.getAttribute('data-rating') <= rating));
}

// ====== SUBMIT REVIEW ======
const submitReview = document.getElementById('submitReview');
const reviewText = document.getElementById('reviewText');
const reviewsList = document.getElementById('reviewsList');
if (submitReview) {
    submitReview.addEventListener('click', () => {
        if (selectedRating === 0) { alert('Please select a rating!'); return; }
        if (reviewText.value.trim() === '') { alert('Please write a review!'); return; }
        let starsHTML = '⭐'.repeat(selectedRating);
        const newReview = document.createElement('div');
        newReview.classList.add('review-item');
        newReview.innerHTML = `<div class="review-header"><strong>You</strong><span class="review-stars">${starsHTML}</span></div><p>${reviewText.value}</p>`;
        reviewsList.prepend(newReview);
        reviewText.value = '';
        selectedRating = 0;
        highlightStars(0);
        alert('Review submitted successfully! ⭐');
    });
}

// ====== REGISTER VALIDATION ======
const registerBtn = document.getElementById('registerBtn');
if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const agreeTerms = document.getElementById('agreeTerms');
        const fullnameError = document.getElementById('fullnameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const confirmError = document.getElementById('confirmError');
        const termsError = document.getElementById('termsError');

        fullnameError.textContent = emailError.textContent = passwordError.textContent = confirmError.textContent = termsError.textContent = '';
        fullname.classList.remove('error', 'success'); email.classList.remove('error', 'success'); password.classList.remove('error', 'success'); confirmPassword.classList.remove('error', 'success');
        let isValid = true;

        if (fullname.value.trim() === '') { fullnameError.textContent = '⚠️ Full name is required!'; fullname.classList.add('error'); isValid = false; }
        else if (fullname.value.trim().length < 3) { fullnameError.textContent = '⚠️ Name must be at least 3 characters!'; fullname.classList.add('error'); isValid = false; }
        else fullname.classList.add('success');

        if (email.value.trim() === '') { emailError.textContent = '⚠️ Email is required!'; email.classList.add('error'); isValid = false; }
        else if (!email.value.includes('@') || !email.value.includes('.')) { emailError.textContent = '⚠️ Please enter a valid email!'; email.classList.add('error'); isValid = false; }
        else email.classList.add('success');

        if (password.value.trim() === '') { passwordError.textContent = '⚠️ Password is required!'; password.classList.add('error'); isValid = false; }
        else if (password.value.length < 6) { passwordError.textContent = '⚠️ Password must be at least 6 characters!'; password.classList.add('error'); isValid = false; }
        else password.classList.add('success');

        if (confirmPassword.value.trim() === '') { confirmError.textContent = '⚠️ Please confirm your password!'; confirmPassword.classList.add('error'); isValid = false; }
        else if (confirmPassword.value !== password.value) { confirmError.textContent = '⚠️ Passwords do not match!'; confirmPassword.classList.add('error'); isValid = false; }
        else confirmPassword.classList.add('success');

        if (!agreeTerms.checked) { termsError.textContent = '⚠️ You must agree to the terms!'; isValid = false; }

        if (isValid) {
            registerBtn.textContent = 'Creating account...';
            registerBtn.disabled = true;
            setTimeout(() => {
                alert('Account created successfully! Welcome to YumYum! 🎉');
                window.location.href = 'login.html';
            }, 1500);
        }
    });
}

// Toggle confirm password
const toggleConfirm = document.getElementById('toggleConfirm');
if (toggleConfirm) {
    toggleConfirm.addEventListener('click', () => {
        const cp = document.getElementById('confirmPassword');
        const isPass = cp.type === 'password';
        cp.type = isPass ? 'text' : 'password';
        toggleConfirm.classList.toggle('fa-eye', !isPass);
        toggleConfirm.classList.toggle('fa-eye-slash', isPass);
    });
}

// ====== CONTACT VALIDATION ======
const contactBtn = document.getElementById('contactBtn');
if (contactBtn) {
    contactBtn.addEventListener('click', () => {
        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const subject = document.getElementById('contactSubject');
        const message = document.getElementById('contactMessage');
        const nameError = document.getElementById('contactNameError');
        const emailError = document.getElementById('contactEmailError');
        const subjectError = document.getElementById('contactSubjectError');
        const messageError = document.getElementById('contactMessageError');
        const successMessage = document.getElementById('successMessage');

        nameError.textContent = emailError.textContent = subjectError.textContent = messageError.textContent = '';
        name.classList.remove('error', 'success'); email.classList.remove('error', 'success'); subject.classList.remove('error', 'success');
        let isValid = true;

        if (name.value.trim() === '') { nameError.textContent = '⚠️ Name is required!'; name.classList.add('error'); isValid = false; }
        else name.classList.add('success');

        if (email.value.trim() === '') { emailError.textContent = '⚠️ Email is required!'; email.classList.add('error'); isValid = false; }
        else if (!email.value.includes('@') || !email.value.includes('.')) { emailError.textContent = '⚠️ Please enter a valid email!'; email.classList.add('error'); isValid = false; }
        else email.classList.add('success');

        if (subject.value.trim() === '') { subjectError.textContent = '⚠️ Subject is required!'; subject.classList.add('error'); isValid = false; }
        else subject.classList.add('success');

        if (message.value.trim() === '') { messageError.textContent = '⚠️ Message is required!'; isValid = false; }
        else if (message.value.trim().length < 10) { messageError.textContent = '⚠️ Message must be at least 10 characters!'; isValid = false; }

        if (isValid) {
            contactBtn.textContent = 'Sending...';
            contactBtn.disabled = true;
            setTimeout(() => {
                successMessage.classList.add('show');
                contactBtn.textContent = 'Send Message';
                contactBtn.disabled = false;
                name.value = email.value = subject.value = message.value = '';
            }, 1500);
        }
    });
}