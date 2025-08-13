// Form navigation
let currentStep = 1;

function nextStep(step) {
    const currentStepElement = document.getElementById(`step${step}`);
    const nextStepElement = document.getElementById(`step${step + 1}`);
    
    // Validate current step
    if (!validateStep(step)) return;
    
    currentStepElement.classList.add('hidden');
    nextStepElement.classList.remove('hidden');
    
    // Update progress bar and steps
    updateProgress(step + 1);
    currentStep = step + 1;
}

function prevStep(step) {
    const currentStepElement = document.getElementById(`step${step}`);
    const prevStepElement = document.getElementById(`step${step - 1}`);
    
    currentStepElement.classList.add('hidden');
    prevStepElement.classList.remove('hidden');
    
    // Update progress bar and steps
    updateProgress(step - 1);
    currentStep = step - 1;
}

function updateProgress(step) {
    const progress = document.getElementById('formProgress');
    const steps = document.querySelectorAll('.step');
    
    const progressWidth = ((step - 1) / (steps.length - 1)) * 100;
    progress.style.width = `${progressWidth}%`;
    
    steps.forEach((stepElement, index) => {
        if (index < step) {
            stepElement.classList.add('active');
        } else {
            stepElement.classList.remove('active');
        }
    });
}

// Form validation
function validateStep(step) {
    switch(step) {
        case 1:
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (!email || !isValidEmail(email)) {
                showError('Please enter a valid email address');
                return false;
            }
            if (!password || password.length < 8) {
                showError('Password must be at least 8 characters long');
                return false;
            }
            return true;
            
        case 2:
            const fullName = document.getElementById('fullName').value;
            if (!fullName) {
                showError('Please enter your full name');
                return false;
            }
            return true;
            
        default:
            return true;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(message) {
    // You can implement a toast or alert system here
    alert(message);
}

// Password strength indicator
const passwordInput = document.getElementById('password');
const strengthBar = document.querySelector('.strength-bar');
const strengthText = document.querySelector('.strength-text');

passwordInput.addEventListener('input', updatePasswordStrength);

function updatePasswordStrength() {
    const password = passwordInput.value;
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
    if (password.match(/\d/)) strength += 25;
    if (password.match(/[^a-zA-Z\d]/)) strength += 25;
    
    strengthBar.style.width = `${strength}%`;
    strengthBar.style.backgroundColor = getStrengthColor(strength);
    strengthText.textContent = getStrengthText(strength);
}

function getStrengthColor(strength) {
    if (strength < 25) return '#FF6B6B';
    if (strength < 50) return '#FFB86C';
    if (strength < 75) return '#4CAF50';
    return '#2ECC71';
}

function getStrengthText(strength) {
    if (strength < 25) return 'Weak';
    if (strength < 50) return 'Fair';
    if (strength < 75) return 'Good';
    return 'Strong';
}

// Verification code input handling
const codeInputs = document.querySelectorAll('.code-input');

codeInputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        if (e.target.value.length === 1) {
            if (index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        }
    });
    
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !e.target.value && index > 0) {
            codeInputs[index - 1].focus();
        }
    });
});

// Avatar upload preview
const avatarInput = document.getElementById('avatar');
const avatarPlaceholder = document.querySelector('.avatar-placeholder');

avatarInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.borderRadius = '50%';
            img.style.objectFit = 'cover';
            
            avatarPlaceholder.innerHTML = '';
            avatarPlaceholder.appendChild(img);
        }
        reader.readAsDataURL(file);
    }
});

// Form submission
function submitForm() {
    // Validate verification code
    const code = Array.from(codeInputs).map(input => input.value).join('');
    if (code.length !== 4) {
        showError('Please enter the complete verification code');
        return;
    }
    
    // Here you would typically send the data to your backend
    // For this demo, we'll just show a success message
    alert('Account created successfully!');
}
