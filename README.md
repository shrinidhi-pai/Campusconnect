# 🔍 CampusConnect – Campus Lost & Found Portal

A modern, full-stack web application that helps students, faculty, and staff report and recover lost items across campus. Built with the **MERN stack** (MongoDB, Express.js, React 19, Node.js) featuring a premium **purple/violet dark-mode** design system.

![MERN](https://img.shields.io/badge/MERN-Stack-blue?style=for-the-badge) ![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react) ![License](https://img.shields.io/badge/License-ISC-green?style=for-the-badge) ![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)

---

## ✨ Features

### 🎯 Core Functionality
- **Report Lost/Found Items** — 3-step wizard with image upload, category tagging, and location details
- **Browse & Search** — Filter items by status (lost/found), category, and keywords in a responsive grid
- **Claim System** — Submit proof-of-ownership claims with photo evidence; item owners approve or reject
- **User Dashboard** — Overview of personal activity, stats, recent claims, and quick action shortcuts
- **Profile Management** — Update personal info, avatar, department, and contact details

### 🔐 Security & Authentication
- JWT-based authentication stored in localStorage
- Password hashing with bcrypt (12 salt rounds)
- Protected routes for authenticated users and admins
- API rate limiting (200 requests / 15 min) via express-rate-limit
- Helmet.js security headers
- Role-based access control (Student / Admin)
- Automatic token expiry detection with redirect to login

### 🛡️ Admin Panel
- View and manage all registered users
- Monitor platform-wide activity and statistics
- Administrative controls for content moderation

### 🎨 UI/UX Highlights
- **Premium purple/violet dark-mode** design system with enhanced glassmorphism
- Animated hero section with purple, cyan & pink gradient blobs
- Shimmer text animation on the hero headline
- Gradient buttons with glow shadows
- 3-step Post Item wizard with animated stepper progress bar
- Drag-and-drop image upload with live preview & format validation
- Responsive layout across all device sizes (mobile-first)
- Framer Motion page transitions and micro-interactions
- SVG-based inline placeholders for avatars and items (no external files)
- Animated nav link underlines and dropdown entry effects
- Custom scrollbar styling with purple hover accent
- Purple text selection highlight

---

## 🏗️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.2 | Component-based UI library |
| **Vite** | 8.0 | Lightning-fast build tool & HMR dev server |
| **React Router** | 7.15 | Client-side routing with lazy loading |
| **Framer Motion** | 12.38 | Animations, transitions & layout effects |
| **Axios** | 1.16 | HTTP client with request/response interceptors |
| **React Toastify** | 11.1 | Toast notification system |
| **React Icons** | 5.6 | Material Design & Feather icon sets |
| **CSS3** | — | Custom design system (zero external frameworks) |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | JavaScript runtime environment |
| **Express.js** | 4.21 | RESTful API framework |
| **MongoDB** | — | NoSQL document database |
| **Mongoose** | 8.6 | MongoDB ODM with schema validation |
| **JWT** | 9.0 | Stateless authentication tokens |
| **Multer** | 1.4 | Multipart file upload handling |
| **Helmet** | 7.1 | Security headers middleware |
| **express-rate-limit** | 7.4 | API rate limiting |
| **bcryptjs** | 2.4 | Password hashing |
| **compression** | 1.7 | gzip response compression |

---

## 📁 Project Structure

```
CampusConnect/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, Profile, Update
│   │   ├── itemController.js      # CRUD items, Stats, Similar items
│   │   ├── claimController.js     # Submit, Approve, Reject claims
│   │   ├── userController.js      # Profile management
│   │   └── adminController.js     # User management, Admin stats
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification + ban check
│   │   ├── adminMiddleware.js     # Admin role gate
│   │   ├── uploadMiddleware.js    # Multer configs (items/avatars/claims)
│   │   └── errorMiddleware.js     # 404 + global error handler
│   ├── models/
│   │   ├── User.js                # name, email, password, role, avatar
│   │   ├── Item.js                # itemName, description, status, image
│   │   ├── ClaimRequest.js        # item, requestedBy, proof, status
│   │   ├── Notification.js        # type, message, isRead
│   │   └── Report.js              # reason, details, status
│   ├── routes/
│   │   ├── authRoutes.js          # POST register/login, GET/PUT profile
│   │   ├── itemRoutes.js          # CRUD + stats + similar
│   │   ├── claimRoutes.js         # Request + approve/reject
│   │   ├── userRoutes.js          # GET/PUT profile
│   │   └── adminRoutes.js         # GET users/stats
│   ├── utils/
│   │   ├── generateToken.js       # JWT sign helper
│   │   └── validators.js          # Email, password, required field validators
│   ├── uploads/                   # Stored images (auto-created subdirs)
│   │   ├── avatars/               # User profile pictures
│   │   ├── lost-items/            # Lost item photos
│   │   ├── found-items/           # Found item photos
│   │   └── claims/                # Claim proof images
│   ├── server.js                  # Express app entry point
│   ├── package.json
│   └── .env                       # Environment variables
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/            # Sticky top nav with profile dropdown
│   │   │   ├── Sidebar/           # Dashboard sidebar navigation
│   │   │   ├── Footer/            # Site-wide footer with links
│   │   │   ├── ItemCard/          # Reusable item card (React.memo)
│   │   │   ├── ClaimModal/        # Claim submission modal with upload
│   │   │   ├── SearchBar/         # Search input + status/category filters
│   │   │   ├── StatusBadge/       # Color-coded Lost/Found/Claimed badges
│   │   │   ├── Pagination/        # Page navigation controls
│   │   │   ├── Loader/            # Animated loading spinner
│   │   │   └── ProtectedRoute/    # Auth gate (redirect to /login)
│   │   ├── pages/
│   │   │   ├── Home/              # Hero + stats + features + recent items
│   │   │   ├── Login/             # Email/password login form
│   │   │   ├── Register/          # Registration with avatar upload
│   │   │   ├── BrowseItems/       # Item grid with search & filters
│   │   │   ├── ItemDetails/       # Single item + claim button + similar
│   │   │   ├── Dashboard/         # Stats cards + claims + quick actions
│   │   │   ├── PostItem/          # 3-step wizard (Type → Details → Photo)
│   │   │   ├── MyItems/           # User's posted items grid
│   │   │   ├── ClaimRequests/     # Incoming/Outgoing claims with tabs
│   │   │   ├── Profile/           # Profile settings form
│   │   │   ├── AdminPanel/        # Admin user management table
│   │   │   ├── About/             # Mission, values, process guide
│   │   │   └── NotFound/          # 404 error page
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state (user, login, logout)
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance with interceptors
│   │   │   ├── authService.js     # Auth API calls
│   │   │   ├── itemService.js     # Item CRUD + stats + similar
│   │   │   ├── claimService.js    # Claim submit/approve/reject
│   │   │   ├── userService.js     # Profile API calls
│   │   │   └── adminService.js    # Admin API calls
│   │   ├── utils/
│   │   │   └── helpers.js         # getImageUrl, formatDate, categories
│   │   ├── styles/
│   │   │   └── global.css         # Design tokens, glassmorphism, buttons
│   │   ├── routes.jsx             # All route definitions (13 routes)
│   │   ├── App.jsx                # Root: BrowserRouter + AuthProvider
│   │   └── main.jsx               # React DOM entry point
│   ├── vite.config.js             # Proxy /api + /uploads to :5000
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **MongoDB** (local installation or MongoDB Atlas cloud)
- **npm** (comes with Node.js)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd CampusConnect
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/campusconnect
JWT_SECRET=your_super_secret_jwt_key_here
```

Start the backend server:
```bash
npm run dev       # Development with nodemon
# or
npm start         # Production
```
> ✅ Backend runs on `http://localhost:5000`

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
> ✅ Frontend runs on `http://localhost:5173`

> **Note:** The Vite dev server automatically proxies `/api` and `/uploads` requests to the backend on port 5000 (configured in `vite.config.js`).

---

## 📡 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/register` | — | Register with name, email, password, optional avatar |
| `POST` | `/login` | — | Login, returns JWT token + user data |
| `GET` | `/profile` | 🔒 | Get current user's profile |
| `PUT` | `/update` | 🔒 | Update profile info + avatar |

### Items (`/api/items`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | — | Get all items (supports `?status`, `?category`, `?search`, `?page`) |
| `GET` | `/my` | 🔒 | Get current user's items |
| `GET` | `/stats` | 🔒 | Get platform statistics (total, lost, found, resolved) |
| `POST` | `/create` | 🔒 | Create item with image upload (multipart/form-data) |
| `GET` | `/:id` | — | Get single item by ID |
| `GET` | `/:id/similar` | — | Get items with same category |
| `PUT` | `/:id` | 🔒 | Update item (owner only) |
| `DELETE` | `/:id` | 🔒 | Delete item (owner only) |
| `PUT` | `/:id/resolve` | 🔒 | Mark item as resolved |

### Claims (`/api/claims`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/request/:id` | 🔒 | Submit claim with proof description + optional image |
| `GET` | `/user` | 🔒 | Get claims submitted by current user |
| `GET` | `/incoming` | 🔒 | Get claims received on current user's items |
| `GET` | `/item/:id` | 🔒 | Get all claims for a specific item |
| `PUT` | `/approve/:id` | 🔒 | Approve a pending claim |
| `PUT` | `/reject/:id` | 🔒 | Reject a pending claim |

### Users (`/api/users`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/profile` | 🔒 | Get user profile |
| `PUT` | `/profile` | 🔒 | Update user profile |

### Admin (`/api/admin`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/users` | 🔒👑 | Get all registered users |
| `GET` | `/stats` | 🔒👑 | Get admin statistics |

> 🔒 = Requires JWT token | 👑 = Requires admin role

---

## 🎨 Design System

The application uses a **custom CSS design system** with a premium purple/violet palette. No CSS frameworks (Tailwind, Bootstrap, etc.) are used.

### Color Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#8B5CF6` 🟣 | Buttons, links, accents |
| `--primary-hover` | `#7C3AED` | Hover/active states |
| `--secondary` | `#06B6D4` 🔵 | Secondary accents |
| `--accent` | `#F59E0B` 🟡 | Admin highlights |
| `--bg-primary` | `#0C0A1D` | Page background (deep space) |
| `--bg-secondary` | `#141225` | Cards, panels |
| `--bg-tertiary` | `#1E1A36` | Inputs, elevated surfaces |
| `--bg-elevated` | `#252040` | Hover backgrounds |
| `--text-primary` | `#F1F0FF` | Headings, primary text |
| `--text-secondary` | `#A5A1C2` | Labels, descriptions |
| `--text-muted` | `#6B6590` | Hints, disabled text |
| `--success` | `#10B981` 🟢 | Found items, approvals |
| `--danger` | `#F43F5E` 🔴 | Lost items, errors, delete |
| `--warning` | `#F59E0B` 🟡 | Warnings, pending states |

### Gradients
| Token | Value | Usage |
|-------|-------|-------|
| `--gradient-primary` | `#8B5CF6 → #6D28D9` | Buttons, active sidebar |
| `--gradient-accent` | `#8B5CF6 → #06B6D4` | Logo, stat numbers, section dividers |
| `--gradient-hero` | `#0C0A1D → #1A0B2E` | Hero section background |
| `--gradient-card` | `#1E1A36 → #141225` | Glass card backgrounds |

### Key CSS Classes
| Class | Effect |
|-------|--------|
| `.glass` | Frosted glass: `blur(16px) saturate(140%)` + semi-transparent bg |
| `.glass-card` | Card: gradient bg + subtle purple border + shadow + glow |
| `.btn-primary` | Gradient purple button with glow shadow |
| `.btn-outline` | Transparent with purple border |
| `.form-control` | Styled input with purple focus ring |
| `.dashboard-layout` | Sidebar + content area flexbox grid |

### Typography
**Inter** (Google Fonts) — weights 300, 400, 500, 600, 700

---

## 📋 Application Pages

| Route | Page | Auth | Description |
|-------|------|------|-------------|
| `/` | Home | Public | Animated hero, live stats, "How It Works", recent items grid |
| `/items` | Browse Items | Public | Searchable item grid with status/category filters & sort |
| `/items/:id` | Item Details | Public | Full item view with metadata, uploader info, claim button, similar items |
| `/about` | About | Public | Mission statement, core values, step-by-step process guide |
| `/login` | Login | Public | Email/password form with glassmorphism card |
| `/register` | Register | Public | Registration form with optional avatar upload |
| `/dashboard` | Dashboard | 🔒 User | Stats cards, recent claims, quick action buttons |
| `/post-item` | Post Item | 🔒 User | 3-step wizard: Type → Details → Photo upload |
| `/dashboard/my-items` | My Items | 🔒 User | Grid of user's posted items with actions |
| `/claims` | Claims | 🔒 User | Tabbed view: Received / Sent claims |
| `/profile` | Profile | 🔒 User | Avatar, name, email, department, contact form |
| `/admin` | Admin Panel | 🔒 Admin | User management table with role/ban controls |
| `*` | 404 | Public | Not Found page |

---

## 🔄 Key User Flows

### Reporting an Item (3-Step Wizard)
1. **Step 1 — Type:** Choose "I Lost Something" 🔍 or "I Found Something" 🎉 via visual cards
2. **Step 2 — Details:** Fill in item name, category, date, location, and description with icon-labeled fields
3. **Step 3 — Photo:** Drag-and-drop or click to upload an image (JPG/PNG/WEBP, max 5MB) with live preview

### Claiming an Item
1. Browse or search for your lost item on `/items`
2. Click on the item card → view full details on `/items/:id`
3. Click **"Claim This Item"** → fill proof description + optional proof image in the modal
4. Item owner receives the claim on their `/claims` page (Received tab)
5. Owner reviews proof and clicks **Approve** ✅ or **Reject** ❌
6. Approved claims → item marked as `claimed` + `resolvedAt` timestamp set

---

## 🛠️ Development Notes

### Image Handling
- User avatars and item images are uploaded via **Multer** to `/uploads/` subdirectories
- Upload destinations are dynamically chosen: `lost-items/`, `found-items/`, `avatars/`, `claims/`
- The frontend uses a centralized `getImageUrl()` helper to resolve all image URLs
- Default placeholders are **inline SVG data URIs** — zero external placeholder files needed
- The Vite dev server proxies `/uploads` to the backend automatically

### CSS Architecture
- All dashboard-layout pages explicitly import `Dashboard.css` for the sidebar + content structure
- Register page imports `Login.css` for shared auth styles (`.auth-page`, `.auth-card`, `.icon-input`, etc.)
- Each page and component has its own scoped CSS file (no class name collisions)
- Global design tokens, utilities, and base styles live in `styles/global.css`
- `.glass-card` and `.glass` utility classes provide consistent glassmorphism across the app
- Body has fixed ambient radial gradients (subtle purple + cyan ellipses) for depth
- `html { overflow-y: scroll }` prevents scrollbar-related layout shifts on all pages

### Performance Optimizations
- All 13 pages are **lazy-loaded** using `React.lazy()` + `Suspense` with a `Loader` fallback
- `ItemCard` is wrapped in `React.memo` to prevent unnecessary re-renders
- `fetchItems` in Browse uses `useCallback` + `useRef` to avoid duplicate API calls
- Images use `loading="lazy"` for deferred loading below the fold
- Backend enables **gzip compression** via the `compression` middleware
- Database uses **5 indexes** on the Item model for efficient querying
- **Unique compound index** on ClaimRequest prevents duplicate claim submissions

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

<div align="center">
  <strong>Built with ❤️ using the MERN Stack</strong><br/>
  <sub>React 19 • Express 4 • MongoDB • Node.js • Vite 8</sub>
</div>
