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
  CheckCircle, 
  XCircle, 
  Clock, 
  Link, 
  Mail, 
  Lock, 
  ShieldCheck 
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
    CheckCircle,
    XCircle,
    Clock,
    Link,
    Mail,
    Lock,
    ShieldCheck
  }
});

interface PurchaseRequest {
  id: string;
  userEmail: string;
  userName?: string;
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
  // 1. Guard Check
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

  // 2. Load Brand Settings
  const settings = JSON.parse(localStorage.getItem('hosting_settings') || '{}');
  const siteName = settings.websiteName || 'ApexHosting';
  const siteTagline = settings.websiteTagline || 'Admin Panel';
  const logoUrl = settings.logoUrl;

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

  // 3. Elements and Filter States
  const ordersBody = document.getElementById('orders-table-body');
  const filterAll = document.getElementById('filter-all');
  const filterPending = document.getElementById('filter-pending');
  const filterApproved = document.getElementById('filter-approved');
  const filterRejected = document.getElementById('filter-rejected');

  const approveModal = document.getElementById('approve-modal');
  const cancelApprove = document.getElementById('cancel-approve');
  const approveNodeForm = document.getElementById('approve-node-form') as HTMLFormElement;

  const modalReqId = document.getElementById('modal-req-id') as HTMLInputElement;
  const modalReqName = document.getElementById('modal-req-name');
  const panelUrlInput = document.getElementById('panel-url') as HTMLInputElement;
  const panelEmailInput = document.getElementById('panel-email') as HTMLInputElement;
  const panelPasswordInput = document.getElementById('panel-password') as HTMLInputElement;

  let currentFilter: 'all' | 'Installing' | 'Active' | 'Rejected' = 'all';

