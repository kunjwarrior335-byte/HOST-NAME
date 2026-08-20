import './index.css';
import { 
  createIcons, 
  Menu, 
  X, 
  LayoutDashboard, 
  ShoppingCart, 
  Plus, 
  FolderKanban, 
  Users, 
  Settings, 
  Server, 
  LogOut,
  Bell,
  Shield,
  User,
  Info,
  CreditCard,
  ChevronDown,
  Check,
  AlertCircle,
  RefreshCw,
  Cpu,
  Database,
  HardDrive,
  HelpCircle,
  Activity,
  Key,
  Lock,
  Mail,
  Eye,
  EyeOff
} from 'lucide';

// Global Hamburger Menu functionality for the whole site
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons globally to ensure all icons on pages render perfectly
  createIcons({
    icons: {
      Menu,
      X,
      LayoutDashboard,
      ShoppingCart,
      Plus,
      FolderKanban,
      Users,
      Settings,
      Server,
      LogOut,
      Bell,
      Shield,
      User,
      Info,
      CreditCard,
      ChevronDown,
      Check,
      AlertCircle,
      RefreshCw,
      Cpu,
      Database,
      HardDrive,
      HelpCircle,
      Activity,
      Key,
      Lock,
      Mail,
      Eye,
      EyeOff
    }
  });

  const hamburgerBtn = document.getElementById('hamburger-btn');
  const sidebar = document.getElementById('hamburger-sidebar');
  const overlay = document.getElementById('hamburger-overlay');
  const closeBtn = document.getElementById('hamburger-close');

  if (hamburgerBtn && sidebar && overlay) {
    const openMenu = () => {
      sidebar.classList.remove('-translate-x-full');
      sidebar.classList.add('translate-x-0');
      overlay.classList.remove('opacity-0', 'pointer-events-none');
      overlay.classList.add('opacity-100', 'pointer-events-auto');
      document.body.classList.add('overflow-hidden');
    };

    const closeMenu = () => {
      sidebar.classList.add('-translate-x-full');
      sidebar.classList.remove('translate-x-0');
      overlay.classList.add('opacity-0', 'pointer-events-none');
      overlay.classList.remove('opacity-100', 'pointer-events-auto');
      document.body.classList.remove('overflow-hidden');
    };

    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = sidebar.classList.contains('translate-x-0');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu();
      });
    }

    overlay.addEventListener('click', () => {
      closeMenu();
    });

    // Close when clicking outside of the sidebar
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (!sidebar.contains(target) && !hamburgerBtn.contains(target) && sidebar.classList.contains('translate-x-0')) {
        closeMenu();
      }
    });

    // Handle clicks inside navigation links to close menu automatically
    sidebar.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        closeMenu();
      });
    });
  }
});
