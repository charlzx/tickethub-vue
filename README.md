# TicketHub - Vue.js Ticket Management System

A modern, full-featured ticket management web application built with **Nuxt 3** and **Vue.js**. Manage customer support tickets with an intuitive interface, authentication, and complete CRUD operations.

## 🚀 Features

- **Landing Page** - Hero section with wavy SVG background and decorative elements
- **Authentication** - Secure login/signup with form validation and session management
- **Dashboard** - Real-time statistics (Total, Open, Resolved tickets)
- **Ticket Management** - Full CRUD operations (Create, Read, Update, Delete)
- **Responsive Design** - Mobile-first with tablet and desktop layouts
- **Toast Notifications** - User feedback for all actions
- **Protected Routes** - Middleware-based authentication

## 🛠️ Technologies & Libraries

### Core Framework
- **Nuxt 3** - Vue.js meta-framework with SSR
- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe development

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Radix Vue** - Headless UI components (Dialog, Select, etc.)
- **Lucide Vue** - Icon library

### State & Data Management
- **Pinia** - Vue state management
- **Zod** - Schema validation
- **VueUse** - Vue composition utilities
- **localStorage** - Mock database for tickets and users

### Fonts
- **Inter** - Body text (400-700 weights)
- **Space Grotesk** - Headlines (500, 700 weights)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Clone the Repository
```bash
git clone https://github.com/charlzx/tickethub-vue.git
cd tickethub
```

### Install Dependencies
```bash
npm install
# or
pnpm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000` (or port 9003 if configured).

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```
