document.getElementById('contacts-form').addEventListener('submit', function
    (event) {
        event.preventDefault();
        let isValid = true;

        //Reset error messages
        document.querySelectorAll('.error').forEach(error => error.textContent = '');

        //Name validation
        const name = document.getElementById('name').value.trim();
        if (!name) {
            document.getElementById('name-error').textContent = 'Name is required';
            isValid = false;
        } else if (name.length < 2 || name.length > 50) {
            document.getElementById('name-error').textContent = 'Name must be 2-50 characters';
            isValid = false;
        } else if (!/^[A-Za-z\s'-]+$/.test(name)) {
        document.getElementById('name-error').textContent = 'Name can only conatin letters, spaces, hyphens,or apostrophe';
        isValid = false;
        }

        // Email validation
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            document.getElementById('email-error').textContent = 'Email is required';
            isValid = false;
        } else if (!emailRegex.test(name)) {
        document.getElementById('email-error').textContent = 'Enter a valid email';
        isValid = false;
        }


        // Phone validation
        const phone = document.getElementById('phone').value.trim();
        const phoneRegex = /^\+254\d{9}$/;
        if (!phone) {
            document.getElementById('phone-error').textContent = 'Phone number is required';
            isValid = false;
        } else if (!phoneRegex.test(name)) {
        document.getElementById('phone-error').textContent = 'Enter a valid phone number in the format (+254..';
        isValid = false;
        }
        // Message validation
        const message = document.getElementById('message').value.trim();
        if (!message) {
            document.getElementById('message-error').textContent = 'Message is required';
            isValid = false;
        } else if (!emailRegex.test(name)) {
        document.getElementById('email-error').textContent = 'Message must be between 10-500 characters';
        isValid = false;
        }

        //If all validations pass, show success message
        if (isValid) {
            alert('Form submitted successfully!');
            document.getElementById('contacts-form').reset();//Clear form
        }
    }
)