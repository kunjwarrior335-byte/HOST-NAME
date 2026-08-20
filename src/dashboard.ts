import { 
  createIcons, 
  LayoutDashboard, 
  Server, 
  ShoppingCart, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Menu,
  Shield, 
  Activity, 
  Plus, 
  Compass, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  ExternalLink,
  ChevronRight,
  ShieldAlert
} from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
createIcons({
  icons: {
    LayoutDashboard,
    Server,
    ShoppingCart,
    Bell,
    User,
    Settings,
    LogOut,
    Menu,
    Shield,
    Activity,
    Plus,
    Compass,
    CheckCircle,
    AlertTriangle,
    Clock,
    ExternalLink,
    ChevronRight,
    ShieldAlert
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
}

interface NotificationItem {
  id: string;
  userEmail: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'alert';
  date: string;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Auth Guard
  const currentUserStr = localStorage.getItem('current_user');
  if (!currentUserStr) {
    window.location.href = '/login.html';
    return;
  }
  const currentUser = JSON.parse(currentUserStr);

  // Set user profile visuals
  const userHandles = document.querySelectorAll('.user-handle');
  userHandles.forEach(el => el.textContent = currentUser.username);
  const userEmails = document.querySelectorAll('.user-email');
  userEmails.forEach(el => el.textContent = currentUser.email);
  const userAvatars = document.querySelectorAll('.user-avatar-initial');
  userAvatars.forEach(el => el.textContent = currentUser.username.charAt(0).toUpperCase());

  // Show Admin button if admin is logged in
  if (currentUser.isAdmin) {
    const adminLinkContainer = document.getElementById('admin-link-container');
    if (adminLinkContainer) {
      adminLinkContainer.innerHTML = `
        <a href="/admin.html" class="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 font-bold transition duration-300 border border-blue-500/10">
          <i data-lucide="shield" class="w-5 h-5"></i>
          <span>Admin Control Panel</span>
        </a>
      `;
      createIcons({ icons: { Shield } });
    }
  }

  // 2. Tab Navigation System
  const sidebarButtons = document.querySelectorAll('.sidebar-btn');
  const viewSections = document.querySelectorAll('.view-section');

  function switchTab(tabId: string) {
    // Deactivate all buttons and hide views
    sidebarButtons.forEach(btn => {
      btn.classList.remove('bg-blue-600/20', 'border-blue-500/40', 'text-white');
      btn.classList.add('text-slate-400');
      const ind = btn.querySelector('.active-indicator');
      if (ind) ind.classList.add('opacity-0');
    });

    viewSections.forEach(view => {
      view.classList.add('hidden');
      view.classList.remove('opacity-100', 'translate-y-0');
    });

    // Activate selected button
    const targetBtn = document.querySelector(`.sidebar-btn[data-tab="${tabId}"]`);
    if (targetBtn) {
      targetBtn.classList.add('bg-blue-600/20', 'border-blue-500/40', 'text-white');
      targetBtn.classList.remove('text-slate-400');
      const ind = targetBtn.querySelector('.active-indicator');
      if (ind) ind.classList.remove('opacity-0');
    }

    // Show target view with animation
    const targetView = document.getElementById(`view-${tabId}`);
    if (targetView) {
      targetView.classList.remove('hidden');
      // Force redraw
      void targetView.offsetWidth;
      targetView.classList.add('opacity-100', 'translate-y-0');
    }

    // Run tab-specific reload
    if (tabId === 'dashboard') loadDashboardHome();
    if (tabId === 'my-servers') loadMyServers();
    if (tabId === 'buy-plans') loadBuyPlans();
    if (tabId === 'notifications') loadNotifications();
    if (tabId === 'profile') loadProfileSection();
  }

  sidebarButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (tabId) switchTab(tabId);
    });
  });

  // Handle direct tab navigation from URL (e.g. index.html redirections)
  const urlParams = new URLSearchParams(window.location.search);
  const requestedTab = urlParams.get('tab');
  if (requestedTab && ['dashboard', 'my-servers', 'buy-plans', 'notifications', 'profile', 'settings'].includes(requestedTab)) {
    switchTab(requestedTab);
  } else {
    switchTab('dashboard'); // Default
  }

  // 3. TAB LOGIC: DASHBOARD HOME
  function loadDashboardHome() {
    const requests: PurchaseRequest[] = JSON.parse(localStorage.getItem('purchase_requests') || '[]');
    const userRequests = requests.filter(r => r.userEmail === currentUser.email);

    // Calculate Counts
    const total = userRequests.length;
    const pending = userRequests.filter(r => r.status === 'Installing').length;
    const approved = userRequests.filter(r => r.status === 'Active').length;
    const rejected = userRequests.filter(r => r.status === 'Rejected').length;

    // Display Counts
    document.getElementById('count-total')!.textContent = total.toString();
    document.getElementById('count-pending')!.textContent = pending.toString();
    document.getElementById('count-approved')!.textContent = approved.toString();
    document.getElementById('count-rejected')!.textContent = rejected.toString();

    // Latest Notification Block
    const notifications: NotificationItem[] = JSON.parse(localStorage.getItem('notifications') || '[]');
    const userNotifications = notifications.filter(n => n.userEmail === currentUser.email);
    const latestNotifyBox = document.getElementById('latest-notification-box');

    if (latestNotifyBox) {
      if (userNotifications.length === 0) {
        latestNotifyBox.innerHTML = `
          <div class="p-6 text-center text-slate-500 text-sm italic">
            No notification logs. Your dashboard activities are empty.
          </div>
        `;
      } else {
        const latest = userNotifications[0]; // Assume 0 is latest
        let typeIcon = 'bell';
        let typeClass = 'bg-blue-500/10 border-blue-500/20 text-blue-400';
        if (latest.type === 'success') {
          typeIcon = 'check-circle';
          typeClass = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
        } else if (latest.type === 'alert') {
          typeIcon = 'alert-triangle';
          typeClass = 'bg-rose-500/10 border-rose-500/20 text-rose-400';
        }

        latestNotifyBox.innerHTML = `
          <div class="flex items-start gap-4 p-5 rounded-xl bg-[#0F172A] border border-[#243454]">
            <div class="w-10 h-10 rounded-xl ${typeClass} flex items-center justify-center shrink-0">
              <i data-lucide="${typeIcon}" class="w-5 h-5"></i>
            </div>
            <div class="flex-grow min-w-0">
              <div class="flex justify-between items-start gap-2 mb-1">
                <h4 class="font-bold text-white text-sm truncate">${latest.title}</h4>
                <span class="text-[10px] text-slate-500 shrink-0 font-mono">${latest.date}</span>
              </div>
              <p class="text-slate-400 text-xs leading-relaxed">${latest.message}</p>
            </div>
          </div>
        `;
        createIcons({ icons: { Bell, CheckCircle, AlertTriangle } });
      }
    }

    // Recent Orders Table
    const recentOrdersContainer = document.getElementById('recent-orders-container');
    if (recentOrdersContainer) {
      if (userRequests.length === 0) {
        recentOrdersContainer.innerHTML = `
          <tr>
            <td colspan="4" class="py-10 text-center text-slate-500 text-sm italic">
              No recent subscriptions mapped. Go to plans tab to deploy.
            </td>
          </tr>
        `;
      } else {
        recentOrdersContainer.innerHTML = userRequests.slice(0, 5).map(req => {
          let statusLabel = '';
          if (req.status === 'Installing') {
            statusLabel = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 flex items-center gap-1.5 w-fit"><span class="h-1 w-1 bg-yellow-400 rounded-full animate-ping"></span>Installing...</span>';
          } else if (req.status === 'Active') {
            statusLabel = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5 w-fit">Active</span>';
          } else {
            statusLabel = '<span class="px-2.5 py-1 text-[10px] font-bold rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1.5 w-fit">Rejected</span>';
          }

          return `
            <tr class="border-b border-[#243454]/45 text-xs">
              <td class="py-4 font-bold text-white">${req.serverName}</td>
              <td class="py-4 text-slate-400">${req.planName}</td>
              <td class="py-4 font-mono text-blue-400 font-bold">${req.currency}${req.price}/mo</td>
              <td class="py-4">${statusLabel}</td>
            </tr>
          `;
        }).join('');
      }
    }
  }

  // 4. TAB LOGIC: MY SERVERS
  function loadMyServers() {
    const requests: PurchaseRequest[] = JSON.parse(localStorage.getItem('purchase_requests') || '[]');
    const userRequests = requests.filter(r => r.userEmail === currentUser.email);
    const serversGrid = document.getElementById('my-servers-grid');

    if (serversGrid) {
      if (userRequests.length === 0) {
        serversGrid.innerHTML = `
          <div class="col-span-full py-16 text-center premium-card rounded-2xl border border-dashed border-slate-700/40 max-w-xl mx-auto px-6 border-[#243454]">
            <div class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4 text-blue-400">
              <i data-lucide="server" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold mb-1">No Active Cloud Nodes</h3>
            <p class="text-slate-400 text-xs mb-6">
              You haven't requested any server allocations yet. Deploy state-of-the-art clusters in our Plans tab.
            </p>
            <button onclick="document.querySelector('.sidebar-btn[data-tab=\\'buy-plans\\']').click();" class="px-5 py-2.5 btn-primary text-xs shadow-blue-500/20">
              Explore Fleets
            </button>
          </div>
        `;
        createIcons({ icons: { Server } });
      } else {
        serversGrid.innerHTML = userRequests.map(srv => {
          const isPending = srv.status === 'Installing';
          const isActive = srv.status === 'Active';
          const isRejected = srv.status === 'Rejected';

          // Manage button check (enabled only if panelUrl is not empty)
          const panelUrlValid = srv.panelUrl && srv.panelUrl.trim() !== '';
          const manageBtnClass = panelUrlValid 
            ? 'btn-primary shadow-blue-500/20' 
            : 'bg-slate-800 text-slate-500 border border-slate-700/30 cursor-not-allowed';
          
          let statusBadge = '';
          if (isPending) {
            statusBadge = `<div class="px-3 py-1 rounded-full text-[10px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-ping"></span>Installing...</div>`;
          } else if (isActive) {
            statusBadge = `<div class="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">Active</div>`;
          } else {
            statusBadge = `<div class="px-3 py-1 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1.5">Rejected</div>`;
          }

          return `
            <div class="premium-card p-6 border-[#243454] flex flex-col justify-between">
              
              <div>
                <div class="flex justify-between items-start mb-4">
                  <div>
                    <h3 class="text-lg font-bold text-white flex items-center gap-2">
                      <i data-lucide="server" class="w-5 h-5 text-blue-400 shrink-0"></i>
                      <span class="truncate max-w-[150px]">${srv.serverName}</span>
                    </h3>
                    <span class="text-[11px] text-slate-400 font-mono">${srv.planName}</span>
                  </div>
                  ${statusBadge}
                </div>

                ${isActive ? `
                  <div class="space-y-2.5 my-5 bg-[#0F172A] p-4 rounded-xl border border-[#243454]/40">
                    <div class="flex justify-between text-xs">
                      <span class="text-slate-500 font-medium">Panel Username:</span>
                      <span class="text-slate-300 font-mono select-all truncate max-w-[140px]" title="${srv.panelEmail}">${srv.panelEmail || 'N/A'}</span>
                    </div>
                    <div class="flex justify-between text-xs">
                      <span class="text-slate-500 font-medium">Panel Password:</span>
                      <span class="text-slate-300 font-mono select-all truncate max-w-[140px]" title="${srv.panelPassword}">${srv.panelPassword || 'N/A'}</span>
                    </div>
                  </div>
                ` : `
                  <div class="my-5 py-6 text-center rounded-xl bg-slate-900/25 border border-[#243454]/30 text-slate-500 text-xs italic">
                    ${isPending ? 'Hardware node provisioning. Authentication credentials will display here upon admin cluster verification.' : 'Cluster request declined by root administration.'}
                  </div>
                `}
              </div>

              <div class="pt-4 border-t border-[#243454]">
                ${isActive && !panelUrlValid ? `
                  <p class="text-[10px] text-yellow-500/70 mb-3 text-center">Panel URL is being set up by Administrator.</p>
                ` : ''}
                <button 
                  data-url="${srv.panelUrl || ''}"
                  class="w-full py-2.5 rounded-xl text-xs font-bold transition duration-300 flex items-center justify-center gap-2 ${manageBtnClass}"
                  ${panelUrlValid ? '' : 'disabled'}
                >
                  Manage Node
                  <i data-lucide="external-link" class="w-4 h-4"></i>
                </button>
              </div>

            </div>
          `;
        }).join('');

        createIcons({ icons: { Server, ExternalLink } });

        // Add redirection to buttons
        const manageButtons = serversGrid.querySelectorAll('button[data-url]');
        manageButtons.forEach(btn => {
          btn.addEventListener('click', () => {
            const url = btn.getAttribute('data-url');
            if (url) {
              window.open(url, '_blank');
            }
          });
        });
      }
    }
  }

  // 5. TAB LOGIC: BUY PLANS
  let selectedPlanToBuy: HostingPlan | null = null;
  function loadBuyPlans() {
    const plans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
    const buyPlansGrid = document.getElementById('buy-plans-grid');

    if (buyPlansGrid) {
      if (plans.length === 0) {
        buyPlansGrid.innerHTML = `
          <div class="col-span-full py-16 text-center premium-card rounded-2xl border border-dashed border-slate-700/40 max-w-xl mx-auto px-6 border-[#243454]">
            <div class="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4 text-blue-400">
              <i data-lucide="compass" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold mb-1">No Active Blueprints Configured</h3>
            <p class="text-slate-400 text-xs">
              The platform registry has no active subscription plans. Log in with the Administrator account to launch customizable hosting plans.
            </p>
          </div>
        `;
        createIcons({ icons: { Compass } });
      } else {
        buyPlansGrid.innerHTML = plans.map(plan => `
          <div class="premium-card p-6 border-[#243454] flex flex-col justify-between h-full">
            <div>
              <div class="relative w-full h-36 rounded-xl overflow-hidden mb-5 bg-slate-950/40 border border-[#243454]/60">
                ${plan.image ? `
                  <img src="${plan.image}" alt="${plan.name}" class="w-full h-full object-cover opacity-85" onerror="this.onerror=null; this.innerHTML='<div class=\\'flex items-center justify-center h-full bg-slate-900/50 text-slate-500\\'>No Image</div>';" />
                ` : `
                  <div class="flex items-center justify-center h-full bg-slate-900/50 text-slate-500">
                    <i data-lucide="server" class="w-10 h-10 text-slate-600"></i>
                  </div>
                `}
                <div class="absolute top-2.5 right-2.5 px-2.5 py-0.5 text-[10px] rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-md font-medium">
                  ${plan.category}
                </div>
              </div>

              <h3 class="text-xl font-bold text-white mb-2">${plan.name}</h3>
              <p class="text-slate-400 text-xs mb-6 leading-relaxed">${plan.description || 'Premium scalable cloud slot.'}</p>
            </div>

            <div class="pt-4 border-t border-[#243454]/50 flex items-center justify-between gap-4">
              <div>
                <span class="text-2xl font-black text-white">${plan.currency || '$'}${plan.price}</span>
                <span class="text-slate-500 text-[10px] block">/ monthly</span>
              </div>
              <button 
                data-id="${plan.id}"
                class="px-5 py-2.5 btn-primary text-xs buy-btn shadow-blue-500/20"
              >
                Purchase Plan
              </button>
            </div>
          </div>
        `).join('');

        createIcons({ icons: { Server } });

        // Bind Buy Buttons
        const buyBtns = buyPlansGrid.querySelectorAll('.buy-btn');
        buyBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const planId = btn.getAttribute('data-id');
            const foundPlan = plans.find(p => p.id === planId);
            if (foundPlan) {
              selectedPlanToBuy = foundPlan;
              openPurchaseModal(foundPlan);
            }
          });
        });
      }
    }
  }

  // Purchase Modal Helpers
  const purchaseModal = document.getElementById('purchase-modal');
  const modalPlanName = document.getElementById('modal-plan-name');
  const modalPlanPrice = document.getElementById('modal-plan-price');
  const serverNameInput = document.getElementById('purchase-server-name') as HTMLInputElement;
  const cancelPurchaseBtn = document.getElementById('cancel-purchase');
  const confirmPurchaseForm = document.getElementById('confirm-purchase-form');

  let appliedCoupon: any = null;
  let finalPriceValue: string = '';

  function openPurchaseModal(plan: HostingPlan) {
    if (purchaseModal && modalPlanName && modalPlanPrice && serverNameInput) {
      modalPlanName.textContent = plan.name;
      modalPlanPrice.textContent = `${plan.currency || '$'}${plan.price} / mo`;
      serverNameInput.value = `${currentUser.username.toLowerCase()}-${plan.name.toLowerCase().replace(/\s+/g, '-')}-slot`;
      
      // Reset coupon states
      appliedCoupon = null;
      finalPriceValue = plan.price;
      const couponInput = document.getElementById('purchase-coupon-code') as HTMLInputElement;
      if (couponInput) couponInput.value = '';
      
      const feedback = document.getElementById('coupon-feedback');
      if (feedback) {
        feedback.classList.add('hidden');
        feedback.textContent = '';
      }
      
      const finalPriceContainer = document.getElementById('modal-final-price-container');
      if (finalPriceContainer) {
        finalPriceContainer.classList.add('hidden');
      }

      purchaseModal.classList.remove('hidden');
      purchaseModal.classList.add('flex');
    }
  }

  function closePurchaseModal() {
    if (purchaseModal) {
      purchaseModal.classList.remove('flex');
      purchaseModal.classList.add('hidden');
    }
    selectedPlanToBuy = null;
  }

  if (cancelPurchaseBtn) {
    cancelPurchaseBtn.addEventListener('click', closePurchaseModal);
  }

  const applyCouponBtn = document.getElementById('apply-coupon-btn');
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', () => {
      const couponInput = document.getElementById('purchase-coupon-code') as HTMLInputElement;
      const feedback = document.getElementById('coupon-feedback');
      const finalPriceContainer = document.getElementById('modal-final-price-container');
      const finalPriceSpan = document.getElementById('modal-final-price');

      if (!selectedPlanToBuy || !couponInput || !feedback) return;

      const code = couponInput.value.trim().toUpperCase();
      if (!code) {
        feedback.textContent = 'Please enter a coupon code.';
        feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
        feedback.classList.remove('hidden');
        return;
      }

      const coupons = JSON.parse(localStorage.getItem('coupons') || '[]');
      const coupon = coupons.find((c: any) => c.code.toUpperCase() === code);

      if (!coupon) {
        feedback.textContent = 'Invalid coupon code.';
        feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
        feedback.classList.remove('hidden');
        appliedCoupon = null;
        finalPriceValue = selectedPlanToBuy.price;
        if (finalPriceContainer) finalPriceContainer.classList.add('hidden');
        return;
      }

      if (!coupon.isActive) {
        feedback.textContent = 'This coupon is inactive.';
        feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
        feedback.classList.remove('hidden');
        appliedCoupon = null;
        finalPriceValue = selectedPlanToBuy.price;
        if (finalPriceContainer) finalPriceContainer.classList.add('hidden');
        return;
      }

      // Validate expiry
      if (coupon.expiryDate) {
        const todayStr = new Date().toISOString().split('T')[0];
        if (coupon.expiryDate < todayStr) {
          feedback.textContent = 'This coupon has expired.';
          feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
          feedback.classList.remove('hidden');
          appliedCoupon = null;
          finalPriceValue = selectedPlanToBuy.price;
          if (finalPriceContainer) finalPriceContainer.classList.add('hidden');
          return;
        }
      }

      // Validate maximum uses
      if (coupon.maxUses && coupon.maxUses > 0 && coupon.uses >= coupon.maxUses) {
        feedback.textContent = 'This coupon has reached its maximum usage limit.';
        feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
        feedback.classList.remove('hidden');
        appliedCoupon = null;
        finalPriceValue = selectedPlanToBuy.price;
        if (finalPriceContainer) finalPriceContainer.classList.add('hidden');
        return;
      }

      // Validate minimum purchase
      const planPrice = parseFloat(selectedPlanToBuy.price);
      if (coupon.minPurchase && coupon.minPurchase > 0 && planPrice < coupon.minPurchase) {
        feedback.textContent = `Minimum purchase amount of ${selectedPlanToBuy.currency || '$'}${coupon.minPurchase} not met.`;
        feedback.className = 'text-[11px] font-semibold text-rose-400 mt-1';
        feedback.classList.remove('hidden');
        appliedCoupon = null;
        finalPriceValue = selectedPlanToBuy.price;
        if (finalPriceContainer) finalPriceContainer.classList.add('hidden');
        return;
      }

      // If valid, calculate discount
      appliedCoupon = coupon;
      let discountAmount = 0;
      if (coupon.discountType === 'percentage') {
        discountAmount = planPrice * (parseFloat(coupon.value) / 100);
      } else {
        discountAmount = parseFloat(coupon.value);
      }

      const finalPrice = Math.max(0, planPrice - discountAmount);
      finalPriceValue = finalPrice.toFixed(2);

      feedback.textContent = `Coupon applied successfully! Saving of ${selectedPlanToBuy.currency || '$'}${discountAmount.toFixed(2)}.`;
      feedback.className = 'text-[11px] font-semibold text-emerald-400 mt-1';
      feedback.classList.remove('hidden');

      if (finalPriceContainer && finalPriceSpan) {
        finalPriceSpan.textContent = `${selectedPlanToBuy.currency || '$'}${finalPriceValue} / mo`;
        finalPriceContainer.classList.remove('hidden');
      }
    });
  }

  if (confirmPurchaseForm) {
    confirmPurchaseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedPlanToBuy) return;

      const serverName = serverNameInput.value.trim();
      if (!serverName) return;

      const requests: PurchaseRequest[] = JSON.parse(localStorage.getItem('purchase_requests') || '[]');
      
      const newRequest: PurchaseRequest = {
        id: 'REQ-' + Date.now().toString(),
        userEmail: currentUser.email,
        userName: currentUser.username,
        serverName,
        planName: selectedPlanToBuy.name,
        price: finalPriceValue || selectedPlanToBuy.price,
        currency: selectedPlanToBuy.currency,
        status: 'Installing',
        requestDate: new Date().toLocaleDateString('en-US', { hour: '2-digit', minute: '2-digit' })
      };

      requests.unshift(newRequest); // Add newest first
      localStorage.setItem('purchase_requests', JSON.stringify(requests));

      // Decrement coupon use
      if (appliedCoupon) {
        const coupons = JSON.parse(localStorage.getItem('coupons') || '[]');
        const couponIndex = coupons.findIndex((c: any) => c.id === appliedCoupon.id);
        if (couponIndex !== -1) {
          coupons[couponIndex].uses = (coupons[couponIndex].uses || 0) + 1;
          localStorage.setItem('coupons', JSON.stringify(coupons));
        }
      }

      // Create Notification
      const notifications: NotificationItem[] = JSON.parse(localStorage.getItem('notifications') || '[]');
      notifications.unshift({
        id: 'NOTIFY-' + Date.now().toString(),
        userEmail: currentUser.email,
        title: 'Provision Registering',
        message: `Your cloud subscription request for node "${serverName}" has been successfully logged. Status: Installing...`,
        type: 'info',
        date: new Date().toLocaleDateString('en-US', { hour: '2-digit', minute: '2-digit' })
      });
      localStorage.setItem('notifications', JSON.stringify(notifications));

      closePurchaseModal();
      
      // Update bell indicator
      updateNotificationBell();

      // Get Discord link
      const settingsStr = localStorage.getItem('hosting_settings');
      const settings = settingsStr ? JSON.parse(settingsStr) : {};
      const inviteUrl = settings.discordInviteLink || 'https://discord.gg/';

      // Redirect user to Discord link with visual timing delay
      const redirectMsg = document.createElement('div');
      redirectMsg.className = 'fixed inset-0 z-50 bg-[#0B1220]/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6';
      redirectMsg.innerHTML = `
        <div class="premium-card p-10 rounded-2xl max-w-md border-[#243454] shadow-2xl">
          <div class="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
            <i data-lucide="compass" class="w-8 h-8 text-blue-400 animate-spin"></i>
          </div>
          <h2 class="text-2xl font-bold text-white mb-3">Connecting Cluster...</h2>
          <p class="text-slate-400 text-sm leading-relaxed mb-6">
            Your server purchase request is successfully registered! We are now routing you to the official Administration Discord server to finalize node activation.
          </p>
          <span class="text-xs text-blue-400 font-bold uppercase tracking-wider animate-pulse">Redirecting in 3 seconds...</span>
        </div>
      `;
      document.body.appendChild(redirectMsg);
      createIcons({ icons: { Compass } });

      setTimeout(() => {
        window.location.href = inviteUrl;
      }, 3000);
    });
  }

  // 6. TAB LOGIC: NOTIFICATIONS
  function loadNotifications() {
    const notifications: NotificationItem[] = JSON.parse(localStorage.getItem('notifications') || '[]');
    const userNotifications = notifications.filter(n => n.userEmail === currentUser.email);
    const notificationsList = document.getElementById('notifications-list');

    if (notificationsList) {
      if (userNotifications.length === 0) {
        notificationsList.innerHTML = `
          <div class="py-16 text-center premium-card rounded-2xl border border-dashed border-slate-700/40 text-slate-400 text-sm italic border-[#243454]">
            No active notification alerts configured for your profile.
          </div>
        `;
      } else {
        notificationsList.innerHTML = userNotifications.map(n => {
          let typeClass = 'bg-blue-500/10 border-blue-500/20 text-blue-400';
          let typeIcon = 'bell';
          if (n.type === 'success') {
            typeClass = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
            typeIcon = 'check-circle';
          } else if (n.type === 'alert') {
            typeClass = 'bg-rose-500/10 border-rose-500/20 text-rose-400';
            typeIcon = 'alert-triangle';
          }

          return `
            <div class="premium-card p-5 border-[#243454] flex items-start gap-4 hover:border-slate-700 transition duration-300" data-id="${n.id}">
              <div class="w-10 h-10 rounded-xl ${typeClass} flex items-center justify-center shrink-0">
                <i data-lucide="${typeIcon}" class="w-5 h-5"></i>
              </div>
              <div class="flex-grow min-w-0">
                <div class="flex justify-between items-start gap-2 mb-1">
                  <h4 class="font-bold text-white text-sm truncate">${n.title}</h4>
                  <span class="text-[10px] text-slate-500 shrink-0 font-mono">${n.date}</span>
                </div>
                <p class="text-slate-400 text-xs leading-relaxed">${n.message}</p>
              </div>
            </div>
          `;
        }).join('');

        createIcons({ icons: { Bell, CheckCircle, AlertTriangle } });
      }
    }
  }

  // Clear all notifications helper
  const clearNotificationsBtn = document.getElementById('clear-notifications-btn');
  if (clearNotificationsBtn) {
    clearNotificationsBtn.addEventListener('click', () => {
      let notifications: NotificationItem[] = JSON.parse(localStorage.getItem('notifications') || '[]');
      // Keep only notifications belonging to OTHER users
      notifications = notifications.filter(n => n.userEmail !== currentUser.email);
      localStorage.setItem('notifications', JSON.stringify(notifications));
      loadNotifications();
      updateNotificationBell();
    });
  }

  // Notification Bell Badge Helper
  function updateNotificationBell() {
    const notifications: NotificationItem[] = JSON.parse(localStorage.getItem('notifications') || '[]');
    const userNotifications = notifications.filter(n => n.userEmail === currentUser.email);
    const bellBadge = document.getElementById('bell-badge');
    if (bellBadge) {
      if (userNotifications.length === 0) {
        bellBadge.classList.add('hidden');
      } else {
        bellBadge.classList.remove('hidden');
        bellBadge.textContent = userNotifications.length.toString();
      }
    }
  }
  updateNotificationBell();

  // 7. TAB LOGIC: PROFILE SECTION
  function loadProfileSection() {
    const profUsernameInput = document.getElementById('profile-username') as HTMLInputElement;
    const profEmailInput = document.getElementById('profile-email') as HTMLInputElement;
    
    if (profUsernameInput && profEmailInput) {
      profUsernameInput.value = currentUser.username;
      profEmailInput.value = currentUser.email;
    }
  }

  // Edit Profile Form Submit
  const profileForm = document.getElementById('profile-edit-form');
  const profileError = document.getElementById('profile-error');
  const profileSuccess = document.getElementById('profile-success');

  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (profileError) profileError.classList.add('hidden');
      if (profileSuccess) profileSuccess.classList.add('hidden');

      const newUsername = (document.getElementById('profile-username') as HTMLInputElement).value.trim();
      const newEmail = (document.getElementById('profile-email') as HTMLInputElement).value.trim().toLowerCase();

      if (!newUsername || !newEmail) {
        if (profileError) {
          profileError.textContent = 'Inputs cannot be left blank.';
          profileError.classList.remove('hidden');
        }
        return;
      }

      // Read users list
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIdx = users.findIndex((u: any) => u.email === currentUser.email);

      if (userIdx !== -1) {
        // Prevent setting duplicate email
        if (newEmail !== currentUser.email) {
          const emailExists = users.some((u: any) => u.email === newEmail);
          if (emailExists) {
            if (profileError) {
              profileError.textContent = 'Email is registered to another user.';
              profileError.classList.remove('hidden');
            }
            return;
          }
        }

        // Update database
        users[userIdx].username = newUsername;
        users[userIdx].email = newEmail;
        localStorage.setItem('users', JSON.stringify(users));

        // Update current session
        currentUser.username = newUsername;
        currentUser.email = newEmail;
        localStorage.setItem('current_user', JSON.stringify(currentUser));

        // Reload visual names
        userHandles.forEach(el => el.textContent = newUsername);
        userEmails.forEach(el => el.textContent = newEmail);
        userAvatars.forEach(el => el.textContent = newUsername.charAt(0).toUpperCase());

        if (profileSuccess) {
          profileSuccess.textContent = 'Profile details updated successfully!';
          profileSuccess.classList.remove('hidden');
        }
      }
    });
  }

  // Change Password Form Submit
  const passwordForm = document.getElementById('password-change-form');
  const passwordError = document.getElementById('password-error');
  const passwordSuccess = document.getElementById('password-success');

  if (passwordForm) {
    passwordForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (passwordError) passwordError.classList.add('hidden');
      if (passwordSuccess) passwordSuccess.classList.add('hidden');

      const currentPass = (document.getElementById('current-password') as HTMLInputElement).value;
      const newPass = (document.getElementById('new-password') as HTMLInputElement).value;
      const confirmNewPass = (document.getElementById('confirm-new-password') as HTMLInputElement).value;

      if (!currentPass || !newPass || !confirmNewPass) {
        if (passwordError) {
          passwordError.textContent = 'All password lines must be completed.';
          passwordError.classList.remove('hidden');
        }
        return;
      }

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIdx = users.findIndex((u: any) => u.email === currentUser.email);

      if (userIdx !== -1) {
        const user = users[userIdx];
        if (user.password !== currentPass) {
          if (passwordError) {
            passwordError.textContent = 'Current passcode does not match registered security key.';
            passwordError.classList.remove('hidden');
          }
          return;
        }

        if (newPass.length < 5) {
          if (passwordError) {
            passwordError.textContent = 'New passcode must be at least 5 characters long.';
            passwordError.classList.remove('hidden');
          }
          return;
        }

        if (newPass !== confirmNewPass) {
          if (passwordError) {
            passwordError.textContent = 'Confirm key mismatch. Passwords do not match.';
            passwordError.classList.remove('hidden');
          }
          return;
        }

        // Save
        users[userIdx].password = newPass;
        localStorage.setItem('users', JSON.stringify(users));

        // Reset fields
        (document.getElementById('current-password') as HTMLInputElement).value = '';
        (document.getElementById('new-password') as HTMLInputElement).value = '';
        (document.getElementById('confirm-new-password') as HTMLInputElement).value = '';

        if (passwordSuccess) {
          passwordSuccess.textContent = 'Passcode changed successfully.';
          passwordSuccess.classList.remove('hidden');
        }
      }
    });
  }

});
