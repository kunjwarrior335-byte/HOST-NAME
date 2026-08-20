import { 
  createIcons, 
  LayoutDashboard, 
  ShoppingCart, 
  Plus, 
  FolderKanban, 
  Users, 
  Settings, 
  LogOut, 
  Folder, 
  Edit, 
  Trash2, 
  PlusCircle, 
  Database 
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
    Folder,
    Edit,
    Trash2,
    PlusCircle,
    Database
  }
});

interface Category {
  id: string;
  name: string;
  description: string;
}

interface HostingPlan {
  id: string;
  name: string;
  category: string;
  price: string;
  currency: string;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Auth Guard Check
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

  // 2. Load Brand configurations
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

  // 3. UI Form elements
  const createForm = document.getElementById('create-category-form') as HTMLFormElement;
  const nameInput = document.getElementById('category-name') as HTMLInputElement;
  const descInput = document.getElementById('category-description') as HTMLTextAreaElement;

  const editModal = document.getElementById('edit-category-modal');
  const editForm = document.getElementById('edit-category-form') as HTMLFormElement;
  const editIdInput = document.getElementById('edit-cat-id') as HTMLInputElement;
  const editNameInput = document.getElementById('edit-cat-name') as HTMLInputElement;
  const editDescInput = document.getElementById('edit-cat-desc') as HTMLTextAreaElement;
  const cancelEditBtn = document.getElementById('cancel-edit-category');

  const container = document.getElementById('categories-grid-container');

  function getCategories(): Category[] {
    return JSON.parse(localStorage.getItem('hosting_categories') || '[]');
  }

  function getPlansCountForCategory(catName: string): number {
    const plans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
    return plans.filter(p => p.category === catName).length;
  }

  // 4. Render categories registry
  function renderCategories() {
    if (!container) return;
    const list = getCategories();

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center border border-dashed border-slate-850 rounded-2xl p-6">
          <div class="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4 text-purple-400">
            <i data-lucide="database" class="w-6 h-6"></i>
          </div>
          <h3 class="text-xs font-bold text-white mb-1">No Custom Categories</h3>
          <p class="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
            Create categories first so you can select them when publishing web hosting plan templates.
          </p>
        </div>
      `;
      createIcons({ icons: { Database } });
      return;
    }

    container.innerHTML = list.map(cat => {
      const planCount = getPlansCountForCategory(cat.name);
      return `
        <div class="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-purple-500/25 transition duration-300">
          <div class="space-y-3">
            <div class="flex justify-between items-start">
              <div class="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                <i data-lucide="folder" class="w-5 h-5"></i>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[9px] font-bold font-mono tracking-wider bg-slate-950/60 text-slate-400 border border-slate-900 flex items-center gap-1.5">${planCount} Templates</span>
            </div>
            <div>
              <h4 class="font-extrabold text-white text-base truncate">${cat.name}</h4>
              <p class="text-slate-400 text-xs mt-1.5 leading-relaxed line-clamp-3">${cat.description}</p>
            </div>
          </div>

          <div class="flex gap-2 pt-4 border-t border-slate-900/60 mt-4">
            <button 
              type="button"
              class="flex-1 py-2 rounded-xl bg-slate-950/40 hover:bg-slate-900 text-slate-300 text-[11px] font-semibold border border-slate-900 flex items-center justify-center gap-1 transition cursor-pointer btn-edit-cat"
              data-id="${cat.id}"
            >
              <i data-lucide="edit" class="w-3.5 h-3.5 text-purple-400"></i>
              <span>Edit Node</span>
            </button>
            <button 
              type="button"
              class="w-10 h-10 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/15 flex items-center justify-center text-rose-400 hover:text-rose-300 transition cursor-pointer btn-delete-cat"
              data-id="${cat.id}"
            >
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    createIcons({
      icons: { Folder, Edit, Trash2 }
    });

    // Hook listeners
    document.querySelectorAll('.btn-edit-cat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) triggerEdit(id);
      });
    });

    document.querySelectorAll('.btn-delete-cat').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) triggerDelete(id);
      });
    });
  }

  // 5. Create Action
  if (createForm) {
    createForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      const description = descInput.value.trim();

      if (!name || !description) return;

      const list = getCategories();
      
      // Duplication verification
      const dup = list.find(c => c.name.toLowerCase() === name.toLowerCase());
      if (dup) {
        alert('A category with this specific identifier already exists.');
        return;
      }

      const newCat: Category = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        description
      };

      list.push(newCat);
      localStorage.setItem('hosting_categories', JSON.stringify(list));

      createForm.reset();
      renderCategories();
    });
  }

  // 6. Delete Action
  function triggerDelete(id: string) {
    const list = getCategories();
    const cat = list.find(c => c.id === id);
    if (!cat) return;

    // Check if category currently contains published plans
    const count = getPlansCountForCategory(cat.name);
    if (count > 0) {
      alert(`This category cannot be deleted because it is currently linked to ${count} active hosting plan template(s). Delete or re-categorize those templates first.`);
      return;
    }

    const confirmDelete = confirm(`Are you sure you want to permanently delete category "${cat.name}"?`);
    if (!confirmDelete) return;

    const filtered = list.filter(c => c.id !== id);
    localStorage.setItem('hosting_categories', JSON.stringify(filtered));
    renderCategories();
  }

  // 7. Edit Action
  function triggerEdit(id: string) {
    const list = getCategories();
    const cat = list.find(c => c.id === id);
    if (!cat) return;

    editIdInput.value = id;
    editNameInput.value = cat.name;
    editDescInput.value = cat.description;

    if (editModal) {
      editModal.classList.remove('hidden');
      editModal.classList.add('flex');
    }
  }

  if (cancelEditBtn && editModal) {
    cancelEditBtn.addEventListener('click', () => {
      editModal.classList.add('hidden');
      editModal.classList.remove('flex');
    });
  }

  if (editForm) {
    editForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const id = editIdInput.value;
      const newName = editNameInput.value.trim();
      const newDesc = editDescInput.value.trim();

      if (!newName || !newDesc) return;

      const list = getCategories();
      const catIndex = list.findIndex(c => c.id === id);

      if (catIndex !== -1) {
        const oldName = list[catIndex].name;
        list[catIndex].name = newName;
        list[catIndex].description = newDesc;

        localStorage.setItem('hosting_categories', JSON.stringify(list));

        // Dynamically update existing plans with the renamed category to avoid breaking mappings!
        const plans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
        let planUpdated = false;
        plans.forEach(p => {
          if (p.category === oldName) {
            p.category = newName;
            planUpdated = true;
          }
        });
        if (planUpdated) {
          localStorage.setItem('hosting_plans', JSON.stringify(plans));
        }

        if (editModal) {
          editModal.classList.add('hidden');
          editModal.classList.remove('flex');
        }

        renderCategories();
      }
    });
  }

  // Initial render
  renderCategories();
});
