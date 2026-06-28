// Tab Switching Logic
function switchTab(tabType) {
  const signinForm = document.getElementById('signin-form');
  const signupForm = document.getElementById('signup-form');
  const tabSlider = document.getElementById('tabSlider');
  const tabSigninBtn = document.getElementById('tab-signin');
  const tabSignupBtn = document.getElementById('tab-signup');
  
  if (tabType === 'signin') {
    // Slide tab background to left
    tabSlider.style.transform = 'translateX(0)';
    tabSigninBtn.classList.add('active');
    tabSignupBtn.classList.remove('active');
    
    // Switch forms
    signupForm.classList.remove('active');
    setTimeout(() => {
      signupForm.style.display = 'none';
      signinForm.style.display = 'block';
      setTimeout(() => {
        signinForm.classList.add('active');
      }, 50);
    }, 400);
  } else {
    // Slide tab background to right
    tabSlider.style.transform = 'translateX(100%)';
    tabSignupBtn.classList.add('active');
    tabSigninBtn.classList.remove('active');
    
    // Switch forms
    signinForm.classList.remove('active');
    setTimeout(() => {
      signinForm.style.display = 'none';
      signupForm.style.display = 'block';
      setTimeout(() => {
        signupForm.classList.add('active');
      }, 50);
    }, 400);
  }
}

// Password Visibility Toggle
function togglePasswordVisibility(fieldId, btn) {
  const input = document.getElementById(fieldId);
  const icon = btn.querySelector('i');
  
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

// Password Strength Verification
const signupPassword = document.getElementById('signup-password');
const strengthIndicator = document.querySelector('.strength-indicator');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

if (signupPassword) {
  signupPassword.addEventListener('input', () => {
    const val = signupPassword.value;
    
    if (val.length === 0) {
      strengthIndicator.style.display = 'none';
      return;
    }
    
    strengthIndicator.style.display = 'block';
    let score = 0;
    
    // Length check
    if (val.length >= 8) score++;
    // Case variation check
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    // Number check
    if (/[0-9]/.test(val)) score++;
    // Special character check
    if (/[^A-Za-z0-9]/.test(val)) score++;
    
    let color = '';
    let text = '';
    let width = '';
    
    switch (score) {
      case 0:
      case 1:
        width = '25%';
        color = '#ef4444'; // Red
        text = 'Weak password';
        break;
      case 2:
        width = '50%';
        color = '#f97316'; // Orange
        text = 'Medium security';
        break;
      case 3:
        width = '75%';
        color = '#eab308'; // Yellow
        text = 'Strong password';
        break;
      case 4:
        width = '100%';
        color = '#22c55e'; // Green
        text = 'Extremely secure';
        break;
    }
    
    strengthBar.style.width = width;
    strengthBar.style.backgroundColor = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
  });
}

// Custom Toast Alerts System
function triggerToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'fa-circle-check';
  if (type === 'error') icon = 'fa-circle-xmark';
  if (type === 'info') icon = 'fa-circle-info';
  
  toast.innerHTML = `
    <i class="fa-regular ${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Slide out after 3.5s
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3500);
}

// Authentication Forms Handlers
function handleAuth(event, type) {
  event.preventDefault();
  
  const submitBtn = document.getElementById(`${type}-submit`);
  
  // Set loading state
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;
  
  // Simulate network request
  setTimeout(() => {
    // Reset loader
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
    
    if (type === 'signin') {
      const email = document.getElementById('signin-email').value;
      triggerToast(`Authenticated successfully! Welcome, ${email}`, 'success');
      // Here you would redirect or set auth session
    } else {
      const name = document.getElementById('signup-name').value;
      const pwd = document.getElementById('signup-password').value;
      
      // Basic check
      if (pwd.length < 6) {
        triggerToast('Password must be at least 6 characters long', 'error');
        return;
      }
      
      triggerToast(`Welcome aboard, ${name}! Redirecting...`, 'success');
      
      // Auto transition to Sign In after registration
      setTimeout(() => {
        switchTab('signin');
        // Clear input values
        document.getElementById('signup-form').reset();
        document.querySelector('.strength-indicator').style.display = 'none';
      }, 1500);
    }
  }, 2000);
}

// Social Logins Trigger
function socialLogin(platform) {
  triggerToast(`Redirecting to secure ${platform} OAuth...`, 'info');
}
