document.addEventListener('DOMContentLoaded', () => {

    // 1. Setup Theme Toggle Button Generator
    const toggleBtn = document.createElement('button');
    toggleBtn.innerText = '🌓 Toggle Theme';
    toggleBtn.id = 'theme-toggle';
    
    const stickyContainer = document.querySelector('.profile-sticky');
    if (stickyContainer) {
        stickyContainer.appendChild(toggleBtn);
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
    });

    // 2. Profile Quick Connect Drawer
    const showContactBtn = document.getElementById('show-contact-btn');
    const contactPopup = document.getElementById('contact-popup');

    if (showContactBtn && contactPopup) {
        showContactBtn.addEventListener('click', () => {
            if (contactPopup.style.display === 'block') {
                contactPopup.style.display = 'none';
                showContactBtn.innerText = 'Quick Connect';
            } else {
                contactPopup.style.display = 'block';
                showContactBtn.innerText = 'Close Details';
            }
        });
    }

    // 3. Multi-Field Validation Logic
    const contactForm = document.getElementById('portfolio-contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); 

            // Get Input Elements
            const nameField = document.getElementById('form-name');
            const emailField = document.getElementById('form-email');
            const phoneField = document.getElementById('form-phone');
            const messageField = document.getElementById('form-message');

            // Get Error Elements
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const phoneError = document.getElementById('phone-error');
            const messageError = document.getElementById('message-error');

            let isFormValid = true;

            // Validate Full Name
            if (nameField.value.trim() === "") {
                nameError.style.display = 'block';
                nameField.parentElement.classList.add('invalid-input');
                isFormValid = false;
            } else {
                nameError.style.display = 'none';
                nameField.parentElement.classList.remove('invalid-input');
            }

            // Validate Email Address
            if (emailField.value.trim() === "") {
                emailError.style.display = 'block';
                emailField.parentElement.classList.add('invalid-input');
                isFormValid = false;
            } else {
                emailError.style.display = 'none';
                emailField.parentElement.classList.remove('invalid-input');
            }

            // Validate Phone Number
            if (phoneField.value.trim() === "") {
                phoneError.style.display = 'block';
                phoneField.parentElement.classList.add('invalid-input');
                isFormValid = false;
            } else {
                phoneError.style.display = 'none';
                phoneField.parentElement.classList.remove('invalid-input');
            }

            // Validate Message Box
            if (messageField.value.trim() === "") {
                messageError.style.display = 'block'; 
                messageField.parentElement.classList.add('invalid-input'); 
                isFormValid = false;
            } else {
                messageError.style.display = 'none';
                messageField.parentElement.classList.remove('invalid-input');
            }

            // Only fire popup if every single field is properly checked and valid
            if (isFormValid) {
                const structuredAlert = 
                    `Form Submitted Successfully!\n\n`
                    

                alert(structuredAlert);
                contactForm.reset();
            }
        });
    }
});