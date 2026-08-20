import { createIcons, LogOut, ArrowLeft, Shield } from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
createIcons({
  icons: {
    LogOut,
    ArrowLeft,
    Shield
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const confirmBtn = document.getElementById('confirm-logout');
  const cancelBtn = document.getElementById('cancel-logout');

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      // Clear user session token
      localStorage.removeItem('current_user');
      
      // Visual fade redirect
      const logoutBox = document.getElementById('logout-card');
      if (logoutBox) {
        logoutBox.style.opacity = '0';
        logoutBox.style.transform = 'scale(0.95)';
        logoutBox.style.transition = 'all 0.4s ease';
      }

      setTimeout(() => {
        window.location.href = '/index.html';
      }, 400);
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      // Go back to dashboard
      window.location.href = '/dashboard.html';
    });
  }
});
