import { 
  createIcons, 
  LayoutDashboard, 
  ShoppingCart, 
  Plus, 
  FolderKanban, 
  Users, 
  Settings, 
  LogOut, 
  Server, 
  Palette, 
  Network, 
  ShieldCheck, 
  Lock, 
  CheckCircle, 
  Upload 
} from 'lucide';
import './theme-init.ts';

createIcons({
  icons: {
    LayoutDashboard,
    ShoppingCart,
    Plus,
    FolderKanban,
    Users,
    Settings,
    LogOut,
    Server,
    Palette,
    Network,
    ShieldCheck,
    Lock,
    CheckCircle,
    Upload
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // 1. Guard check
  const currentUserStr = localStorage.getItem('current_user');
  if (!currentUserStr) {
    window.location.href = '/login.html';
    return;
  }
  const currentUser = JSON.parse(currentUserStr);
  if (!currentUser.isAdmin) {
    window.location.href = '/dashboard.html';
    return;
  }

  // 2. Elements references
  const form = document.getElementById('platform-settings-form') as HTMLFormElement;
  
  const siteNameInput = document.getElementById('settings-site-name') as HTMLInputElement;
  const siteTaglineInput = document.getElementById('settings-site-tagline') as HTMLInputElement;
  const themeSelect = document.getElementById('settings-website-theme') as HTMLSelectElement;
  const accentSelect = document.getElementById('settings-accent-color') as HTMLSelectElement;
  
  const logoUrlInput = document.getElementById('settings-logo-url') as HTMLInputElement;
  const logoFileInput = document.getElementById('settings-logo-file') as HTMLInputElement;
  const logoFileLabel = document.getElementById('logo-file-label');
  
  const bannerUrlInput = document.getElementById('settings-banner-url') as HTMLInputElement;
  const bannerFileInput = document.getElementById('settings-banner-file') as HTMLInputElement;
  const bannerFileLabel = document.getElementById('banner-file-label');
  
  const panelUrlInput = document.getElementById('settings-panel-url') as HTMLInputElement;
  const discordInviteInput = document.getElementById('settings-discord-invite') as HTMLInputElement;
  
  const adminEmailInput = document.getElementById('settings-admin-email') as HTMLInputElement;
  const adminPasswordInput = document.getElementById('settings-admin-password') as HTMLInputElement;

  let logoBase64 = '';
  let bannerBase64 = '';

  // 3. Load and Populate Settings from localStorage
  const brandSettings = JSON.parse(localStorage.getItem('hosting_settings') || '{}');
  
  // Fill inputs
  siteNameInput.value = brandSettings.websiteName || 'ApexHosting';
  siteTaglineInput.value = brandSettings.websiteTagline || 'Admin Panel';
  themeSelect.value = brandSettings.websiteTheme || localStorage.getItem('theme') || 'dark';
  accentSelect.value = brandSettings.accentColor || localStorage.getItem('accent_color') || 'purple';
  
  logoUrlInput.value = brandSettings.logoUrl && !brandSettings.logoUrl.startsWith('data:') ? brandSettings.logoUrl : '';
  bannerUrlInput.value = brandSettings.bannerUrl && !brandSettings.bannerUrl.startsWith('data:') ? brandSettings.bannerUrl : '';
  
  panelUrlInput.value = brandSettings.panelUrl || 'https://panel.apexhosting.io';
  discordInviteInput.value = brandSettings.discordInviteLink || '';
  
  adminEmailInput.value = brandSettings.adminEmail || 'admin@gmail.com';
  adminPasswordInput.value = brandSettings.adminPassword || 'admin';

  // Apply Brand Elements immediately on page
  refreshBrandOnPage();

  function refreshBrandOnPage() {
    const siteName = brandSettings.websiteName || 'ApexHosting';
    const siteTagline = brandSettings.websiteTagline || 'Admin Panel';
    const logoUrl = brandSettings.logoUrl;

    const siteNameEl = document.getElementById('site-name');
    const siteTaglineEl = document.getElementById('site-tagline');
    const logoCharEl = document.getElementById('logo-char');
    const logoBadgeEl = document.getElementById('logo-badge');
    const headerAdminNameEl = document.getElementById('header-admin-name');
    const headerAdminEmailEl = document.getElementById('header-admin-email');

    if (siteNameEl) siteNameEl.textContent = siteName;
    if (siteTaglineEl) siteTaglineEl.textContent = siteTagline;
    if (logoCharEl) logoCharEl.textContent = siteName.charAt(0).toUpperCase();
    if (headerAdminNameEl) headerAdminNameEl.textContent = currentUser.username;
    if (headerAdminEmailEl) headerAdminEmailEl.textContent = currentUser.email;

    if (logoUrl && logoUrl.trim() && logoBadgeEl) {
      logoBadgeEl.innerHTML = `<img src="${logoUrl}" class="w-full h-full object-cover rounded-lg" onerror="this.outerHTML='<span class=\'font-extrabold text-lg text-white tracking-tighter\'>${siteName.charAt(0).toUpperCase()}</span>';" />`;
    }
  }

  // 4. File uploaders listeners
  if (logoFileInput) {
    logoFileInput.addEventListener('change', (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (logoFileLabel) logoFileLabel.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            logoBase64 = event.target.result as string;
            if (logoUrlInput) logoUrlInput.value = ''; // clear text input
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (bannerFileInput) {
    bannerFileInput.addEventListener('change', (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (bannerFileLabel) bannerFileLabel.textContent = file.name;
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            bannerBase64 = event.target.result as string;
            if (bannerUrlInput) bannerUrlInput.value = ''; // clear text input
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 5. Handle form submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const websiteName = siteNameInput.value.trim();
      const websiteTagline = siteTaglineInput.value.trim();
      const websiteTheme = themeSelect.value;
      const accentColor = accentSelect.value;
      
      const logoUrl = logoBase64 || logoUrlInput.value.trim() || '';
      const bannerUrl = bannerBase64 || bannerUrlInput.value.trim() || '';
      
      const panelUrl = panelUrlInput.value.trim();
      const discordInviteLink = discordInviteInput.value.trim();
      
      const adminEmail = adminEmailInput.value.trim();
      const adminPassword = adminPasswordInput.value.trim();

      const updatedSettings = {
        websiteName,
        websiteTagline,
        websiteTheme,
        accentColor,
        logoUrl,
        bannerUrl,
        panelUrl,
        discordInviteLink,
        adminEmail,
        adminPassword
      };

      // Save
      localStorage.setItem('hosting_settings', JSON.stringify(updatedSettings));
      
      // Update local storage values specifically bound to theme-init
      localStorage.setItem('theme', websiteTheme);
      localStorage.setItem('accent_color', accentColor);

      // Re-trigger global applyTheme
      if (typeof (window as any).applyTheme === 'function') {
        (window as any).applyTheme();
      }

      // Refresh current page brand
      location.reload();
      alert('Platform configurations saved and compiled successfully! Dynamic branding and accent colors have been synchronized across all views.');
    });
  }
});
