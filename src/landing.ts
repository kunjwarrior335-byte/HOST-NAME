import {
  createIcons,
  Shield,
  Server,
  Cpu,
  Zap,
  Activity,
  HelpCircle,
  MessageSquare,
  ChevronRight,
  User,
  LayoutDashboard,
  ShieldAlert,
  ArrowRight,
  Database,
  Check
} from 'lucide';
import './theme-init.ts';

// Initialize Lucide icons
createIcons({
  icons: {
    Shield,
    Server,
    Cpu,
    Zap,
    Activity,
    HelpCircle,
    MessageSquare,
    ChevronRight,
    User,
    LayoutDashboard,
    ShieldAlert,
    ArrowRight,
    Database,
    Check
  }
});

// Manage Landing Page state
document.addEventListener('DOMContentLoaded', () => {
  // Check auth state to customize header buttons
  const currentUserStr = localStorage.getItem('current_user');
  const authNav = document.getElementById('auth-nav');
  const heroButtons = document.getElementById('hero-buttons');

  if (currentUserStr) {
    const user = JSON.parse(currentUserStr);
    
    // Header navigation for logged in user
    if (authNav) {
      authNav.innerHTML = `
        <a href="/dashboard.html" class="px-5 py-2.5 rounded-xl bg-[#16213E] border border-[#243454] hover:border-blue-500/50 text-sm font-semibold text-white transition duration-300 flex items-center gap-2">
          <i data-lucide="layout-dashboard" class="w-4 h-4 text-blue-400"></i>
          Dashboard
        </a>
      `;
    }

    // Hero buttons for logged in user
    if (heroButtons) {
      heroButtons.innerHTML = `
        <a href="/dashboard.html" class="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:from-blue-500 hover:to-blue-400 hover:shadow-lg hover:shadow-blue-500/20 transition duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 justify-center">
          Go to Dashboard
          <i data-lucide="arrow-right" class="w-5 h-5"></i>
        </a>
      `;
    }
  }

  // Load hosting plans from localStorage
  const plansContainer = document.getElementById('plans-container');
  const plansData = localStorage.getItem('hosting_plans');
  const plans = plansData ? JSON.parse(plansData) : [];

  if (plansContainer) {
    if (plans.length > 0) {
      // Render plans
      plansContainer.innerHTML = plans.map((plan: any) => `
        <div class="premium-card premium-card-hover p-8 flex flex-col justify-between h-full border-[#243454]">
          <div>
            <div class="flex justify-between items-center mb-6">
              <span class="text-xs uppercase font-mono tracking-widest text-[#60a5fa] font-bold bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">${plan.category || 'VIRTUAL NODE'}</span>
              <span class="text-xs text-slate-400">Cloud Slot</span>
            </div>
            
            <h3 class="text-2xl font-bold text-white mb-2">${plan.name}</h3>
            <p class="text-slate-400 text-sm mb-6 leading-relaxed">${plan.description || 'Premium scalable server slot built for corporate workloads.'}</p>
            
            <div class="flex items-baseline gap-1 mb-8">
              <span class="text-4xl font-extrabold text-white">${plan.currency || '$'}${plan.price}</span>
              <span class="text-slate-500 text-sm">/ mo</span>
            </div>

            <ul class="space-y-3.5 mb-8 text-sm text-slate-300">
              <li class="flex items-center gap-2">
                <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                <span>High Performance Node Architecture</span>
              </li>
              <li class="flex items-center gap-2">
                <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                <span>Automated SSD Storage Replication</span>
              </li>
              <li class="flex items-center gap-2">
                <i data-lucide="check" class="w-4 h-4 text-emerald-400 shrink-0"></i>
                <span>Standard SLA Guard Monitoring</span>
              </li>
            </ul>
          </div>
          
          <a href="/dashboard.html?tab=buy-plans" class="btn-primary w-full py-3.5 text-center block text-sm">Deploy Now</a>
        </div>
      `).join('');
    }

    // Re-initialize icons inside dynamically populated containers
    createIcons({
      icons: {
        ShieldAlert,
        Server,
        Check
      }
    });
  }

  // Set general settings from admin control
  const settingsStr = localStorage.getItem('admin_settings');
  const settings = settingsStr ? JSON.parse(settingsStr) : {};

  // Discord button update
  const discordBtn = document.getElementById('discord-btn');
  if (discordBtn && settings.discord_link) {
    discordBtn.setAttribute('href', settings.discord_link);
  }
});
