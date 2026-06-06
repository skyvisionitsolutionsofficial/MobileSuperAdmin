# Product Requirements Document (PRD)
## AppSight — Android Application Analytics Dashboard
### Frontend Specification

---

**Document Version:** 1.1.0
**Date:** May 29, 2026
**Status:** Draft
**Author:** Product Team
**Scope:** Frontend Only (React JS + Tailwind CSS)

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Goals & Objectives](#2-goals--objectives)
3. [Target Users](#3-target-users)
4. [Functional Requirements](#4-functional-requirements)
5. [Screen-by-Screen Specifications](#5-screen-by-screen-specifications)
6. [Component Library](#6-component-library)
7. [Design System](#7-design-system)
8. [Folder Structure](#8-folder-structure)
9. [Navigation & Routing](#9-navigation--routing)
10. [State Management](#10-state-management)
11. [Technology Stack](#11-technology-stack)
12. [Non-Functional Requirements](#12-non-functional-requirements)
13. [Accessibility](#13-accessibility)
14. [Responsive Behavior](#14-responsive-behavior)
15. [Open Questions](#15-open-questions)
16. [Appendix — Key User Flows](#16-appendix--key-user-flows)

---

## 1. Product Overview

### 1.1 Product Name
**AppSight** — Android Application Analytics Dashboard

### 1.2 Summary
AppSight is a centralized, web-based analytics dashboard for product managers, developers, and business stakeholders who manage one or more Android applications. It provides a unified view across all registered apps, offering real-time and historical insights into user visits, registrations, and detailed per-user activity — all from a single login.

### 1.3 Problem Statement
Teams managing multiple Android applications currently lack a single interface to compare user engagement, monitor growth, and trace individual user activity across their entire app portfolio. Jumping between separate analytics tools creates blind spots and slows decision-making.

### 1.4 Solution
A single-login dashboard where each registered Android app is shown as a card. Clicking an app reveals deep metrics: total visits, registered users, active sessions, and granular per-user activity logs — displayed through interactive charts and filterable data tables. There is no self-service registration; all accounts are admin-provisioned.

---

## 2. Goals & Objectives

| # | Goal | Success Metric |
|---|------|----------------|
| G1 | Unified view of all registered Android apps | All apps visible on one screen without scrolling past the fold |
| G2 | Surface key engagement metrics per app | Visits, registrations, DAU/MAU visible within 2 clicks |
| G3 | Enable deep-dive into individual user activity | Full activity timeline accessible per user per app |
| G4 | Fast, intuitive navigation | Time-to-insight under 15 seconds for key metrics |
| G5 | Professional, polished UI | Design passes internal review without redesign requests |

---

## 3. Target Users

### 3.1 Primary Users
- **App Owners / Product Managers** — Need portfolio-level metrics and trend awareness
- **Android Developers** — Need activity logs and session data for debugging
- **Business Analysts** — Need filterable data tables and trend comparisons

### 3.2 User Personas

**Persona A — Riya, Senior PM**
Manages 6 Android apps across two product lines. Opens AppSight every morning to check overnight registrations, spot unusual drops, and compare week-over-week growth.

**Persona B — Arjun, Android Developer**
Investigates bug reports. Needs to find a specific user's session activity on a specific app on a specific date.

**Persona C — Meera, Business Analyst**
Prepares weekly stakeholder reports. Needs monthly trends, user counts, and filterable data she can reference during presentations.

---

## 4. Functional Requirements

### 4.1 Authentication

| ID | Requirement | Priority |
|----|-------------|----------|
| AUTH-01 | Login page with email and password fields | P0 |
| AUTH-02 | "Remember me" checkbox — persists session token in localStorage | P1 |
| AUTH-03 | Show/hide password toggle on the password field | P1 |
| AUTH-04 | Inline validation: required field check, invalid email format | P0 |
| AUTH-05 | Error state for wrong credentials — display API error message inline | P0 |
| AUTH-06 | Loading spinner on submit button while auth request is in-flight | P0 |
| AUTH-07 | Redirect to `/dashboard` after successful login | P0 |
| AUTH-08 | No registration/signup page — admin-provisioned accounts only | P0 |
| AUTH-09 | "Forgot Password?" link navigates to a static placeholder page | P2 |
| AUTH-10 | Logout accessible from the user avatar menu in the top navbar | P0 |

### 4.2 Dashboard — App Portfolio Overview

| ID | Requirement | Priority |
|----|-------------|----------|
| DASH-01 | Display all registered Android apps as cards in a responsive grid | P0 |
| DASH-02 | Each card shows: App Icon, App Name, Package Name, Total Users, Today's Visits, Status badge | P0 |
| DASH-03 | Summary stats strip at top: Total Apps, Total Registered Users, Total Visits Today, Most Active App | P0 |
| DASH-04 | Search bar to filter apps by name or package name (debounced, 300ms) | P1 |
| DASH-05 | Sort dropdown: Most Users, Most Visits, Recently Added, Alphabetical | P1 |
| DASH-06 | Clicking an app card navigates to that app's detail view | P0 |
| DASH-07 | Illustrated empty state if no apps are registered | P1 |
| DASH-08 | Skeleton card loaders while the app list is fetching | P1 |

### 4.3 App Detail View

| ID | Requirement | Priority |
|----|-------------|----------|
| APP-01 | Header: App icon (64×64), App name, Package name, Version, Registration date, Status badge | P0 |
| APP-02 | Tab navigation with three tabs: Overview, Users, Activity | P0 |
| APP-03 | Overview tab: 6 KPI cards — Total Users, Today's Visits, DAU, MAU, Avg Session Duration, Crash Rate | P0 |
| APP-04 | Overview tab: Visits over time line chart with 7d / 30d / 90d range toggle | P0 |
| APP-05 | Overview tab: New Registrations bar chart with daily/weekly toggle | P0 |
| APP-06 | Overview tab: Top 5 active users mini-list (ranked by session count) | P1 |
| APP-07 | Users tab: Paginated table of all registered users for this app | P0 |
| APP-08 | Users tab columns: Avatar, User ID, Name, Email, Registration Date, Last Active, Total Sessions | P0 |
| APP-09 | Users tab: Debounced search by name or email | P1 |
| APP-10 | Users tab: Date range filter on registration date | P1 |
| APP-11 | Users tab: Clicking a row opens the User Activity Drawer | P0 |
| APP-12 | Activity tab: Event feed across all users for this app | P0 |
| APP-13 | Activity tab: Filters — Event Type, User, Date Range | P1 |
| APP-14 | Activity tab: Timeline list — timestamp, user, event name, screen name, metadata | P0 |

### 4.4 User Activity Drawer

| ID | Requirement | Priority |
|----|-------------|----------|
| ACT-01 | Right-side drawer slides in when a user row is clicked | P0 |
| ACT-02 | Drawer header: Avatar, Name, Email, OS version, Device model, App version | P0 |
| ACT-03 | Stats row: Total Sessions, Total Events, First Seen, Last Seen | P0 |
| ACT-04 | Activity timeline: chronological events — timestamp, event name, screen, metadata | P0 |
| ACT-05 | Session breakdown: collapsible list of sessions with start/end time, duration, event count | P1 |
| ACT-06 | Date range filter on activity events | P1 |
| ACT-07 | "Load more" pagination for activity events | P1 |

### 4.5 Global Features

| ID | Requirement | Priority |
|----|-------------|----------|
| GLB-01 | Top navbar: Logo, breadcrumb trail, user avatar dropdown menu | P0 |
| GLB-02 | Collapsible left sidebar with icon + label navigation links | P1 |
| GLB-03 | Dark / Light mode toggle in header | P2 |
| GLB-04 | Notification bell icon with static unread badge | P2 |
| GLB-05 | Shared DateRangePicker component with presets: 7d, 30d, 90d, Custom | P0 |
| GLB-06 | Toast notification system for success, error, and info messages | P1 |

---

## 5. Screen-by-Screen Specifications

### 5.1 Screen: Login Page — `/login`

**Layout:** Full-page, centered card. No sidebar, no navbar. Background uses a subtle geometric mesh or gradient — implemented via Tailwind's `bg-gradient-to-br` and CSS custom properties.

**Elements:**
- AppSight logo + wordmark centered above the card
- Card (`max-w-md`, `rounded-2xl`, `shadow-xl`, `bg-white`)
  - Heading: "Welcome back" (`text-2xl font-bold`)
  - Subheading: "Sign in to your dashboard" (`text-sm text-gray-500`)
  - Email field — label, input, error message slot
  - Password field — label, input with eye-icon toggle, error message slot
  - "Remember me" checkbox row
  - "Sign In" button — full width, primary color, spinner on loading
  - "Forgot your password?" link below button
- Footer: "© 2026 AppSight. Admin access only." (`text-xs text-gray-400`)

**States:**

| State | Visual Behavior |
|-------|----------------|
| Default | Normal fields, enabled button |
| Loading | Button shows spinner, fields disabled, opacity-50 |
| Error | Fields get `border-red-500`, error text appears below each field |
| Success | Brief green flash on button → redirect to `/dashboard` |

---

### 5.2 Screen: Dashboard — `/dashboard`

**Layout:** TopNavbar + optional Sidebar + main content (`flex-1`, `p-6`)

**Zones (top to bottom):**

1. **Summary Stats Strip** — horizontal row of 4 KPI chips
2. **Toolbar Row** — SearchBar (left) + Sort dropdown (right)
3. **App Card Grid** — `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
4. **Empty State** — shown when app list is empty

**App Card anatomy:**
```
┌──────────────────────────────────────┐
│  [Icon 48px]  App Name     [● Active]│
│               com.example.package    │
│  ────────────────────────────────────│
│  👥 12,430 Users    📈 +342 Today    │
│  🕐 Last active: 2 mins ago          │
└──────────────────────────────────────┘
```

**Tailwind classes used on card:**
`bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer border border-gray-100`

---

### 5.3 Screen: App Detail — `/app/:appId`

**Layout:** TopNavbar + Breadcrumb + App Header + TabBar + Tab Content Area

**App Header zone:**
- Left: App icon (64×64, `rounded-xl`)
- Right of icon: App name (`text-2xl font-bold`), package name (`font-mono text-sm text-gray-500`), version and registered date, Status badge
- Far right: Action buttons (e.g., Refresh)

**Tab: Overview**
- 6 KPI cards in a `grid grid-cols-2 lg:grid-cols-3 gap-4`
- Line chart (Recharts `LineChart`) with date range toggle buttons (`7d | 30d | 90d`)
- Bar chart (Recharts `BarChart`) with `Daily | Weekly` toggle
- Top 5 users mini-list with rank, avatar, name, session count

**Tab: Users**
- Toolbar: SearchBar + DateRangePicker
- `DataTable` component — sortable columns, 20 rows per page, pagination controls
- Row hover reveals "View Activity →" inline CTA
- Click anywhere on row → opens UserDrawer

**Tab: Activity**
- Filter bar: Event Type select + User search + DateRangePicker
- `ActivityFeed` component — reverse-chronological timeline
- Each item: colored event-type dot, timestamp, username, event name, collapsible metadata

---

### 5.4 Panel: User Activity Drawer

**Trigger:** Click on a user row in the Users tab

**Layout:** Fixed right-side drawer, `w-[480px]` on desktop, `w-full` on mobile. Backdrop overlay closes on click.

**Sections (top to bottom):**
1. Drawer header — close (×) button, user avatar, name, email
2. Device/app info row — OS version, device model, app version used
3. 4-stat row: Total Sessions, Total Events, First Seen, Last Seen
4. Tabs inside drawer: Activity | Sessions
   - Activity tab: scrollable event timeline with timestamps and metadata
   - Sessions tab: collapsible session rows (start, end, duration, event count)
5. "Load more" button at bottom of activity list

---

## 6. Component Library

All components are plain React (`.jsx`), styled entirely with Tailwind CSS utility classes. No component-level CSS files.

### 6.1 Atoms

| Component | File | Key Props |
|-----------|------|-----------|
| `Button` | `Button.jsx` | `variant` (primary/secondary/ghost/danger), `size` (sm/md/lg), `loading`, `disabled`, `onClick` |
| `Input` | `Input.jsx` | `label`, `placeholder`, `error`, `helperText`, `iconLeft`, `iconRight`, `type` |
| `Badge` | `Badge.jsx` | `variant` (active/inactive/warning/info), `label` |
| `Avatar` | `Avatar.jsx` | `src`, `name` (fallback to initials), `size` (xs/sm/md/lg) |
| `Spinner` | `Spinner.jsx` | `size` (sm/md/lg), `color` |
| `Skeleton` | `Skeleton.jsx` | `width`, `height`, `rounded` |
| `Tooltip` | `Tooltip.jsx` | `content`, `position` (top/bottom/left/right), `children` |

### 6.2 Molecules

| Component | File | Description |
|-----------|------|-------------|
| `AppCard` | `AppCard.jsx` | Full app summary card — icon, name, package, stats, badge, click handler |
| `KPICard` | `KPICard.jsx` | Metric tile with title, value, delta percentage, optional sparkline |
| `SearchBar` | `SearchBar.jsx` | Debounced input with magnifier icon and clear (×) button |
| `DateRangePicker` | `DateRangePicker.jsx` | Dual date inputs + preset buttons: 7d, 30d, 90d, Custom |
| `ActivityFeedItem` | `ActivityFeedItem.jsx` | Single event row: dot, timestamp, user, event name, expandable metadata |
| `UserRow` | `UserRow.jsx` | Table row with avatar, name, email, date, sessions, hover CTA |
| `SortDropdown` | `SortDropdown.jsx` | Select menu for sort options with icon |
| `TabBar` | `TabBar.jsx` | Underline-style tabs, active state, `onTabChange` callback |

### 6.3 Organisms

| Component | File | Description |
|-----------|------|-------------|
| `DataTable` | `DataTable.jsx` | Sortable, paginated table; accepts `columns` config array and `data` array |
| `ActivityFeed` | `ActivityFeed.jsx` | Scrollable list of `ActivityFeedItem` with load-more |
| `AppGrid` | `AppGrid.jsx` | Responsive grid of `AppCard` components with empty-state fallback |
| `UserDrawer` | `UserDrawer.jsx` | Slide-in drawer — composes profile header, stats row, inner tabs |
| `ChartLine` | `ChartLine.jsx` | Recharts `LineChart` wrapper — responsive, tooltip, legend, range toggle |
| `ChartBar` | `ChartBar.jsx` | Recharts `BarChart` wrapper — responsive, tooltip, period toggle |
| `SummaryStatsBar` | `SummaryStatsBar.jsx` | Top strip of 4 KPI chips on the Dashboard |

### 6.4 Layout

| Component | File | Description |
|-----------|------|-------------|
| `TopNavbar` | `TopNavbar.jsx` | Logo, breadcrumb, notification bell, user avatar dropdown |
| `Sidebar` | `Sidebar.jsx` | Collapsible left nav — icon + label items, active state |
| `SidebarItem` | `SidebarItem.jsx` | Individual nav item with icon, label, active/hover styles |
| `PageWrapper` | `PageWrapper.jsx` | Max-width container with consistent horizontal padding |
| `DrawerOverlay` | `DrawerOverlay.jsx` | Semi-transparent backdrop that closes the drawer on click |
| `EmptyState` | `EmptyState.jsx` | SVG illustration + heading + subtext + optional CTA button |

---

## 7. Design System

### 7.1 Color Palette

All colors are defined as Tailwind config extensions in `tailwind.config.js`.

```js
// tailwind.config.js — extend.colors
{
  primary: {
    DEFAULT: '#1A56DB',
    dark:    '#1342B3',
    light:   '#EBF2FF',
  },
  success:  '#0E9F6E',
  warning:  '#FF8800',
  danger:   '#F05252',
  neutral: {
    900: '#111928',
    800: '#1F2A37',
    700: '#374151',
    500: '#6B7280',
    400: '#9CA3AF',
    200: '#E5E7EB',
    100: '#F3F4F6',
    50:  '#F9FAFB',
  }
}
```

**Dark mode palette** (activated via `class="dark"` on `<html>`):

| Token | Dark Value |
|-------|-----------|
| Page background | `#111928` (neutral-900) |
| Card background | `#1F2A37` (neutral-800) |
| Border | `#374151` (neutral-700) |
| Body text | `#F9FAFB` |
| Muted text | `#9CA3AF` |

### 7.2 Typography

Fonts loaded via Google Fonts in `index.html`.

| Role | Font Family | Tailwind Class | Weight | Size |
|------|-------------|----------------|--------|------|
| Page headings | Sora | `font-display` | 700 | `text-3xl` |
| Section titles | Sora | `font-display` | 600 | `text-xl` |
| Card titles | Sora | `font-display` | 600 | `text-lg` |
| Body default | DM Sans | `font-sans` | 400 | `text-sm` |
| Captions / labels | DM Sans | `font-sans` | 400 | `text-xs` |
| Code / IDs / Packages | JetBrains Mono | `font-mono` | 400 | `text-xs` |

Add to `tailwind.config.js`:
```js
fontFamily: {
  sans:    ['DM Sans', 'sans-serif'],
  display: ['Sora', 'sans-serif'],
  mono:    ['JetBrains Mono', 'monospace'],
}
```

### 7.3 Spacing Scale
Tailwind's default 4px base scale is used as-is. Key values: `p-2 (8px)`, `p-4 (16px)`, `p-6 (24px)`, `p-8 (32px)`, `gap-4`, `gap-6`.

### 7.4 Border Radius

| Usage | Tailwind Class | Value |
|-------|---------------|-------|
| Badges, chips | `rounded` | 4px |
| Inputs, small cards | `rounded-lg` | 8px |
| Cards | `rounded-xl` | 12px |
| Drawer, modals | `rounded-2xl` | 16px |
| Avatars, pills | `rounded-full` | 9999px |

### 7.5 Shadows

| Usage | Tailwind Class |
|-------|---------------|
| Default card | `shadow-md` |
| Hovered card | `shadow-lg` |
| Drawer / modal | `shadow-xl` |
| Navbar | `shadow-sm` |

### 7.6 Chart Color Sequence

For Recharts multi-series: `['#1A56DB', '#0E9F6E', '#FF8800', '#7C3AED', '#F05252', '#06B6D4']`

### 7.7 Status Badge Colors

| Status | Tailwind Classes |
|--------|-----------------|
| Active | `bg-green-100 text-green-700` |
| Inactive | `bg-gray-100 text-gray-500` |
| Warning | `bg-amber-100 text-amber-700` |
| Error | `bg-red-100 text-red-600` |

---

## 8. Folder Structure

The project uses **Create React App** or **Vite** (both plain React JS, no TypeScript). All component files use `.jsx`; all utility/config files use `.js`.

```
appsight-dashboard/
│
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   └── index.html                     # Google Fonts loaded here
│
├── src/
│   │
│   ├── assets/                        # Static assets
│   │   ├── fonts/                     # Self-hosted font fallbacks
│   │   ├── icons/                     # Custom SVG icons
│   │   └── illustrations/             # Empty state SVG illustrations
│   │
│   ├── components/                    # Reusable UI components (Atomic Design)
│   │   │
│   │   ├── atoms/                     # Smallest, single-purpose components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── index.js
│   │   │   ├── Input/
│   │   │   │   ├── Input.jsx
│   │   │   │   └── index.js
│   │   │   ├── Badge/
│   │   │   │   ├── Badge.jsx
│   │   │   │   └── index.js
│   │   │   ├── Avatar/
│   │   │   │   ├── Avatar.jsx
│   │   │   │   └── index.js
│   │   │   ├── Spinner/
│   │   │   │   ├── Spinner.jsx
│   │   │   │   └── index.js
│   │   │   ├── Skeleton/
│   │   │   │   ├── Skeleton.jsx
│   │   │   │   └── index.js
│   │   │   └── Tooltip/
│   │   │       ├── Tooltip.jsx
│   │   │       └── index.js
│   │   │
│   │   ├── molecules/                 # Composed from atoms
│   │   │   ├── AppCard/
│   │   │   │   ├── AppCard.jsx
│   │   │   │   └── index.js
│   │   │   ├── KPICard/
│   │   │   │   ├── KPICard.jsx
│   │   │   │   └── index.js
│   │   │   ├── SearchBar/
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   └── index.js
│   │   │   ├── DateRangePicker/
│   │   │   │   ├── DateRangePicker.jsx
│   │   │   │   └── index.js
│   │   │   ├── ActivityFeedItem/
│   │   │   │   ├── ActivityFeedItem.jsx
│   │   │   │   └── index.js
│   │   │   ├── UserRow/
│   │   │   │   ├── UserRow.jsx
│   │   │   │   └── index.js
│   │   │   ├── SortDropdown/
│   │   │   │   ├── SortDropdown.jsx
│   │   │   │   └── index.js
│   │   │   └── TabBar/
│   │   │       ├── TabBar.jsx
│   │   │       └── index.js
│   │   │
│   │   ├── organisms/                 # Complex, feature-level sections
│   │   │   ├── DataTable/
│   │   │   │   ├── DataTable.jsx
│   │   │   │   ├── TableHeader.jsx
│   │   │   │   ├── TablePagination.jsx
│   │   │   │   └── index.js
│   │   │   ├── ActivityFeed/
│   │   │   │   ├── ActivityFeed.jsx
│   │   │   │   └── index.js
│   │   │   ├── AppGrid/
│   │   │   │   ├── AppGrid.jsx
│   │   │   │   └── index.js
│   │   │   ├── UserDrawer/
│   │   │   │   ├── UserDrawer.jsx
│   │   │   │   ├── UserProfile.jsx
│   │   │   │   ├── SessionList.jsx
│   │   │   │   └── index.js
│   │   │   ├── ChartLine/
│   │   │   │   ├── ChartLine.jsx
│   │   │   │   └── index.js
│   │   │   ├── ChartBar/
│   │   │   │   ├── ChartBar.jsx
│   │   │   │   └── index.js
│   │   │   └── SummaryStatsBar/
│   │   │       ├── SummaryStatsBar.jsx
│   │   │       └── index.js
│   │   │
│   │   └── layout/                    # Page-level structural components
│   │       ├── TopNavbar/
│   │       │   ├── TopNavbar.jsx
│   │       │   ├── NavUserMenu.jsx
│   │       │   └── index.js
│   │       ├── Sidebar/
│   │       │   ├── Sidebar.jsx
│   │       │   ├── SidebarItem.jsx
│   │       │   └── index.js
│   │       ├── PageWrapper/
│   │       │   ├── PageWrapper.jsx
│   │       │   └── index.js
│   │       ├── DrawerOverlay/
│   │       │   ├── DrawerOverlay.jsx
│   │       │   └── index.js
│   │       └── EmptyState/
│   │           ├── EmptyState.jsx
│   │           └── index.js
│   │
│   ├── pages/                         # Route-level page components
│   │   ├── Login/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   └── index.js
│   │   ├── Dashboard/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── SummarySection.jsx
│   │   │   ├── AppGridSection.jsx
│   │   │   └── index.js
│   │   ├── AppDetail/
│   │   │   ├── AppDetailPage.jsx
│   │   │   ├── AppHeader.jsx
│   │   │   ├── tabs/
│   │   │   │   ├── OverviewTab.jsx
│   │   │   │   ├── UsersTab.jsx
│   │   │   │   └── ActivityTab.jsx
│   │   │   └── index.js
│   │   ├── ForgotPassword/
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   └── index.js
│   │   └── NotFound/
│   │       ├── NotFoundPage.jsx
│   │       └── index.js
│   │
│   ├── hooks/                         # Custom React hooks
│   │   ├── useAuth.js                 # Auth state + login/logout actions
│   │   ├── useApps.js                 # Fetch and filter app list
│   │   ├── useAppDetail.js            # Fetch single app data
│   │   ├── useUsers.js                # Fetch paginated user list for an app
│   │   ├── useActivityFeed.js         # Fetch activity events
│   │   ├── useDebounce.js             # Debounce helper for search inputs
│   │   ├── usePagination.js           # Pagination state logic
│   │   └── useLocalStorage.js         # Read/write localStorage safely
│   │
│   ├── context/                       # React Context providers
│   │   ├── AuthContext.jsx            # Auth state + token management
│   │   ├── ThemeContext.jsx           # Dark/Light mode toggle
│   │   └── ToastContext.jsx           # Global toast notification queue
│   │
│   ├── services/                      # API call functions (Axios-based)
│   │   ├── api.js                     # Axios instance with base URL + interceptors
│   │   ├── auth.service.js            # login(), logout(), refreshToken()
│   │   ├── apps.service.js            # getApps(), getAppById()
│   │   ├── users.service.js           # getUsersByApp(), getUserById()
│   │   └── activity.service.js        # getActivityByApp(), getActivityByUser()
│   │
│   ├── utils/                         # Pure utility functions
│   │   ├── formatDate.js              # date-fns wrappers for display formatting
│   │   ├── formatNumber.js            # Compact number formatting (12.4k, 1.2M)
│   │   ├── getInitials.js             # "John Doe" → "JD" for avatars
│   │   ├── classNames.js              # Conditional Tailwind class merging (clsx)
│   │   └── constants.js              # App-wide constants (routes, API keys, etc.)
│   │
│   ├── styles/                        # Global CSS
│   │   ├── index.css                  # Tailwind directives (@tailwind base/components/utilities)
│   │   └── animations.css             # Custom keyframe animations not in Tailwind
│   │
│   ├── router/                        # React Router configuration
│   │   ├── AppRouter.jsx              # Route definitions
│   │   ├── ProtectedRoute.jsx         # Auth guard component
│   │   └── routes.js                  # Route path constants
│   │
│   ├── mocks/                         # MSW mock data for local development
│   │   ├── handlers/
│   │   │   ├── auth.handlers.js
│   │   │   ├── apps.handlers.js
│   │   │   └── activity.handlers.js
│   │   ├── data/
│   │   │   ├── apps.mock.js
│   │   │   ├── users.mock.js
│   │   │   └── activity.mock.js
│   │   └── browser.js                 # MSW service worker setup
│   │
│   ├── App.jsx                        # Root component
│   └── main.jsx                       # Vite entry point (or index.js for CRA)
│
├── .env                               # REACT_APP_API_BASE_URL etc.
├── .env.example                       # Committed env template
├── .eslintrc.cjs                      # ESLint config (react + tailwind plugin)
├── .prettierrc                        # Prettier config
├── tailwind.config.js                 # Tailwind theme extensions
├── postcss.config.js                  # PostCSS (required for Tailwind)
├── vite.config.js                     # Vite config (alias: @ → src/)
├── package.json
└── README.md
```

---

## 9. Navigation & Routing

### 9.1 Route Map

| Route | Component | Auth Required | Notes |
|-------|-----------|---------------|-------|
| `/` | — | — | Redirect → `/dashboard` or `/login` based on session |
| `/login` | `LoginPage` | No | Entry point for all users |
| `/forgot-password` | `ForgotPasswordPage` | No | Static placeholder only |
| `/dashboard` | `DashboardPage` | Yes | App portfolio overview |
| `/app/:appId` | `AppDetailPage` | Yes | Default tab: Overview |
| `/app/:appId/users` | `AppDetailPage` | Yes | Opens Users tab |
| `/app/:appId/activity` | `AppDetailPage` | Yes | Opens Activity tab |
| `*` | `NotFoundPage` | No | 404 catch-all |

### 9.2 Protected Route Logic

- The `ProtectedRoute` component checks `AuthContext` for a valid token
- If unauthenticated, it redirects to `/login?redirect=<original-path>`
- After successful login, `LoginPage` reads the `redirect` query param and navigates there

```jsx
// router/ProtectedRoute.jsx
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  }
  return children;
}
```

### 9.3 Breadcrumbs

| Page | Breadcrumb |
|------|------------|
| Dashboard | `Dashboard` |
| App Detail (Overview) | `Dashboard › App Name` |
| App Detail (Users) | `Dashboard › App Name › Users` |
| App Detail (Activity) | `Dashboard › App Name › Activity` |

---

## 10. State Management

The app uses **React Context + useReducer** for global state and **TanStack Query (React Query)** for server/async state.

### 10.1 AuthContext

```js
// context/AuthContext.jsx
{
  user: { id, name, email, avatarUrl, role } | null,
  token: string | null,
  isAuthenticated: boolean,
  isLoading: boolean,
  error: string | null,
  login: (email, password, rememberMe) => Promise,
  logout: () => void,
}
```

### 10.2 ThemeContext

```js
// context/ThemeContext.jsx
{
  theme: 'light' | 'dark',
  toggleTheme: () => void,
}
```
Theme class (`dark`) is toggled on `document.documentElement`.

### 10.3 ToastContext

```js
// context/ToastContext.jsx
{
  toasts: [{ id, type, message, duration }],
  addToast: (type, message) => void,
  removeToast: (id) => void,
}
```

### 10.4 Server State (React Query)

| Query Key | Service Function | Used In |
|-----------|-----------------|---------|
| `['apps']` | `getApps()` | DashboardPage |
| `['app', appId]` | `getAppById(appId)` | AppDetailPage |
| `['users', appId]` | `getUsersByApp(appId)` | UsersTab |
| `['activity', appId]` | `getActivityByApp(appId)` | ActivityTab |
| `['userActivity', userId]` | `getActivityByUser(userId)` | UserDrawer |

Stale time: 60 seconds. Background refetch on window focus: enabled.

---

## 11. Technology Stack

| Concern | Library / Tool | Version |
|---------|---------------|---------|
| UI Framework | React JS | 18.x |
| Language | JavaScript (JSX) — **no TypeScript** | ES2022+ |
| Build Tool | Vite | 5.x |
| Routing | React Router DOM | v6 |
| Styling | Tailwind CSS | v3 |
| Server State | TanStack React Query | v5 |
| Global State | React Context + useReducer | Built-in |
| HTTP Client | Axios | 1.x |
| Charts | Recharts | 2.x |
| Icons | Lucide React | Latest |
| Forms | React Hook Form | 7.x |
| Form Validation | Yup | 1.x |
| Date Utilities | date-fns | 3.x |
| Class Merging | clsx | 2.x |
| API Mocking (dev) | MSW (Mock Service Worker) | v2 |
| Linting | ESLint + eslint-plugin-react | Latest |
| Formatting | Prettier | 3.x |
| PostCSS | postcss + autoprefixer | Required by Tailwind |

### 11.1 Key Config Notes

**tailwind.config.js:**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: { DEFAULT: '#1A56DB', dark: '#1342B3', light: '#EBF2FF' },
        success: '#0E9F6E',
        warning: '#FF8800',
        danger:  '#F05252',
      },
    },
  },
  plugins: [],
};
```

**vite.config.js:**
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});
```

**src/styles/index.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 12. Non-Functional Requirements

### 12.1 Performance Targets

| Metric | Target |
|--------|--------|
| First Contentful Paint (FCP) | < 1.5s |
| Time to Interactive (TTI) | < 3s |
| Largest Contentful Paint (LCP) | < 2.5s |
| Dashboard initial load | < 2s on a 4G connection |
| Chart render | < 500ms after data arrives |
| Table (500 rows, virtualized) | No visible layout shift or jank |

### 12.2 Browser Support

- Chrome 110+
- Firefox 110+
- Safari 15.4+
- Edge 110+

### 12.3 Code Quality

- ESLint must pass with zero errors before any merge
- Prettier formatting enforced on pre-commit (husky + lint-staged)
- No inline styles; all styling via Tailwind utility classes
- No `!important` in any CSS

---

## 13. Accessibility

| Requirement | Standard |
|-------------|----------|
| All interactive elements keyboard navigable (Tab, Enter, Escape) | WCAG 2.1 AA |
| Color contrast ratio ≥ 4.5:1 for all body text | WCAG 2.1 AA |
| All `<img>` elements have descriptive `alt` attributes | WCAG 2.1 A |
| All form inputs have associated `<label>` elements | WCAG 2.1 A |
| Error messages linked to inputs via `aria-describedby` | WCAG 2.1 A |
| Drawer/modal traps focus when open; restores on close | WCAG 2.1 AA |
| Chart components include an accessible data table fallback | WCAG 2.1 AA |
| Skip-to-content link at top of the document | WCAG 2.1 A |
| Role and aria-label on icon-only buttons | WCAG 2.1 A |

---

## 14. Responsive Behavior

Tailwind breakpoints used:

| Tailwind Prefix | Min Width | Layout Behavior |
|----------------|-----------|-----------------|
| (default/mobile) | 0px | Single column, sidebar hidden, drawer is full-screen |
| `sm:` | 640px | 2-column app grid, sidebar still hidden |
| `md:` | 768px | Sidebar icon-only (collapsed to icon rail) |
| `lg:` | 1024px | Sidebar fully expanded (icon + label), 3-column grid |
| `xl:` | 1280px | User drawer is 480px wide, more dashboard density |

**Tailwind grid class on App Grid:**
```
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
```

**Drawer width:**
```
w-full md:w-[420px] xl:w-[480px]
```

---

## 15. Open Questions

| # | Question | Owner | Status |
|---|----------|-------|--------|
| OQ-1 | Will the backend provide WebSocket for real-time visit counters? | Backend Lead | Open |
| OQ-2 | What is the maximum number of apps per account? (Affects pagination vs. infinite scroll decision) | PM | Open |
| OQ-3 | Should the Activity tab show raw events or pre-grouped sessions? | PM + Backend | Open |
| OQ-4 | Is CSV/Excel export of user tables or activity feeds in scope for v1? | PM | Open |
| OQ-5 | Are app icons uploaded by admin or auto-fetched from Google Play Store? | Backend Lead | Open |
| OQ-6 | Is the Forgot Password flow fully functional in v1 or just a placeholder UI? | PM | Open |
| OQ-7 | Should the dashboard auto-refresh on a timer (e.g., every 60s)? | PM | Open |

---

## 16. Appendix — Key User Flows

### Flow 1: Admin checks overnight registrations for an app

1. Admin opens `/login`
2. Enters email + password → clicks "Sign In"
3. Lands on `/dashboard` — all app cards visible
4. Spots target app card showing "+128 Today"
5. Clicks the card → navigates to `/app/:appId` (Overview tab)
6. "New Registrations" bar chart shows spike on last night's bar
7. Switches chart toggle from "Daily" to "Weekly" for context
8. **Total time: ~30 seconds**

---

### Flow 2: Developer traces a user's session for a crash report

1. Developer navigates to `/app/:appId`
2. Clicks the "Users" tab
3. Types the reported user's email in the search bar → matching row appears
4. Clicks the row → `UserDrawer` slides in from the right
5. Clicks the "Sessions" inner tab → finds session from the reported date/time
6. Expands the session → reviews event timeline leading up to the crash event
7. **Total time: ~60 seconds**

---

### Flow 3: Analyst filters activity feed for a specific event type

1. Analyst navigates to `/app/:appId`
2. Clicks the "Activity" tab
3. Uses the Event Type dropdown → selects "purchase_complete"
4. Sets date range to last 30 days using DateRangePicker
5. Activity feed updates to show only matching events
6. Reviews timestamps, users, and metadata for trend analysis
7. **Total time: ~45 seconds**

---

*End of Document — PRD v1.1.0 | React JS + Tailwind CSS | Frontend Only*