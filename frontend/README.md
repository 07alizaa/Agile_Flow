# AgileFlow Frontend

A premium, modern task management interface built with React and Tailwind CSS.

## 🎨 Design Decisions

- **Pastel Palette:** Used soft, muted tones (lavender, mint, peach) to reduce cognitive load and create a calm working environment.
- **Glassmorphism:** Navigation and modals use backdrop blur for a high-end, layered feel.
- **Typography:** Inter is used for its high legibility and professional aesthetic.
- **Micro-interactions:** Smooth transitions on hover and focus states ensure the app feels "alive" and responsive.

## 📂 Project Structure

- `api/`: Centralized Axios configuration with JWT interceptors.
- `contexts/`: Global state management for Authentication using React Context API.
- `components/ui/`: Atomic, reusable design system components (Button, Input, Modal).
- `pages/`: High-level route components representing different views.

## 🚀 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Ensure the backend is running at `http://localhost:5000`. You can change this in `src/api/axios.js` if necessary.

3. **Run Development Server:**
   ```bash
   npm run dev
   ```

## 🛠 Features Implemented

- [x] Secure Login/Register flows
- [x] Board workspace with grid layout
- [x] Horizontal board view with auto-scrolling columns
- [x] Task creation and editing via modals
- [x] Real-time UI updates after API interactions
- [x] Protected route logic checking for valid JWT
- [x] Responsive layout for tablet and desktop
