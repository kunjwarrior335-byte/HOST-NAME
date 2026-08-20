# <p align="center"><img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80" alt="CloudFlow Logo" width="120" height="120" style="border-radius: 24px;" /></p>

# <p align="center">☁️ CloudFlow</p>

<p align="center">
  A premium, high-performance web hosting platform dashboard with a futuristic glassmorphism interface. CloudFlow comes equipped with a comprehensive user control center and a fully functional multi-module administration suite, enabling real-time hosting plan creation, secure order deployment, coupon validation, and deep user management.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.1.0-blue?style=for-the-badge&logo=semver&logoColor=white" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

---

## ✨ Features

- **💎 Premium Glassmorphism UI**: High-fidelity interface styled with blurred card backdrops, subtle glows, and deep cybernetic blue gradients.
- **📱 Fluid Responsive Design**: Tailored layout grids adapting flawlessly across ultra-wide monitors, standard laptops, tablets, and mobile smartphones.
- **👤 Interactive User Dashboard**:
  - Live server subscription status monitor ("Installing" vs. "Active" nodes).
  - Instant plan selection and custom server subdomain mapping.
  - Multi-tier checkout modal with integrated discount coupon validation.
  - Quick redirection to official server panels for fully installed slots.
- **🛡️ Robust Admin Dashboard**:
  - Global metric graphs showing server states, user registers, plan stats, and total billing revenue.
  - Interactive Order Approval workspace with automated secure credential generation and status dispatching.
  - Categorized hosting tiers with specific performance profiles (CPU cores, RAM depth, storage limits, custom port allocations).
  - Secure User Management with the power to assign administrative rights, reset statuses, or purge accounts.
  - Virtual Coupon Control suite supporting maximum usage validation, minimum pricing barriers, expiry timelines, and fixed or percentage discounts.
- **🔔 Notification Log System**: Persistent client alerts logs keeping track of deployments, rejected allocations, and system maintenance.
- **🎨 Dynamic Theme Customization**: Real-time styling engine letting administrators override primary colors, secondary hues, logos, and hero graphics.
- **🗄️ Local Storage Persistence**: Zero physical databases required for sandboxed execution—all users, plans, categories, coupons, and orders are stored inside secure browser key-value stores.
- **✨ Animated Interface**: Handcrafted entrance states, custom active route indicators, and loading micro-transitions.

---

## 📂 Folder Structure

```bash
├── admin-categories.html   # Categories management interface
├── admin-orders.html       # Order processing workspace
├── admin-plans.html        # Subscription tier constructor
├── admin-settings.html     # Brand layout & theme manager
├── admin-users.html        # User permissions & records
├── admin.html              # Admin main overview dashboard
├── assets/                 # Image assets and icons
├── dashboard.html          # User control panel interface
├── index.html              # Marketing Landing Page
├── login.html              # Portal authentication entrance
├── logout.html             # User session cleanup page
├── metadata.json           # Application config & capabilities
├── package.json            # Node dependency configuration
├── register.html           # New account registration view
├── src/
│   ├── App.tsx             # Main React scaffolding
│   ├── admin-categories.ts # Category manager script
│   ├── admin-orders.ts     # Order state & credential logic
│   ├── admin-plans.ts      # Hosting plans database controller
│   ├── admin-settings.ts   # Theme & brand config handler
│   ├── admin-users.ts      # User roster search & filter
│   ├── admin.ts            # Global statistics analyzer
│   ├── dashboard.ts        # Client purchase & server manager
│   ├── index.css           # Global Tailwind CSS directives
│   ├── landing.ts          # Interactive landing page scripts
│   ├── login.ts            # Account authentication controller
│   ├── logout.ts           # Token expiration & cleanup
│   ├── main.tsx            # React virtual DOM mounter
│   ├── register.ts         # User storage registration controller
│   └── theme-init.ts       # Platform theme and brand initializer
├── tsconfig.json           # TypeScript compilation configuration
└── vite.config.ts          # Vite bundler options
```

