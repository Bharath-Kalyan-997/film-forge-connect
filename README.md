# 🎬 Film Forge Connect

> **A collaborative platform for independent filmmakers, crew, and creatives to connect, create, and collaborate.**

![Film Forge Connect Banner](https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80)

---

## 🌟 Overview

**Film Forge Connect** is a full-stack creative workspace built for the independent film community. It brings together:

- 🎭 **Crew Call Board** – Post and discover paid/deferred gigs for VFX artists, cinematographers, sound designers, and more
- 🗂️ **Kanban Project Room** – A Notion-style task board to manage your film's production pipeline (Pre-Production → Production → Post → Done)
- 🖼️ **Reference Moodboard** – Pin and share color palettes, lighting setups, and framing references with your crew
- 💬 **Department Forums** – Screenwriting, cinematography, VFX, casting, and more
- 🎟️ **Festival Deadlines Tracker** – Never miss a Sundance, SXSW, or Tribeca submission window
- 🤖 **AI Room Summary** – Auto-generate a sprint sync summary for your active project room
- 📹 **Live Sync Room** – Mock video call interface for virtual production meetings

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 5](https://vitejs.dev/) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| **Routing** | [React Router v6](https://reactrouter.com/) |
| **State Management** | React Context + useState/useEffect |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Notifications** | [Sonner](https://sonner.emilkowal.ski/) |
| **Data Fetching** | [TanStack Query v5](https://tanstack.com/query) |
| **Forms** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Charts** | [Recharts](https://recharts.org/) |

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui primitives (Button, Card, Dialog …)
│   ├── Navbar.tsx        # Top navigation bar
│   ├── Footer.tsx        # Site footer
│   └── LeftSidebar.tsx   # Social feed sidebar
├── context/
│   └── AuthContext.tsx   # Global auth state (login / profile)
├── pages/
│   ├── Index.tsx         # Home / Social Feed
│   ├── Collaborate.tsx   # Crew board, project rooms, moodboard
│   ├── Profile.tsx       # User profile page
│   └── NotFound.tsx      # 404 page
├── main.tsx              # React entry point
└── index.css             # Global styles & Tailwind config
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js ≥ 18** — [Download here](https://nodejs.org/)
- **npm ≥ 9** (comes with Node.js)

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/Bharath-Kalyan-997/film-forge-connect.git

# 2. Navigate into the project
cd film-forge-connect

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

The app will be live at **http://localhost:8080** (or the port Vite picks).

### Build for Production

```bash
npm run build       # Outputs to /dist
npm run preview     # Preview the production build locally
```

### Linting

```bash
npm run lint        # Run ESLint on the entire codebase
```

---

## 🔑 Key Features In Detail

### Crew Call Board
- Filter gigs by **role**, **payment type**, or **keyword search**
- Post new gigs via a guided modal form
- AI-powered **skill-match percentage** badge on every listing
- One-click **Submit Pitch** with confirmation toast

### Notion Project Room (Kanban)
- 5-column board: Ideas → Pre-Production → Production → Post-Production → Completed
- Add tasks with title, assignee, column, and priority
- Move tasks left/right between columns instantly
- Delete tasks with hover-reveal trash icon
- **AI Compile Summary** button generates a formatted sprint audit log

### Reference Moodboard
- Add image pins with a category tag (Color Palette, Framing Style, Lighting Setup, Costume Sketch)
- Like / unlike pins with live counter
- Pastes in any direct image URL

### Department Forums
- Browse forums by department
- Click to enter (live chat UI in production roadmap)

### Festival Deadline Tracker
- Live countdown (days left) to Sundance, SXSW, Tribeca, and more
- Direct submission links
- Submission status badge (Open / Early Deadline / Opening Soon)

---

## 🔐 Authentication

Authentication is handled via a **React Context** (`AuthContext`). On login, a user profile object is stored in context including:

```ts
interface User {
  id: string;
  name: string;
  role: string;           // e.g. "VFX Artist", "Cinematographer"
  email: string;
  avatar?: string;
  bio?: string;
}
```

> ⚠️ Authentication is currently mocked on the client. A backend integration (Supabase / Firebase) is on the roadmap.

---

## 🗺️ Roadmap

- [ ] Supabase backend (real auth, database, storage)
- [ ] Real-time chat with WebSockets
- [ ] File uploads for moodboard pins
- [ ] Live video call integration (Daily.co / Agora)
- [ ] Email notifications for gig applications
- [ ] Festival submission tracker with calendar sync
- [ ] Mobile-responsive improvements
- [ ] Dark / Light theme toggle

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create your feature branch — `git checkout -b feature/your-feature-name`
3. Commit your changes — `git commit -m "feat: add your feature"`
4. Push to your fork — `git push origin feature/your-feature-name`
5. Open a **Pull Request** on the main repository

Please follow the [Conventional Commits](https://www.conventionalcommits.org/) standard for commit messages.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 👤 Author
**Rohan K
**Bharath Kalyan**  
GitHub: [@Bharath-Kalyan-997](https://github.com/Bharath-Kalyan-997)

---

<p align="center">
  Made with ❤️ for the independent film community
</p>
