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
  Search, 
  ChevronDown, 
  UploadCloud, 
  PlusCircle, 
  Trash2, 
  Cpu 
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
    Search,
    ChevronDown,
    UploadCloud,
    PlusCircle,
    Trash2,
    Cpu
  }
});

interface HostingPlan {
  id: string;
  name: string;
  category: string;
  price: string;
  currency: string;
  currencySymbol?: string;
  description: string;
  image?: string;
  specifications?: string; // Newline separated specs
  features?: string;       // Newline separated features
}

// Rich World Currency Registry
const worldCurrencies = [
  { country: 'United States', code: 'USD', symbol: '$' },
  { country: 'Eurozone', code: 'EUR', symbol: '€' },
  { country: 'United Kingdom', code: 'GBP', symbol: '£' },
  { country: 'Japan', code: 'JPY', symbol: '¥' },
  { country: 'Canada', code: 'CAD', symbol: 'CA$' },
  { country: 'Australia', code: 'AUD', symbol: 'A$' },
  { country: 'India', code: 'INR', symbol: '₹' },
  { country: 'Singapore', code: 'SGD', symbol: 'S$' },
  { country: 'Switzerland', code: 'CHF', symbol: 'Fr.' },
  { country: 'China', code: 'CNY', symbol: '¥' },
  { country: 'Brazil', code: 'BRL', symbol: 'R$' },
  { country: 'South Africa', code: 'ZAR', symbol: 'R' }
];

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

  // 2. Load Brand Info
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

  // 3. Form and Interactive State Elements
  const form = document.getElementById('create-plan-form') as HTMLFormElement;
  const categorySelect = document.getElementById('plan-category') as HTMLSelectElement;
  const planNameInput = document.getElementById('plan-name') as HTMLInputElement;
  const planPriceInput = document.getElementById('plan-price') as HTMLInputElement;
  const planCurrencyCode = document.getElementById('plan-currency') as HTMLInputElement;
  const planCurrencySymbol = document.getElementById('plan-currency-symbol') as HTMLInputElement;
  const planImageUrlInput = document.getElementById('plan-image-url') as HTMLInputElement;
  const planImageFileInput = document.getElementById('plan-image-file') as HTMLInputElement;
  const fileUploadLabel = document.getElementById('file-upload-label');
  const planDescriptionInput = document.getElementById('plan-description') as HTMLTextAreaElement;
  const planSpecsInput = document.getElementById('plan-specifications') as HTMLTextAreaElement;
  const planFeaturesInput = document.getElementById('plan-features') as HTMLTextAreaElement;

  // Currency Dropdown Elements
  const currencyDropdownBtn = document.getElementById('currency-dropdown-btn');
  const selectedCurrencyLabel = document.getElementById('selected-currency-label');
  const currencySearchPanel = document.getElementById('currency-search-panel');
  const currencySearchInput = document.getElementById('currency-search-input') as HTMLInputElement;
  const currencyListContainer = document.getElementById('currency-list-container');

  // Live Preview Elements
  const previewName = document.getElementById('preview-name');
  const previewCategory = document.getElementById('preview-category');
  const previewDescription = document.getElementById('preview-description');
  const previewSpecsList = document.getElementById('preview-specs-list');
  const previewPrice = document.getElementById('preview-price');
  const previewImageContainer = document.getElementById('preview-image-container');

  const activePlansGrid = document.getElementById('active-plans-grid');

  let uploadedImageBase64 = '';

  // 4. Load Categories list
  function loadCategoriesList() {
    const categories: any[] = JSON.parse(localStorage.getItem('hosting_categories') || '[]');
    if (categorySelect) {
      categorySelect.innerHTML = '<option value="" disabled selected>Select active category</option>';
      if (categories.length === 0) {
        categorySelect.innerHTML += '<option value="Default" disabled>No categories found. Create one first!</option>';
      } else {
        categories.forEach(cat => {
          categorySelect.innerHTML += `<option value="${cat.name}">${cat.name}</option>`;
        });
      }
    }
  }

  loadCategoriesList();

  // 5. Searchable Currency Selector Setup
  function renderCurrencyList(filterQuery = '') {
    if (!currencyListContainer) return;
    const cleanQuery = filterQuery.toLowerCase().trim();

    const filtered = worldCurrencies.filter(cur => {
      return cur.country.toLowerCase().includes(cleanQuery) || 
             cur.code.toLowerCase().includes(cleanQuery) || 
             cur.symbol.toLowerCase().includes(cleanQuery);
    });

    if (filtered.length === 0) {
      currencyListContainer.innerHTML = `<div class="p-3 text-[10px] text-slate-500 text-center italic">No currencies match query</div>`;
      return;
    }

    currencyListContainer.innerHTML = filtered.map(cur => {
      return `
        <button 
          type="button"
          class="w-full text-left px-3 py-2 text-xs hover:bg-purple-600/20 text-slate-300 hover:text-white flex items-center justify-between transition border-b border-slate-900/40 select-currency-btn"
          data-code="${cur.code}"
          data-symbol="${cur.symbol}"
          data-label="${cur.country} (${cur.code})"
        >
          <span>${cur.country} <span class="text-[10px] font-mono text-slate-500 ml-1">(${cur.code})</span></span>
          <span class="font-bold text-purple-400 font-mono">${cur.symbol}</span>
        </button>
      `;
    }).join('');

    // Attach click triggers
    document.querySelectorAll('.select-currency-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLButtonElement;
        const code = target.getAttribute('data-code') || 'USD';
        const symbol = target.getAttribute('data-symbol') || '$';
        const label = target.getAttribute('data-label') || '';

        planCurrencyCode.value = code;
        planCurrencySymbol.value = symbol;
        if (selectedCurrencyLabel) selectedCurrencyLabel.textContent = label;

        // Hide Panel
        if (currencySearchPanel) currencySearchPanel.classList.add('hidden');
        updateLivePreview();
      });
    });
  }

  if (currencyDropdownBtn && currencySearchPanel) {
    currencyDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currencySearchPanel.classList.toggle('hidden');
      if (!currencySearchPanel.classList.contains('hidden') && currencySearchInput) {
        currencySearchInput.focus();
      }
    });
  }

  if (currencySearchInput) {
    currencySearchInput.addEventListener('input', (e) => {
      renderCurrencyList((e.target as HTMLInputElement).value);
    });
  }

  // Close currency search when clicking outside
  document.addEventListener('click', () => {
    if (currencySearchPanel) currencySearchPanel.classList.add('hidden');
  });

  renderCurrencyList();

  // Set Default Currency Label on start
  if (selectedCurrencyLabel) {
    selectedCurrencyLabel.textContent = 'United States (USD)';
  }

  // 6. Handle Image Upload & Previews
  if (planImageFileInput) {
    planImageFileInput.addEventListener('change', (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (fileUploadLabel) fileUploadLabel.textContent = file.name;
        
        // Read file as Base64 Data URL
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            uploadedImageBase64 = event.target.result as string;
            // Clear static URL input to avoid confusion
            if (planImageUrlInput) planImageUrlInput.value = '';
            updateLivePreview();
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (planImageUrlInput) {
    planImageUrlInput.addEventListener('input', () => {
      if (planImageUrlInput.value.trim() !== '') {
        uploadedImageBase64 = ''; // Clear uploaded file base64 state
        if (planImageFileInput) planImageFileInput.value = '';
        if (fileUploadLabel) fileUploadLabel.textContent = 'Choose visual file...';
      }
      updateLivePreview();
    });
  }

  // 7. Interactive Live Preview Updater
  function updateLivePreview() {
    const name = planNameInput.value.trim() || 'Enterprise Virtual Machine';
    const category = categorySelect.value || 'CATEGORY';
    const description = planDescriptionInput.value.trim() || 'Brief marketing outline summarizing the purpose of this cluster...';
    const priceVal = parseFloat(planPriceInput.value) || 0;
    const currencySym = planCurrencySymbol.value || '$';

    if (previewName) previewName.textContent = name;
    if (previewCategory) previewCategory.textContent = category;
    if (previewDescription) previewDescription.textContent = description;
    if (previewPrice) previewPrice.innerHTML = `${currencySym}${priceVal.toFixed(2)}<span class="text-[10px] text-slate-500 font-normal">/mo</span>`;

    // Process Specs textarea to list
    if (previewSpecsList) {
      const specsRaw = planSpecsInput.value.trim();
      if (!specsRaw) {
        previewSpecsList.innerHTML = `<li class="flex items-center gap-1.5"><span class="w-1 h-1 rounded-full bg-slate-700"></span>Specs will list here</li>`;
      } else {
        const specLines = specsRaw.split('\n').filter(line => line.trim() !== '');
        previewSpecsList.innerHTML = specLines.map(line => {
          return `<li class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span><span class="truncate">${line}</span></li>`;
        }).join('');
      }
    }

    // Process Preview Image
    if (previewImageContainer) {
      const finalImageSource = uploadedImageBase64 || planImageUrlInput.value.trim();
      if (finalImageSource) {
        previewImageContainer.innerHTML = `<img src="${finalImageSource}" class="w-full h-full object-cover" onerror="this.outerHTML='<i data-lucide=\'server\' class=\'w-12 h-12 text-slate-850\'></i>';" />`;
      } else {
        previewImageContainer.innerHTML = `<i data-lucide="server" class="w-12 h-12 text-slate-800"></i>`;
      }
    }
  }

  // Connect live listeners
  [planNameInput, planPriceInput, planDescriptionInput, planSpecsInput].forEach(inp => {
    inp.addEventListener('input', updateLivePreview);
  });
  categorySelect.addEventListener('change', updateLivePreview);

  // 8. Handle Form Submit (Plan Creation)
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = planNameInput.value.trim();
      const category = categorySelect.value;
      const price = planPriceInput.value.trim();
      const currency = planCurrencyCode.value;
      const symbol = planCurrencySymbol.value;
      const description = planDescriptionInput.value.trim();
      const specifications = planSpecsInput.value.trim();
      const features = planFeaturesInput.value.trim();
      const image = uploadedImageBase64 || planImageUrlInput.value.trim() || '';

      if (!name || !category || !price || !description) {
        alert('Please fill out all core fields.');
        return;
      }

      const activePlans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
      
      const newPlan: HostingPlan = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        category,
        price,
        currency,
        currencySymbol: symbol,
        description,
        specifications,
        features,
        image
      };

      activePlans.push(newPlan);
      localStorage.setItem('hosting_plans', JSON.stringify(activePlans));

      // Reset
      form.reset();
      uploadedImageBase64 = '';
      if (fileUploadLabel) fileUploadLabel.textContent = 'Choose visual file...';
      if (selectedCurrencyLabel) selectedCurrencyLabel.textContent = 'United States (USD)';
      planCurrencyCode.value = 'USD';
      planCurrencySymbol.value = '$';

      // Updates
      updateLivePreview();
      renderActivePlans();
      alert('Hosting Plan deployed successfully!');
    });
  }

  // 9. Render and Delete Active Plans
  function renderActivePlans() {
    if (!activePlansGrid) return;
    const activePlans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');

    if (activePlans.length === 0) {
      activePlansGrid.innerHTML = `
        <div class="col-span-full py-16 text-center border border-dashed border-slate-800 rounded-3xl p-6">
          <div class="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4 text-purple-400">
            <i data-lucide="cpu" class="w-6 h-6"></i>
          </div>
          <h3 class="text-sm font-bold text-white mb-1">No Active Cloud Templates</h3>
          <p class="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
            Configure parameters above to deploy virtual instance tiers. The grids are currently clean and empty.
          </p>
        </div>
      `;
      createIcons({ icons: { Cpu } });
      return;
    }

    activePlansGrid.innerHTML = activePlans.map(plan => {
      const finalImageSource = plan.image || '';
      let imgHtml = `<div class="h-28 bg-slate-950/50 flex items-center justify-center text-slate-700 border-b border-slate-900/60"><i data-lucide="server" class="w-8 h-8"></i></div>`;
      if (finalImageSource) {
        imgHtml = `<div class="h-28 relative border-b border-slate-900/60"><img src="${finalImageSource}" class="w-full h-full object-cover" onerror="this.outerHTML='<div class=\'h-28 bg-slate-950/50 flex items-center justify-center text-slate-700\'><i data-lucide=\'server\' class=\'w-8 h-8\'></i></div>';" /></div>`;
      }

      return `
        <div class="glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between hover:border-purple-500/20 transition duration-300">
          <div>
            ${imgHtml}
            <div class="p-4 space-y-2">
              <div>
                <span class="text-[8px] font-bold text-purple-400 font-mono tracking-widest uppercase block">${plan.category}</span>
                <h4 class="text-sm font-black text-white mt-0.5 truncate">${plan.name}</h4>
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed line-clamp-2">${plan.description}</p>
            </div>
          </div>

          <div class="p-4 border-t border-slate-900 bg-slate-950/40 flex items-center justify-between">
            <span class="text-xs font-bold text-purple-400 font-mono">${plan.currencySymbol || '$'}${plan.price}/mo</span>
            <button 
              type="button"
              class="w-8 h-8 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 flex items-center justify-center transition cursor-pointer delete-plan-btn"
              data-id="${plan.id}"
              title="Delete Template"
            >
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    createIcons({
      icons: { Server, Trash2 }
    });

    // Attach deletion triggers
    document.querySelectorAll('.delete-plan-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget as HTMLButtonElement).getAttribute('data-id');
        if (id) deletePlan(id);
      });
    });
  }

  function deletePlan(id: string) {
    const confirmDelete = confirm('Are you sure you want to permanently delete this hosting plan template?');
    if (!confirmDelete) return;

    let activePlans: HostingPlan[] = JSON.parse(localStorage.getItem('hosting_plans') || '[]');
    activePlans = activePlans.filter(p => p.id !== id);
    localStorage.setItem('hosting_plans', JSON.stringify(activePlans));

    renderActivePlans();
  }

  // Initial active plan list load
  renderActivePlans();
});