---

## 🚀 Installation

Follow these steps to run CloudFlow on your local development machine:

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) and **npm** installed.

### 2. Clone and Setup
```bash
# Clone the repository
git clone https://github.com/SKYDO234/CloudFlow.git

# Navigate into the project root directory
cd CloudFlow

# Install dependencies
npm install
```

### 3. Run the Development Server
```bash
# Boot up the local server with hot reloading
npm run dev
```
The application will launch on your local network, typically accessible at `http://localhost:3000`.

### 4. Build for Production
To bundle the client-side SPA into highly optimized static assets:
```bash
npm run build
```
The static bundle will be exported to the `dist/` folder, ready for direct deployment on static web servers, Cloud Run, Vercel, or Netlify.

---

## 🖥 Pages

### 🌐 User-Facing Views
- **Landing Page (`index.html`)**: Polished marketing home page with interactive hosting plan catalogs, dynamic category filtering, a feature grid, and direct CTA buttons.
- **Login (`login.html`)**: Secure entrance with automatic data verification.
- **Register (`register.html`)**: Account creation portal with strict duplication checks.
- **Dashboard (`dashboard.html`)**: Central control panel showing active instances, server specs, and current subscription stats.
- **My Servers**: Subsection of User Dashboard showing active running slots, deployment progress, and deep spec lists.
- **Buy Plans**: Dedicated plan marketplace on the User Dashboard featuring instant checkout modals.
- **Notifications**: Embedded panel tracking order statuses, successful deployments, and configuration modifications.
- **Profile**: Embedded visual badge representing current user credentials, email addresses, and admin clearances.
- **Settings**: Administrative settings allowing quick navigation and logout.
- **Logout (`logout.html`)**: Secure state clearing and smooth redirection.

### ⚙️ Administration Suite
- **Admin Dashboard (`admin.html`)**: High-level statistical command center plotting site stats and system information.
- **Orders (`admin-orders.html`)**: Live orders table with manual approve/reject commands and credential generator models.
- **Plans (`admin-plans.html`)**: CRUD interface to modify core server subscriptions.
- **Categories (`admin-categories.html`)**: Plan tagging organizer with custom descriptions and visual tags.
- **Users (`admin-users.html`)**: Roster browser supporting searching, deletion, and quick administrator toggles.
- **Coupons (`admin-coupons.html`)**: Active discount voucher console containing value, constraints, and expiration management.
- **Settings (`admin-settings.html`)**: Full-range visual customize suite to brand the platform in real-time.

---

## 🎨 UI & Aesthetics

The application represents a state-of-the-art **Glassmorphism design** engineered to deliver an immersive server management experience:
- **Dark Theme**: The dark background consists of a sophisticated `#0B1220` (Midnight Navy) canvas enriched with deep grid patterns (`bg-subtle-grid`) to ensure optimal contrast and readability.
- **Glassmorphism Accentuation**: Interactive boxes are styled with micro-borders, translucent backdrops, and soft ambient drop shadows to mirror polished physical acrylic panels.
- **Responsive Layout**: Elements stack and rearrange dynamically using responsive Tailwind directives (`sm:`, `md:`, `lg:`, `xl:`) so they look premium on both compact screens and large displays.
- **Modern Animations**: Staggered transition cues, glowing micro-interactions on button hover, and dynamic side-drawer movements designed through native CSS transitions.
- **Premium Dashboard**: Professional typography using **Inter** (sans-serif) paired with **JetBrains Mono** for server parameters and console specifications.

---

## 📱 Responsive Compatibility

