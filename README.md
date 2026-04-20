# ServHub - Multi-Service Web Application

ServHub is a comprehensive PERN-stack application designed to provide professional services including Research, Food Delivery, Care, and Finance.

## 🚀 Getting Started

### 📂 Structure
- `/client`: Next.js frontend with Tailwind CSS.
- `/server`: Express.js backend with Prisma ORM.

### 🛠️ Installation
1. **Server**:
   ```bash
   cd server
   npm install
   # Set up your .env with DATABASE_URL
   npx prisma db push
   node src/index.js
   ```

2. **Client**:
   ```bash
   cd client
   npm install
   npm run dev
   ```

## ✨ Key Features
- **Research Module**: Document upload and similarity checking with a live tracking dashboard.
- **Food Delivery**: Category-based menu with a shopping cart and checkout flow.
- **Care Services**: Booking platform for elderly and child care.
- **Finance Hub**: Professional support for QuickBooks, Xero, and Zoho.
- **Marketplace**: Job board for local service providers.

## 🎨 Design System
- **Primary Color**: Deep Blue (#2563eb)
- **Typography**: Inter (Google Fonts)
- **UI Style**: Modern, Card-based, Professional.

---
Built by Antigravity AI.
