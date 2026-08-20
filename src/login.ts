import { createIcons, Mail, Lock, Eye, EyeOff, Shield } from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
createIcons({
  icons: {
    Mail,
    Lock,
    Eye,
    EyeOff,
    Shield
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Check if already logged in
  const currentUser = localStorage.getItem('current_user');
  if (currentUser) {
    const userObj = JSON.parse(currentUser);
    if (userObj.isAdmin) {
      window.location.href = '/admin.html';
    } else {
      window.location.href = '/dashboard.html';
    }
    return;
  }

  // Load registered users and global settings
  let users: any[] = JSON.parse(localStorage.getItem('users') || '[]');
  const settings = JSON.parse(localStorage.getItem('hosting_settings') || '{}');

  // Admin dynamic credentials
  const defaultAdminEmail = (settings.adminEmail || 'admin@gmail.com').trim().toLowerCase();
  const defaultAdminPass = settings.adminPassword || 'admin';

  const loginForm = document.getElementById('login-form') as HTMLFormElement;
  const emailInput = document.getElementById('email') as HTMLInputElement;
  const passwordInput = document.getElementById('password') as HTMLInputElement;
  const togglePasswordBtn = document.getElementById('toggle-password');
  const passwordIcon = document.getElementById('password-icon');
  const errorMsg = document.getElementById('error-msg');

  // Toggle Password visibility
  let showPassword = false;
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      showPassword = !showPassword;
      passwordInput.type = showPassword ? 'text' : 'password';
      if (passwordIcon) {
        passwordIcon.setAttribute('data-lucide', showPassword ? 'eye-off' : 'eye');
        createIcons({ icons: { Eye, EyeOff } });
      }
    });
  }

  // Handle standard Email & Password Login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (errorMsg) errorMsg.classList.add('hidden');

      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;

      if (!email || !password) {
        showError('Please fill in all details.');
        return;
      }

      // 1. Check Admin Credentials first
      if (email === defaultAdminEmail && password === defaultAdminPass) {
        localStorage.setItem('current_user', JSON.stringify({
          username: 'Administrator',
          email: defaultAdminEmail,
          isAdmin: true
        }));
        window.location.href = '/admin.html';
        return;
      }

      // 2. Check Standard Users
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (user) {
        if (user.isSuspended) {
          showError('Your account has been suspended by administration.');
          return;
        }

        localStorage.setItem('current_user', JSON.stringify({
          username: user.username,
          email: user.email,
          isAdmin: false
        }));
        window.location.href = '/dashboard.html';
      } else {
        showError('Invalid email or passcode credentials.');
      }
    });
  }

  function showError(msg: string) {
    if (errorMsg) {
      errorMsg.querySelector('span')!.textContent = msg;
      errorMsg.classList.remove('hidden');
    }
  }
});