CloudFlow has been meticulously tested across multiple device form-factors:
- 🖥️ **Desktop (1920x1080 and larger)**: Grand multi-column grid layouts with static side navigation bars and spacious layout grids.
- 💻 **Laptop (1366x768 to 1440x900)**: Compact responsive adjustments, optimal typography sizing, and collapsible containers.
- 📁 **Tablet (768px to 1024px)**: Transition into a side-drawer navigation menu triggered by a high-contrast hamburger button.
- 📱 **Mobile (320px to 480px)**: Refined stacked lists, enlarged touch targets (minimum 44px), card-by-card swipe configurations, and scaled-down display typography.

---

## 🔒 Authentication

CloudFlow handles administrative and user sessions securely:
- **Local Credentials Store**: Direct encryption and verification of client-side registration models inside the browser's `localStorage`.
- **Administrative Clearances**: Built-in authorization guards. Pages inside the `/admin` workspace verify session clearance before loading. Non-administrative users trying to access administrative routes are automatically redirected back to standard dashboards.
- **Session Lifespans**: Seamless login/logout flows that instantly wipe sensitive user data from memory upon logout to prevent session hijacking.

---

## ⚙️ Configuration

Administrators can configure the whole system dynamically through the **Admin Settings Panel**:
- **Website Name & Tagline**: Dynamically update the main platform headings, nav brands, and email headers in real-time.
- **Logo & Banner**: Input custom URLs (such as SVG, PNG, or Unsplash links) to immediately re-skin the dashboard header badges and main landing heroes.
- **Panel URL**: Specify the control panel address (e.g. *https://pterodactyl.yourdomain.com*) that users will open when hitting "Manage".
- **Discord Invite**: Define your official Discord server link so customers instantly receive community redirect prompts upon purchasing server slots.
- **Custom Theme Controls**: Tweak brand primary colors, border radiuses, and ambient glow values.

---

## 📸 Screenshots

### 🖥️ User Dashboard View
```
+-------------------------------------------------------+
|  C CloudFlow      [My Servers] [Buy Plans] [Bell] (A)  |
+-------------------------------------------------------+
|  Welcome back, User!                                  |
|                                                       |
|  [ Your Active Server Nodes ]                         |
|  +-------------------------------------------------+  |
|  | Node: mc-survival-slot   Status: Active         |  |
|  | Specs: 4 Cores, 8GB RAM  [ MANAGE PANEL ]       |  |
|  +-------------------------------------------------+  |
+-------------------------------------------------------+
```

### ⚙️ Admin Command Panel
```
+-------------------------------------------------------+
|  C CloudFlow Admin     [Overview] [Orders] [Settings] |
+-------------------------------------------------------+
|  Global Analytics                                     |
|  [ Active: 12 ]   [ Total Users: 45 ]   [ Revenue: $] |
|                                                       |
|  +-------------------------------------------------+  |
|  | Recent Subscription Order Request               |  |
|  | User: alex@dev.io   Plan: Enterprise node       |  |
|  | [ APPROVE NODE ]   [ REJECT REQUEST ]           |  |
|  +-------------------------------------------------+  |
+-------------------------------------------------------+
```

---

## 🤝 Contributing

We welcome open-source contributions to make CloudFlow even better! Follow these steps to contribute:

1. **Fork the Repository**: Create a personal copy of the repository on GitHub.
2. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/amazing-new-capability
   ```
3. **Commit Your Changes**: Keep commit messages concise, descriptive, and formatted in accordance with semantic commit conventions.
4. **Push to the Branch**:
   ```bash
   git push origin feature/amazing-new-capability
   ```
5. **Open a Pull Request**: Provide a detailed description of the improvements in your PR, referencing any related open issues.

---

## 📜 License

This project is licensed under the **MIT License**. See the `LICENSE` file for more details.

---

## ❤️ Credits

CloudFlow was designed and developed with passion by:

### **SKYDO**

- 🐙 **GitHub**: [SKYDO234](https://github.com/SKYDO234)
- 🎥 **YouTube**: [@SKYDO](https://youtube.com/@SKYDO)
- 💬 **Discord**: [Join the Community](https://discord.gg/vDrBbyP28Z)