  function getRequests(): PurchaseRequest[] {
    return JSON.parse(localStorage.getItem('purchase_requests') || '[]');
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  // Helper to query operator username based on email
  function getOperatorName(email: string): string {
    const userList = getUsers();
    const match = userList.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
    return match ? match.username : 'Unknown User';
  }

  // Helper to generate dynamic password for ease of admin use
  function generateRandomPassword() {
    return Math.random().toString(36).slice(-8).toUpperCase() + Math.floor(1000 + Math.random() * 9000);
  }

  // 4. Render Table
  function renderOrders() {
    if (!ordersBody) return;
    const reqList = getRequests();

    // Apply Filter
    const filtered = reqList.filter(req => {
      if (currentFilter === 'all') return true;
      return req.status === currentFilter;
    });

    if (filtered.length === 0) {
      ordersBody.innerHTML = `
        <tr>
          <td colspan="6" class="py-12 text-center text-slate-500 text-xs italic">
            No purchase orders found matching this filter state.
          </td>
        </tr>
      `;
      return;
    }

    ordersBody.innerHTML = filtered.slice().reverse().map(req => {
      const opName = req.userName || getOperatorName(req.userEmail);
      
      let statusMarkup = '';
      let actionMarkup = '';

      if (req.status === 'Installing') {
        statusMarkup = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/25 flex items-center gap-1.5 w-fit"><span class="h-1.5 w-1.5 bg-yellow-400 rounded-full animate-ping"></span>Installing</span>';
        actionMarkup = `
          <div class="flex justify-end gap-2">
            <button 
              class="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1 transition btn-approve"
              data-id="${req.id}"
            >
              <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
              <span>Approve</span>
            </button>
            <button 
              class="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-rose-950/20 hover:bg-rose-900/35 border border-rose-500/10 hover:border-rose-500/30 text-rose-400 flex items-center gap-1 transition btn-reject"
              data-id="${req.id}"
            >
              <i data-lucide="x-circle" class="w-3.5 h-3.5"></i>
              <span>Reject</span>
            </button>
          </div>
        `;
      } else if (req.status === 'Active') {
        statusMarkup = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 flex items-center gap-1.5 w-fit">Active</span>';
        actionMarkup = `
          <div class="text-[10px] text-slate-500 font-mono text-right">
            <span>Approved: ${req.panelEmail || 'MAPPED'}</span>
          </div>
        `;
      } else {
        statusMarkup = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/25 flex items-center gap-1.5 w-fit">Rejected</span>';
        actionMarkup = `
          <div class="text-[10px] text-rose-500 font-bold font-mono text-right">
            <span>DECLINED</span>
          </div>
        `;
      }

      return `
        <tr class="border-b border-slate-900/40 text-xs hover:bg-white/[0.01] transition">
          <td class="py-4.5 pr-4">
            <div class="font-bold text-white text-sm block">${opName}</div>
            <div class="text-slate-500 text-[10px] font-mono leading-none mt-1">${req.userEmail}</div>
          </td>
          <td class="py-4.5 font-semibold text-white font-mono">${req.serverName}</td>
          <td class="py-4.5">
            <div class="font-bold text-purple-400">${req.planName}</div>
            <div class="text-slate-500 text-[10px] leading-none mt-1">${req.currency}${req.price}/mo</div>
          </td>
          <td class="py-4.5 text-slate-500 font-mono text-[10px]">${req.requestDate || 'N/A'}</td>
          <td class="py-4.5">${statusMarkup}</td>
          <td class="py-4.5 text-right">${actionMarkup}</td>
        </tr>
      `;
    }).join('');

    // Re-create lucide icons for inside tables
    createIcons({
      icons: { CheckCircle, XCircle, Clock }
    });

    // 5. Attach actions
    document.querySelectorAll('.btn-approve').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) triggerApprove(id);
      });
    });

    document.querySelectorAll('.btn-reject').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) triggerReject(id);
      });
    });
  }

  // 6. Action Functions
  function triggerApprove(id: string) {
    const reqList = getRequests();
    const req = reqList.find(r => r.id === id);
    if (!req) return;

    // Fill Modal Information
    modalReqId.value = id;
    if (modalReqName) modalReqName.textContent = req.serverName;

    // Autofill panel URL and default parameters
    panelUrlInput.value = settings.panelUrl || 'https://panel.apexhosting.io';
    panelEmailInput.value = req.userEmail;
    panelPasswordInput.value = generateRandomPassword();

    // Show Modal
    if (approveModal) {
      approveModal.classList.remove('hidden');
      approveModal.classList.add('flex');
    }
  }

  function triggerReject(id: string) {
    const confirmReject = confirm('Are you sure you want to decline this server resource allocation request?');
    if (!confirmReject) return;

    const reqList = getRequests();
    const reqIndex = reqList.findIndex(r => r.id === id);
    if (reqIndex === -1) return;

    const req = reqList[reqIndex];
    req.status = 'Rejected';
    reqList[reqIndex] = req;

    // Save to localStorage
    localStorage.setItem('purchase_requests', JSON.stringify(reqList));

    // Send notifications to user logs
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications.push({
      id: Math.random().toString(36).substr(2, 9),
      userEmail: req.userEmail,
      title: 'Subscription Rejected',
      message: `Your subscription request for the server cluster "${req.serverName}" was declined due to system allocation constraints.`,
      type: 'alert',
      date: new Date().toLocaleDateString('en-US') + ' ' + new Date().toLocaleTimeString('en-US')
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));

    renderOrders();
  }

  // 7. Event Handlers
  if (cancelApprove && approveModal) {
    cancelApprove.addEventListener('click', () => {
      approveModal.classList.remove('flex');
      approveModal.classList.add('hidden');
    });
  }

  if (approveNodeForm) {
    approveNodeForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const id = modalReqId.value;
      const url = panelUrlInput.value.trim();
      const email = panelEmailInput.value.trim();
      const password = panelPasswordInput.value.trim();

      const reqList = getRequests();
      const reqIndex = reqList.findIndex(r => r.id === id);
      
      if (reqIndex !== -1) {
        const req = reqList[reqIndex];
        req.status = 'Active';
        req.panelUrl = url;
        req.panelEmail = email;
        req.panelPassword = password;
        reqList[reqIndex] = req;

        // Save
        localStorage.setItem('purchase_requests', JSON.stringify(reqList));

        // Send Success Notification to user logs
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        notifications.push({
          id: Math.random().toString(36).substr(2, 9),
          userEmail: req.userEmail,
          title: 'Server Active & Deployed!',
          message: `Your cloud container "${req.serverName}" under ${req.planName} has been successfully deployed. Log in to your control panel: ${url}`,
          type: 'success',
          date: new Date().toLocaleDateString('en-US') + ' ' + new Date().toLocaleTimeString('en-US')
        });
        localStorage.setItem('notifications', JSON.stringify(notifications));

        // Hide Modal
        if (approveModal) {
          approveModal.classList.remove('flex');
          approveModal.classList.add('hidden');
        }

        renderOrders();
      }
    });
  }

  // 8. Filters setup
  function setTab(btn: HTMLElement, filterVal: 'all' | 'Installing' | 'Active' | 'Rejected') {
    [filterAll, filterPending, filterApproved, filterRejected].forEach(el => {
      if (!el) return;
      el.classList.remove('bg-purple-600', 'border-purple-500', 'text-white');
      el.classList.add('bg-slate-900', 'border-slate-800', 'text-slate-400');
    });

    btn.classList.add('bg-purple-600', 'border-purple-500', 'text-white');
    btn.classList.remove('bg-slate-900', 'border-slate-800', 'text-slate-400');

    currentFilter = filterVal;
    renderOrders();
  }

  if (filterAll) filterAll.addEventListener('click', () => setTab(filterAll, 'all'));
  if (filterPending) filterPending.addEventListener('click', () => setTab(filterPending, 'Installing'));
  if (filterApproved) filterApproved.addEventListener('click', () => setTab(filterApproved, 'Active'));
  if (filterRejected) filterRejected.addEventListener('click', () => setTab(filterRejected, 'Rejected'));

  // Initial render
  renderOrders();
});
