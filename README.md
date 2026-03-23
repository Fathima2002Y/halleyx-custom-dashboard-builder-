# Halleyx Custom Dashboard Builder

A production-ready, customizable dashboard builder built with React 18, Tailwind CSS, Recharts, and Supabase. Create orders, design interactive dashboards with drag-and-drop widgets, and visualize business data in real time.

![Halleyx Dashboard Builder](https://img.shields.io/badge/Built%20with-React%2018-blue) ![Tailwind CSS](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS%20v3-06B6D4) ![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E) [![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Vercel-black?style=for-the-badge)](https://halleyx-custom-dashboard-builder.vercel.app/)

## 🌐 Live Demo

**👉 [https://halleyx-custom-dashboard-builder.vercel.app/](https://halleyx-custom-dashboard-builder.vercel.app/)**

## Features

- **Customer Orders Management** — Full CRUD with search, filtering, and status tracking
- **Drag & Drop Dashboard Builder** — Build custom dashboards by dragging widgets onto a canvas
- **7 Widget Types** — Bar, Line, Area, Scatter, Pie charts + KPI cards + Tables
- **Configurable Widgets** — Customize data mappings, colors, formatting, filters, and more
- **Responsive Grid** — 12/8/4-column adaptive grid layout
- **Date Filtering** — Global date range filter applied to all dashboard widgets
- **Persistent Layouts** — Dashboard configurations saved to Supabase
- **Real-time Data** — Widgets automatically reflect order data changes

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router DOM v6 |
| Drag & Drop | @dnd-kit/core + @dnd-kit/sortable |
| Charts | Recharts |
| State | Zustand |
| Forms | React Hook Form |
| Icons | Lucide React |
| Database | Supabase (PostgreSQL) |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Supabase](https://supabase.com) account (free tier works)

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd halleyx-custom-dashboard-builder
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the **SQL Editor** in the Supabase dashboard
3. Paste the contents of `supabase/schema.sql` and click **Run**
4. Go to **Settings → API** and copy your **Project URL** and **anon public key**

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Deploying to Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your GitHub repo
3. In Vercel project **Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
4. Click **Deploy** — Vercel auto-detects Vite and builds correctly
5. `vercel.json` handles all client-side routing redirects

## Project Structure

```
src/
├── main.jsx                          # App entry point
├── App.jsx                           # Router setup
├── index.css                         # Global styles + Tailwind
├── lib/
│   └── supabase.js                   # Supabase client
├── store/
│   ├── useOrderStore.js              # Orders state (Zustand)
│   └── useDashboardStore.js          # Dashboard state (Zustand)
├── utils/
│   └── aggregations.js               # Data processing utilities
├── pages/
│   ├── DashboardPage.jsx             # Dashboard live view
│   ├── DashboardConfigPage.jsx       # Dashboard configuration
│   └── OrdersPage.jsx                # Customer orders
├── components/
│   ├── shared/
│   │   ├── Layout.jsx                # App shell with sidebar
│   │   ├── ConfirmDialog.jsx         # Confirmation modal
│   │   ├── ColorPicker.jsx           # Color picker with swatches
│   │   ├── DateFilter.jsx            # Date range filter
│   │   ├── LoadingSpinner.jsx        # Loading indicator
│   │   └── EmptyState.jsx            # Empty state placeholder
│   ├── orders/
│   │   ├── OrdersTable.jsx           # Orders data table
│   │   └── CreateOrderModal.jsx      # Order form modal
│   └── dashboard/
│       ├── WidgetSidebar.jsx         # Draggable widget list
│       ├── CanvasGrid.jsx            # Droppable widget canvas
│       ├── WidgetRenderer.jsx        # Widget type dispatcher
│       ├── WidgetSettingsPanel.jsx    # Widget configuration panel
│       └── widgets/
│           ├── KPIWidget.jsx         # KPI card widget
│           ├── ChartWidget.jsx       # Bar/Line/Area/Scatter charts
│           ├── PieWidget.jsx         # Pie/Donut chart
│           └── TableWidget.jsx       # Data table widget
supabase/
└── schema.sql                        # Database schema
```

## License

MIT
