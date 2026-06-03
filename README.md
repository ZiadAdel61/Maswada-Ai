# Maswada AI (مسودة الذكاء الاصطناعي) - Frontend

This is the frontend React client for **Maswada AI**, a modern, bilingual (English/Arabic), AI-powered note-taking application. The interface features a sleek glassmorphic design, real-time autosave capabilities, localized route protection, and dynamic content-based text direction control.

---

## 🎨 Design & Key Features

*   **⚡ Modern Tech Stack**: Powered by **React 19**, **TypeScript**, and **Vite** for lightning-fast hot module replacement (HMR) and optimized build times.
*   **✨ Glassmorphic UI**: Styled using **Tailwind CSS v4** with a custom dark/light theme structure utilizing modern CSS variable overrides and beautiful glassmorphism layer cards (`.glass-card`).
*   **🌐 Complete Bilingual Support (i18n)**: Fully translated interfaces (English and Arabic) with smooth layout changes using `react-intl`, dynamic URL locale-prefixes (`/:locale`), and a dedicated language switching context.
*   **↔️ Dynamic RTL/LTR Text Direction**: Auto-detects the script language of titles and contents dynamically (using regex analysis) to shift input fields between LTR and RTL layouts in real time.
*   **🤖 Integrated AI Helper Tools**: Easy access to powerful backend services powered by OpenAI:
    *   **Translate**: Seamless translation of notes between English and Arabic.
    *   **Summarize**: Generate clean summaries of note content.
    *   **Rewrite Modes**: Instantly rewrite or adjust the tone of your text (Comedy, Casual, Formal).
*   **💾 Real-time Auto-Save**: Keeps track of edits and automatically synchronizes content in the background with a visual status indicator (unsaved, saving, saved).
*   **🔐 Secure Client Routing**: Dynamic routing built with **React Router v7** and authenticated route guarding via **Clerk Authentication**.

---

## 📁 Project Structure

Inside the `frontend/src` directory, you will find:

```
src/
├── app/                  # Application routing and page-level layouts
│   ├── layout/           # AppLayout, Header, and Footer components
│   ├── pages/            # Core views (HomePage, NotePage, SignIn, SignUp, NotFound)
│   └── App.tsx           # Router endpoints configuration with locale prefixing
├── components/           # Reusable components
│   ├── Note/             # Note-specific components (e.g., AutoSave indicator)
│   ├── common/           # Route guards, glass card wrappers, and locale providers
│   └── ui/               # Core atomic styling elements (buttons, inputs, dropdowns, sonner toast)
├── contexts/             # Global contexts (LanguageProvider for locale context)
├── hooks/                # Custom React hooks
│   ├── useAiFeatures.ts  # Handles AI actions (translate, rewrite, summarize)
│   ├── useAutoSave.ts    # Logic for debounced auto-saving
│   ├── useLanguage.ts    # Locale switching and RTL helper state
│   └── useNoteApi.ts     # CRUD actions to interact with the backend API
├── i18n/                 # Translation JSON dictionaries (en.json, ar.json)
├── lib/                  # Helper utilities (Tailwind merges, text direction utilities)
├── index.css             # Tailwind v4 configuration, base styles, and glassmorphic layers
└── main.tsx              # React entry point wrapped in necessary providers
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the root of the `frontend` folder with the following variables:

```env
# Clerk Publishable Key (Get this from your Clerk dashboard)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...

# Backend API server URL (Defaults to http://localhost:3001 if omitted)
VITE_API_BASE_URL=http://localhost:3001
```

---

## 🚀 Setup & Execution

### 1. Install Dependencies
Ensure you have Node.js 18+ installed. Run the following command inside the `frontend` directory:
```bash
npm install
```

### 2. Run the Development Server
Run the local dev server (default port `5173`):
```bash
npm run dev
```

### 3. Build for Production
Compile and bundle the project for production deployment:
```bash
npm run build
```

### 4. Preview Production Build Locally
Verify the production build output:
```bash
npm run preview
```

### 5. Code Quality (Linter)
Validate code formatting and type safety:
```bash
npm run lint
```

---

## 🛠️ Key Dependencies

| Dependency | Purpose |
| :--- | :--- |
| **react** / **react-dom** (v19) | Core UI library |
| **@clerk/react** | Authentication flows and auth status hooks |
| **react-router-dom** (v7) | Locale-prefixed client routing |
| **react-intl** | Internationalization translation utility |
| **tailwindcss** / **@tailwindcss/vite** (v4) | Utility-first styling framework |
| **lucide-react** | Vector icon library |
| **sonner** | Toast notifications |

---

## 🔒 Authentication & API Communication

*   **Auth Provider**: The app is wrapped in `<ClerkProvider>` at the root `main.tsx`.
*   **Protected Routes**: Pages under `/:locale` require active sessions. Accessing them redirects unauthorized users through the `ProtectedRoute` component.
*   **Backend Requests**: The client automatically interacts with the configured API URL. Be sure the backend server is running in parallel.
