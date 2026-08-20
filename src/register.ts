import { createIcons, Mail, Lock, Eye, EyeOff, User, Shield } from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
createIcons({
  icons: {
    Mail,
    Lock,
    Eye,
    EyeOff,
    User,
    Shield
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Check if already logged in
  const currentUser = localStorage.getItem('current_user');
  if (currentUser) {
    window.location.href = '/dashboard.html';
    return;
  }

  const registerForm = document.getElementById('register-form') as HTMLFormElement;
  const usernameInput = document.getElementById('username') as HTMLInputElement;
  const emailInput = document.getElementById('email') as HTMLInputElement;
  const passwordInput = document.getElementById('password') as HTMLInputElement;
  const confirmPasswordInput = document.getElementById('confirm-password') as HTMLInputElement;
  const togglePasswordBtn = document.getElementById('toggle-password');
  const passwordIcon = document.getElementById('password-icon');
  const errorMsg = document.getElementById('error-msg');
  const successMsg = document.getElementById('success-msg');

  // Toggle Password visibility
  let showPassword = false;
  if (togglePasswordBtn && passwordInput && confirmPasswordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      showPassword = !showPassword;
      passwordInput.type = showPassword ? 'text' : 'password';
      confirmPasswordInput.type = showPassword ? 'text' : 'password';
      if (passwordIcon) {
        passwordIcon.setAttribute('data-lucide', showPassword ? 'eye-off' : 'eye');
        createIcons({ icons: { Eye, EyeOff } });
      }
    });
  }

  // Handle standard registration
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (errorMsg) errorMsg.classList.add('hidden');
      if (successMsg) successMsg.classList.add('hidden');

      const username = usernameInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;

      if (!username || !email || !password || !confirmPassword) {
        showError('Please complete all registration lines.');
        return;
      }

      if (password.length < 5) {
        showError('Passcode key must be at least 5 characters long.');
        return;
      }

      if (password !== confirmPassword) {
        showError('Passwords do not match. Re-enter matching keys.');
        return;
      }

      // Load users
      let users = [];
      const storedUsers = localStorage.getItem('users');
      if (storedUsers) {
        users = JSON.parse(storedUsers);
      }

      // Check for duplicate
      const duplicate = users.find((u: any) => u.email === email);
      if (duplicate) {
        showError('Email is already registered. Login instead.');
        return;
      }

      // Add user
      const newUser = {
        username,
        email,
        password,
        isAdmin: false
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      // Show success
      if (successMsg) {
        successMsg.classList.remove('hidden');
      }

      // Redirect to login after delay
      setTimeout(() => {
        window.location.href = '/login.html';
      }, 1500);
    });
  }

  function showError(msg: string) {
    if (errorMsg) {
      errorMsg.textContent = msg;
      errorMsg.classList.remove('hidden');
    }
  }
});
