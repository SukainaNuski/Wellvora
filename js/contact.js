function validateContactForm(formData) {
    let isValid = true;
    const errors = [];
    if (!formData.name || formData.name.trim().length < 2) {
        errors.push('name');
        isValid = false;
    }
    if (!formData.email || !validateEmail(formData.email)) {
        errors.push('email');
        isValid = false;
    }
    if (!formData.subject || formData.subject.trim().length < 5) {
        errors.push('subject');
        isValid = false;
    }
    if (!formData.message || formData.message.trim().length < 10) {
        errors.push('message');
        isValid = false;
    }
    errors.forEach(function (fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            field.classList.add('error');
        }
    });
    return isValid;
}
function clearContactFormErrors() {
    const errorFields = document.querySelectorAll('.form-input.error, .form-textarea.error');
    errorFields.forEach(function (field) {
        field.classList.remove('error');
    });
}
function handleContactFormSubmit(e) {
    e.preventDefault();
    clearContactFormErrors();
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim(),
        timestamp: new Date().toISOString()
    };
    if (!validateContactForm(formData)) {
        showNotification('Please fill in all fields correctly', 'error');
        return;
    }
    let submissions = getFromLocalStorage('contact_submissions', []);
    submissions.push(formData);
    saveToLocalStorage('contact_submissions', submissions);
    displaySuccessMessage(formData.name);
    document.getElementById('contactForm').reset();
    showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
    setTimeout(function () {
        document.querySelector('.success-message').scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }, 300);
}
function displaySuccessMessage(name) {
    let successMsg = document.querySelector('.success-message');
    if (!successMsg) {
        successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        const formSection = document.querySelector('.contact-form-section');
        formSection.insertBefore(successMsg, formSection.firstChild);
    }
    successMsg.innerHTML = '<h3>Thank You, ' + name + '!</h3><p>Your message has been received. We\'ll respond within 24-48 hours.</p>';
    successMsg.classList.add('show');
    setTimeout(function () {
        successMsg.classList.remove('show');
    }, 10000);
}
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function () {
            faqItems.forEach(function (otherItem) {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });
}
function initInputErrorRemoval() {
    const inputs = document.querySelectorAll('.form-input, .form-textarea');
    inputs.forEach(function (input) {
        input.addEventListener('input', function () {
            input.classList.remove('error');
        });
    });
}
function viewSavedSubmissions() {
    const submissions = getFromLocalStorage('contact_submissions', []);
}
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', handleContactFormSubmit);
    initFAQAccordion();
    initInputErrorRemoval();
    viewSavedSubmissions();
});

