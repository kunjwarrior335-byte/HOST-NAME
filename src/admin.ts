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
  Banknote, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Activity 
} from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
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
    Banknote,
    Clock,
    CheckCircle,
    XCircle,
    Activity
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

interface HostingPlan {
  id: string;
  name: string;
  category: string;
  price: string;
  currency: string;
  description: string;
  image?: string;
  specifications?: string;
  features?: string;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Authentication Guard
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

  // 2. Load and Apply Dynamic Hosting Brand Settings
  const brandSettings = JSON.parse(localStorage.getItem('hosting_settings') || '{}');
  
  const siteName = brandSettings.websiteName || 'Hosting Site';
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

  // Custom logo display
  if (logoUrl && logoUrl.trim() && logoBadgeEl) {
    logoBadgeEl.innerHTML = `<img src="${logoUrl}" class="w-full h-full object-cover rounded-lg" onerror="this.outerHTML='<span class=\'font-extrabold text-lg text-white tracking-tighter\'>${siteName.charAt(0).toUpperCase()}</span>';" />`;
  }

  // Apply visual theme if accent color or theme classes are custom
  if (typeof (window as any).applyTheme === 'function') {
    (window as any).applyTheme();
  }

  // 3. Load Actual Real Data (Starting completely empty by default)
  const users: any[] = JSON.parse(localStorage.getItem('users') || '[]');
  // Filter out any admin accounts to count real customer users
  const standardUsers = users.filter((u: any) => !u.isAdmin);

  const plans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
  const requests: PurchaseRequest[] = JSON.parse(localStorage.getItem('purchase_requests') || '[]');

  // Calculate Real Revenue (Sum of active order prices)
  let totalRevenue = 0;
  let currencySymbols: Record<string, string> = {};

  requests.forEach((req) => {
    if (req.status === 'Active') {
      const priceNum = parseFloat(req.price) || 0;
      totalRevenue += priceNum;
      if (req.currency) {
        currencySymbols[req.currency] = req.currency;
      }
    }
  });

  // Determine standard currency representation (fallback to $)
  const primaryCurrency = Object.keys(currencySymbols)[0] || '$';

  // Calculate distinct states
  const pendingOrders = requests.filter(r => r.status === 'Installing').length;
  const approvedOrders = requests.filter(r => r.status === 'Active').length;
  const rejectedOrders = requests.filter(r => r.status === 'Rejected').length;

  // 4. Update Stats Elements (Zero by default)
  const statRevenueEl = document.getElementById('stat-revenue');
  const statUsersEl = document.getElementById('stat-total-users');
  const statPlansEl = document.getElementById('stat-total-plans');
  const statPendingEl = document.getElementById('stat-pending-orders');
  const statApprovedEl = document.getElementById('stat-approved-orders');
  const statRejectedEl = document.getElementById('stat-rejected-orders');

  if (statRevenueEl) statRevenueEl.textContent = `${primaryCurrency}${totalRevenue.toFixed(2)}`;
  if (statUsersEl) statUsersEl.textContent = standardUsers.length.toString();
  if (statPlansEl) statPlansEl.textContent = plans.length.toString();
  if (statPendingEl) statPendingEl.textContent = pendingOrders.toString();
  if (statApprovedEl) statApprovedEl.textContent = approvedOrders.toString();
  if (statRejectedEl) statRejectedEl.textContent = rejectedOrders.toString();

  // 5. Render Allocation Activity logs
  const requestsBody = document.getElementById('dashboard-requests-body');
  if (requestsBody) {
    if (requests.length === 0) {
      requestsBody.innerHTML = `
        <tr>
          <td colspan="5" class="py-10 text-center text-slate-500 text-xs italic">
            No subscription activities logged yet. Data will populate as users request servers.
          </td>
        </tr>
      `;
    } else {
      requestsBody.innerHTML = requests.slice().reverse().map(req => {
        let statusBadge = '';
        if (req.status === 'Installing') {
          statusBadge = '<span class="text-yellow-400 font-bold flex items-center justify-end gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>Installing</span>';
        } else if (req.status === 'Active') {
          statusBadge = '<span class="text-emerald-400 font-bold flex items-center justify-end gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Active</span>';
        } else {
          statusBadge = '<span class="text-rose-400 font-bold flex items-center justify-end gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>Rejected</span>';
        }

        return `
          <tr class="border-b border-slate-900/40 text-xs hover:bg-white/[0.01] transition">
            <td class="py-4 text-slate-300 font-mono">${req.userEmail}</td>
            <td class="py-4 font-bold text-white">${req.serverName}</td>
            <td class="py-4 text-slate-400">${req.planName}</td>
            <td class="py-4 text-slate-500 font-mono text-[10px]">${req.requestDate || 'N/A'}</td>
            <td class="py-4 text-right">${statusBadge}</td>
          </tr>
        `;
      }).join('');
    }
  }

});
