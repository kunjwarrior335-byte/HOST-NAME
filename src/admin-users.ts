import { 
  createIcons, 
  LayoutDashboard, 
  ShoppingCart, 
  Plus, 
  FolderKanban, 
  Users, 
  Settings, 
  LogOut, 
  Search, 
  ShieldAlert, 
  Server, 
  Ban, 
  Check, 
  Trash2, 
  ChevronRight, 
  ExternalLink 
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
    Search,
    ShieldAlert,
    Server,
    Ban,
    Check,
    Trash2,
    ChevronRight,
    ExternalLink
  }
});

interface PurchaseRequest {
  id: string;
  userEmail: string;
  serverName: string;
  planName: string;
  price: string;
  currency: string;
  status: 'Installing' | 'Active' | 'Rejected';
  requestDate: string;
  panelUrl?: string;
  panelEmail?: string;
  panelPassword?: string;
}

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

  // 2. Load Brand info
  const brandSettings = JSON.parse(localStorage.getItem('hosting_settings') || '{}');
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

  if (typeof (window as any).applyTheme === 'function') {
    (window as any).applyTheme();
  }

  // 3. Page Variables
  const searchInput = document.getElementById('search-user-input') as HTMLInputElement;
  const usersBody = document.getElementById('users-table-body');
  
  const drawerEmpty = document.getElementById('drawer-empty-state');
  const drawerActive = document.getElementById('drawer-active-state');
  const drawerUsername = document.getElementById('drawer-username');
  const drawerEmail = document.getElementById('drawer-email');
  const drawerServersList = document.getElementById('drawer-servers-list');

  let searchQuery = '';
  let selectedUserEmail = '';

  function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  function getRequests(): PurchaseRequest[] {
    return JSON.parse(localStorage.getItem('purchase_requests') || '[]');
  }

  // Calculate active servers count per user
  function getServersCount(email: string): number {
    const list = getRequests();
    return list.filter(r => r.userEmail === email && r.status === 'Active').length;
  }

  // 4. Render Account Directory Table
  function renderUsers() {
    if (!usersBody) return;
    const usersList = getUsers();
    
    // Filter out administrator accounts
    const standardUsers = usersList.filter((u: any) => !u.isAdmin);

    // Apply search query filter
    const filtered = standardUsers.filter((u: any) => {
      const q = searchQuery.toLowerCase().trim();
      return u.username.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      usersBody.innerHTML = `
        <tr>
          <td colspan="4" class="py-12 text-center text-slate-500 text-xs italic">
            No registered operator accounts found matching your query.
          </td>
        </tr>
      `;
      return;
    }

    usersBody.innerHTML = filtered.map((user: any) => {
      const srvCount = getServersCount(user.email);
      const isSuspended = !!user.isSuspended;

      const suspendBtnClass = isSuspended 
        ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/15'
        : 'bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800';

      const suspendLabel = isSuspended ? 'Suspended' : 'Suspend';
      const rowHighlightClass = selectedUserEmail === user.email ? 'bg-purple-600/5 border-l-2 border-l-purple-500' : '';

      return `
        <tr class="border-b border-slate-900/40 text-xs transition duration-300 ${rowHighlightClass} hover:bg-white/[0.005]">
          <td class="py-4.5 pr-4 pl-2">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-black">
                ${user.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <span class="font-bold text-white text-sm block">${user.username}</span>
                <span class="text-slate-500 text-[10px] font-mono leading-none mt-1 block">${user.email}</span>
              </div>
            </div>
          </td>
          <td class="py-4.5 text-slate-400 font-mono text-[10px]">${user.createdDate || 'Legacy'}</td>
          <td class="py-4.5">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-950/40 border border-purple-900 text-purple-300">${srvCount} Private Nodes</span>
          </td>
          <td class="py-4.5">
            <div class="flex justify-end gap-2 pr-2">
              <button 
                class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-purple-600/10 border border-purple-500/20 hover:bg-purple-600 hover:text-white text-purple-300 flex items-center gap-1 transition cursor-pointer btn-view-fleet"
                data-email="${user.email}"
                data-username="${user.username}"
              >
                <span>View Fleet</span>
                <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
              </button>
              <button 
                class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer btn-toggle-suspend ${suspendBtnClass}"
                data-email="${user.email}"
              >
                <i data-lucide="ban" class="w-3.5 h-3.5"></i>
                <span>${suspendLabel}</span>
              </button>
              <button 
                class="w-8 h-8 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/15 flex items-center justify-center text-rose-400 transition cursor-pointer btn-delete-user"
                data-email="${user.email}"
              >
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    createIcons({
      icons: { ChevronRight, Ban, Trash2 }
    });

    // Attach listeners
    document.querySelectorAll('.btn-view-fleet').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const email = (e.currentTarget as HTMLButtonElement).getAttribute('data-email') || '';
        const username = (e.currentTarget as HTMLButtonElement).getAttribute('data-username') || '';
        triggerViewFleet(email, username);
      });
    });

    document.querySelectorAll('.btn-toggle-suspend').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const email = (e.currentTarget as HTMLButtonElement).getAttribute('data-email') || '';
        triggerToggleSuspend(email);
      });
    });

    document.querySelectorAll('.btn-delete-user').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const email = (e.currentTarget as HTMLButtonElement).getAttribute('data-email') || '';
        triggerDeleteUser(email);
      });
    });
  }

  // 5. Account Directory Action Implementations
  function triggerViewFleet(email: string, username: string) {
    selectedUserEmail = email;
    renderUsers(); // Highlight active row

    if (drawerEmpty) drawerEmpty.classList.add('hidden');
    if (drawerActive) drawerActive.classList.remove('hidden');

    if (drawerUsername) drawerUsername.textContent = username;
    if (drawerEmail) drawerEmail.textContent = email;

    // Load and render user servers
    if (drawerServersList) {
      const reqList = getRequests();
      const userRequests = reqList.filter(r => r.userEmail === email);

      if (userRequests.length === 0) {
        drawerServersList.innerHTML = `
          <div class="py-8 text-center text-slate-500 text-xs italic border border-dashed border-slate-800 rounded-2xl p-4">
            No private cloud servers allocated under this profile.
          </div>
        `;
        return;
      }

      drawerServersList.innerHTML = userRequests.map(srv => {
        let statusBadge = '';
        let credentialsMarkup = '';

        if (srv.status === 'Installing') {
          statusBadge = '<span class="px-2 py-0.5 rounded text-[9px] font-bold font-mono tracking-wider bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 flex items-center gap-1 w-fit"><span class="h-1 w-1 bg-yellow-400 rounded-full animate-ping"></span>INSTALLING</span>';
        } else if (srv.status === 'Active') {
          statusBadge = '<span class="px-2 py-0.5 rounded text-[9px] font-bold font-mono tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1 w-fit">ACTIVE</span>';
          
          credentialsMarkup = `
            <div class="mt-3 pt-3 border-t border-slate-900/60 space-y-1 text-[10px] font-mono text-slate-400">
              <div class="flex justify-between">
                <span>Panel URL:</span>
                <a href="${srv.panelUrl}" target="_blank" class="text-purple-400 hover:underline flex items-center gap-0.5 truncate max-w-[150px]">${srv.panelUrl}<i data-lucide="external-link" class="w-2.5 h-2.5 inline-block shrink-0"></i></a>
              </div>
              <div class="flex justify-between">
                <span>Login Email:</span>
                <span class="text-white select-all">${srv.panelEmail}</span>
              </div>
              <div class="flex justify-between">
                <span>Passcode:</span>
                <span class="text-purple-300 font-bold select-all">${srv.panelPassword}</span>
              </div>
            </div>
          `;
        } else {
          statusBadge = '<span class="px-2 py-0.5 rounded text-[9px] font-bold font-mono tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1 w-fit">REJECTED</span>';
        }

        return `
          <div class="p-4 rounded-xl bg-slate-950/40 border border-slate-900 flex flex-col justify-between">
            <div class="flex justify-between items-start gap-2">
              <div>
                <span class="text-[9px] font-bold text-purple-400 font-mono block">${srv.planName}</span>
                <h5 class="font-extrabold text-white text-xs mt-0.5">${srv.serverName}</h5>
              </div>
              ${statusBadge}
            </div>
            ${credentialsMarkup}
          </div>
        `;
      }).join('');

      createIcons({
        icons: { ExternalLink }
      });
    }
  }

  function triggerToggleSuspend(email: string) {
    const usersList = getUsers();
    const userIndex = usersList.findIndex((u: any) => u.email === email);
    if (userIndex === -1) return;

    const user = usersList[userIndex];
    user.isSuspended = !user.isSuspended;
    usersList[userIndex] = user;

    localStorage.setItem('users', JSON.stringify(usersList));
    renderUsers();

    // If the active drawer profile was modified, refresh drawer values if needed
    if (selectedUserEmail === email) {
      triggerViewFleet(email, user.username);
    }
  }

  function triggerDeleteUser(email: string) {
    const confirmDelete = confirm(`Are you sure you want to permanently delete user account "${email}"? This will dissolve their database credentials entirely.`);
    if (!confirmDelete) return;

    let usersList = getUsers();
    usersList = usersList.filter((u: any) => u.email !== email);
    localStorage.setItem('users', JSON.stringify(usersList));

    // Reset drawer if selected user was deleted
    if (selectedUserEmail === email) {
      selectedUserEmail = '';
      if (drawerEmpty) drawerEmpty.classList.remove('hidden');
      if (drawerActive) drawerActive.classList.add('hidden');
    }

    renderUsers();
  }

  // 6. Hook search filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = (e.target as HTMLInputElement).value;
      renderUsers();
    });
  }

  // Initial render
  renderUsers();
});
