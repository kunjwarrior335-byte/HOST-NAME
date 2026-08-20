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
  Tag,
  PlusCircle,
  Edit,
  Trash2,
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle 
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
    Tag,
    PlusCircle,
    Edit,
    Trash2,
    CheckCircle,
    XCircle,
    Clock,
    AlertTriangle
  }
});

interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  expiryDate: string;
  maxUses: number;
  minPurchase: number;
  isActive: boolean;
  uses: number;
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

  // 3. UI References
  const createForm = document.getElementById('create-coupon-form') as HTMLFormElement;
  const editForm = document.getElementById('edit-coupon-form') as HTMLFormElement;
  const couponsTableBody = document.getElementById('coupons-table-body');
  
  const editModal = document.getElementById('edit-coupon-modal');
  const cancelEditBtn = document.getElementById('cancel-edit-coupon');

  // Edit Modal Inputs
  const editIdInput = document.getElementById('edit-coupon-id') as HTMLInputElement;
  const editCodeInput = document.getElementById('edit-coupon-code') as HTMLInputElement;
  const editTypeSelect = document.getElementById('edit-coupon-type') as HTMLSelectElement;
  const editValueInput = document.getElementById('edit-coupon-value') as HTMLInputElement;
  const editExpiryInput = document.getElementById('edit-coupon-expiry') as HTMLInputElement;
  const editMaxUsesInput = document.getElementById('edit-coupon-max-uses') as HTMLInputElement;
  const editMinPurchaseInput = document.getElementById('edit-coupon-min-purchase') as HTMLInputElement;
  const editStatusSelect = document.getElementById('edit-coupon-status') as HTMLSelectElement;

  function getCoupons(): Coupon[] {
    return JSON.parse(localStorage.getItem('coupons') || '[]');
  }

  function saveCoupons(coupons: Coupon[]) {
    localStorage.setItem('coupons', JSON.stringify(coupons));
  }

  // 4. Render Table
  function renderCoupons() {
    if (!couponsTableBody) return;
    const coupons = getCoupons();

    if (coupons.length === 0) {
      couponsTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="py-12 text-center text-slate-500 text-xs italic">
            No coupons configured. Create a coupon in the left panel to begin.
          </td>
        </tr>
      `;
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];

    couponsTableBody.innerHTML = coupons.map(coupon => {
      // Expiry display
      let expiryLabel = 'Never';
      let isExpired = false;
      if (coupon.expiryDate) {
        expiryLabel = coupon.expiryDate;
        if (coupon.expiryDate < todayStr) {
          isExpired = true;
          expiryLabel = `<span class="text-rose-400 font-bold">${coupon.expiryDate} (Expired)</span>`;
        }
      }

      // Discount display
      const discountLabel = coupon.discountType === 'percentage' 
        ? `<span class="font-mono text-purple-400 font-bold">${coupon.value}% Off</span>`
        : `<span class="font-mono text-emerald-400 font-bold">$${coupon.value} Off</span>`;

      // Constraints display
      const minPurchaseLabel = coupon.minPurchase && coupon.minPurchase > 0
        ? `Min Spend: $${coupon.minPurchase}`
        : 'No Minimum';

      // Usage progress
      const maxUsesText = coupon.maxUses && coupon.maxUses > 0 ? coupon.maxUses.toString() : '∞';
      const usageLabel = `<span class="font-mono text-slate-300 font-semibold">${coupon.uses || 0}</span> <span class="text-slate-500">/ ${maxUsesText} uses</span>`;

      // Status
      const statusBadge = coupon.isActive
        ? '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>'
        : '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-500/10 text-slate-400 border border-slate-500/20">Inactive</span>';

      return `
        <tr class="border-b border-[#243454]/30 text-xs hover:bg-white/[0.01] transition">
          <td class="py-4.5 pr-4 font-bold text-white tracking-wide font-mono uppercase">${coupon.code}</td>
          <td class="py-4.5 pr-4">${discountLabel}</td>
          <td class="py-4.5 pr-4">
            <div class="text-slate-300 font-medium">${minPurchaseLabel}</div>
            <div class="text-slate-500 text-[10px] mt-0.5">Expires: ${expiryLabel}</div>
          </td>
          <td class="py-4.5 pr-4">${usageLabel}</td>
          <td class="py-4.5 pr-4">${statusBadge}</td>
          <td class="py-4.5 text-right">
            <div class="flex justify-end gap-2">
              <button 
                class="p-1.5 rounded-lg bg-[#16213E] hover:bg-[#243454] text-slate-300 hover:text-white transition btn-edit-coupon"
                data-id="${coupon.id}"
                title="Edit Coupon"
              >
                <i data-lucide="edit" class="w-3.5 h-3.5"></i>
              </button>
              <button 
                class="p-1.5 rounded-lg bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/10 hover:border-rose-500/30 text-rose-400 transition btn-delete-coupon"
                data-id="${coupon.id}"
                title="Delete Coupon"
              >
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Re-create lucide icons for inside tables
    createIcons({
      icons: { Edit, Trash2 }
    });

    // Attach Action Listeners
    document.querySelectorAll('.btn-edit-coupon').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) openEditModal(id);
      });
    });

    document.querySelectorAll('.btn-delete-coupon').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) deleteCoupon(id);
      });
    });
  }

  // 5. Create Coupon Handler
  if (createForm) {
    createForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const codeInput = document.getElementById('coupon-code') as HTMLInputElement;
      const typeSelect = document.getElementById('coupon-type') as HTMLSelectElement;
      const valueInput = document.getElementById('coupon-value') as HTMLInputElement;
      const expiryInput = document.getElementById('coupon-expiry') as HTMLInputElement;
      const maxUsesInput = document.getElementById('coupon-max-uses') as HTMLInputElement;
      const minPurchaseInput = document.getElementById('coupon-min-purchase') as HTMLInputElement;
      const statusSelect = document.getElementById('coupon-status') as HTMLSelectElement;

      const code = codeInput.value.trim().toUpperCase();
      const type = typeSelect.value as 'percentage' | 'fixed';
      const value = parseFloat(valueInput.value);
      const expiryDate = expiryInput.value || '';
      const maxUses = parseInt(maxUsesInput.value) || 0;
      const minPurchase = parseFloat(minPurchaseInput.value) || 0;
      const isActive = statusSelect.value === 'active';

      if (!code) return;

      const coupons = getCoupons();

      // Check uniqueness
      if (coupons.some(c => c.code === code)) {
        alert('A coupon with this code already exists. Please choose a unique coupon code identifier.');
        return;
      }

      const newCoupon: Coupon = {
        id: 'CPN-' + Date.now().toString(),
        code,
        discountType: type,
        value,
        expiryDate,
        maxUses,
        minPurchase,
        isActive,
        uses: 0
      };

      coupons.push(newCoupon);
      saveCoupons(coupons);

      // Reset form
      createForm.reset();
      renderCoupons();
    });
  }

  // 6. Edit Modal Helpers
  function openEditModal(id: string) {
    const coupons = getCoupons();
    const coupon = coupons.find(c => c.id === id);
    if (!coupon) return;

    editIdInput.value = coupon.id;
    editCodeInput.value = coupon.code;
    editTypeSelect.value = coupon.discountType;
    editValueInput.value = coupon.value.toString();
    editExpiryInput.value = coupon.expiryDate || '';
    editMaxUsesInput.value = coupon.maxUses > 0 ? coupon.maxUses.toString() : '';
    editMinPurchaseInput.value = coupon.minPurchase > 0 ? coupon.minPurchase.toString() : '';
    editStatusSelect.value = coupon.isActive ? 'active' : 'inactive';

    if (editModal) {
      editModal.classList.remove('hidden');
      editModal.classList.add('flex');
    }
  }

  function closeEditModal() {
    if (editModal) {
      editModal.classList.remove('flex');
      editModal.classList.add('hidden');
    }
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', closeEditModal);
  }

  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const id = editIdInput.value;
      const code = editCodeInput.value.trim().toUpperCase();
      const type = editTypeSelect.value as 'percentage' | 'fixed';
      const value = parseFloat(editValueInput.value);
      const expiryDate = editExpiryInput.value || '';
      const maxUses = parseInt(editMaxUsesInput.value) || 0;
      const minPurchase = parseFloat(editMinPurchaseInput.value) || 0;
      const isActive = editStatusSelect.value === 'active';

      if (!id || !code) return;

      const coupons = getCoupons();
      const idx = coupons.findIndex(c => c.id === id);

      if (idx !== -1) {
        // Check code uniqueness excluding current coupon itself
        if (coupons.some((c, i) => i !== idx && c.code === code)) {
          alert('Another coupon with this code already exists. Please choose a unique coupon code.');
          return;
        }

        coupons[idx] = {
          ...coupons[idx],
          code,
          discountType: type,
          value,
          expiryDate,
          maxUses,
          minPurchase,
          isActive
        };

        saveCoupons(coupons);
        closeEditModal();
        renderCoupons();
      }
    });
  }

  // 7. Delete Coupon
  function deleteCoupon(id: string) {
    const confirmDelete = confirm('Are you sure you want to delete this coupon code? It will no longer be applicable at checkout.');
    if (!confirmDelete) return;

    const coupons = getCoupons();
    const filtered = coupons.filter(c => c.id !== id);
    saveCoupons(filtered);
    renderCoupons();
  }

  // Initial table load
  renderCoupons();
});
