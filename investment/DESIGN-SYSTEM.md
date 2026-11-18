# Investment Instructor — Design System & UI Specifications

This design system specifies the visual identity, tokens, component library, and interaction standards implemented in the **Investment Instructor** academic financial education platform.

---

## 1. Colour Palette

The platform employs a clean, confidence-inspiring financial blue-and-white theme designed for readability, high contrast, and accessibility.

| Token | Hex Value | Usage / Description |
| :--- | :--- | :--- |
| **Primary** | `#2196D2` | Main brand color, primary buttons, active tabs, links, primary highlights |
| **Primary Hover** | `#1976D2` | Button hover and interactive focus states |
| **Secondary** | `#64B5F6` | Accent borders, secondary badges, soft gradients, focus rings |
| **Background** | `#F5F9FC` | Outer canvas background, alt-section backgrounds |
| **Surface** | `#FFFFFF` | Card surfaces, modals, dropdowns, content containers |
| **Text (Primary)** | `#1E293B` | High-contrast body text, headings, prominent labels (`slate-800`) |
| **Secondary Text** | `#64748B` | Subheadings, dates, author titles, hints, muted copy (`slate-500`) |
| **Border / Divider** | `#E2E8F0` | Subtle hairline borders, card outlines, table separators |
| **Accent (Teal)** | `#0EA5A4` | Key metrics, Claim Settlement Ratio (CSR) indicators |
| **Success** | `#16A34A` | Validations, benefits checklist (`✓`), subscription confirmation |
| **Error** | `#DC2626` | Validation errors, policy exclusions (`✕`), alert banners |
| **Warning / Rating**| `#F59E0B` | Star ratings, bookmarked schemes badge, cautionary notices |

---

## 2. Typography

The platform utilizes a modern system font stack (`Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `sans-serif`) optimized for financial clarity.

| Level | Size | Weight | Line Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **H1** | `32px` (`2rem`) | Bold (700) | 1.25 | Main page titles, hero headers |
| **H2** | `24px` (`1.5rem`) | Semi-Bold (600) / Bold (700) | 1.30 | Section titles, modal titles, feature headers |
| **H3** | `20px` (`1.25rem`) | Semi-Bold (600) / Bold (700) | 1.35 | Scheme titles, card titles, article titles |
| **Body (Regular)** | `16px` (`1rem`) | Regular (400) / Medium (500) | 1.60 | Article content, descriptions, explanations |
| **Small Text** | `14px` (`0.875rem`)| Regular (400) / Medium (500) | 1.50 | Subtitles, metadata, disclaimers, pills |
| **Micro Text** | `12px` (`0.75rem`) | Semi-Bold (600) | 1.40 | Eyebrows, uppercase tags, metric labels |

---

## 3. Buttons

The button system offers distinct visual hierarchies for user actions:

- **Primary Button (`.primary-button`, `.sub-submit-btn`, `.view-details-btn`)**:
  - Background: `#2196D2`
  - Text: `#FFFFFF` (Bold 700)
  - Border-radius: `9px` to `10px`
  - Shadow: `0 2px 8px rgba(33, 150, 210, 0.25)`
  - Hover: Background `#1976D2`, elevation `0 4px 14px rgba(33, 150, 210, 0.35)`
- **Secondary Button (`.secondary-button`, `.reader-close-btn`)**:
  - Background: `#FFFFFF` or `#F1F5F9`
  - Border: `1px solid #CBD5E1`
  - Text: `#1E293B` (Semi-Bold 600)
  - Hover: Background `#E2E8F0`
- **Text Button (`.text-button`, `.back-link`)**:
  - Transparent background, `#2196D2` text, with subtle animated chevron/arrow translation on hover.
- **Bookmark / Save Button (`.save-btn`, `.save-action-btn`)**:
  - Inactive: Border `1px solid #E2E8F0`, Text `#64748B` ("☆ Save")
  - Active (Saved): Background `#FEF3C7`, Border `#FCD34D`, Text `#B45309` ("★ Saved")
- **Disabled State**:
  - Opacity `0.7`, `cursor: not-allowed`, no hover transformations.

---

## 4. Cards

Cards form the primary presentation structure for schemes, articles, and statistics:

- **Base Card Styling**:
  - Surface: `#FFFFFF`
  - Border: `1px solid #E2E8F0`
  - Border Radius: `14px` – `18px`
  - Default Shadow: `0 4px 18px rgba(15, 23, 42, 0.05)`
  - Hover Transition: `transform: translateY(-4px)`, shadow `0 10px 28px rgba(33, 150, 210, 0.12)`, border-color `#64B5F6`.
- **Card Variants**:
  - `InsuranceCard`: Category tag, provider icon + CSR pill, scheme title, feature highlights, metric grid (Premium, Sum Assured, Duration), "What is this scheme?" expandable drawer, and "View Details" call-to-action.
  - `NewsletterCard`: Category badge, publication date, read time, key insight preview box, author avatar, and "Read Article →" trigger.
  - `FeatureMetricCard`: Icon, uppercase label, prominent metric value, and sub-metric description.
  - `ReviewCard`: Verified user name, role, date, 5-star rating, and feedback comment.

---

## 5. Inputs & Form Fields

Input components are designed for high touch usability and clear validation feedback:

- **Email Input (`.sub-input`, `.search-input`)**:
  - Border: `1px solid #E2E8F0` (light surfaces) or `1px solid #475569` (dark newsletter box).
  - Background: `#FFFFFF` or `rgba(255, 255, 255, 0.08)`.
  - Padding: `12px 16px`.
  - Focus Ring: `3px solid rgba(100, 181, 246, 0.25)`, border-color `#64B5F6`.
- **Error State (`.input-error`)**:
  - Border-color: `#DC2626`.
  - Error message pill with warning icon (`⚠️`) explaining the exact validation rule.
- **Search Input**:
  - Integrated search magnifying icon (`🔍`), clear-text button (`✕`), and instantaneous filtering.

---

## 6. Navbar (`SiteHeader`)

The persistent top navigation header (`site-header.js`) links all sections across the application:

- **Brand Mark**: Lettermark `I` in a rounded square gradient (`#1A73E8` to `#4BC0FF`).
- **Brand Title**: "Investment Instructor".
- **Navigation Links**:
  - `Home` (`/`)
  - `Investments` (`/investments`)
  - `Insurance` (`/insurance`) *(New)*
  - `Latest News` (`/news`)
  - `Newsletter` (`/newsletter`) *(New)*
  - `Calculator` (`/calculator`)
- **Action Button**: Primary button linking to "Calculate returns".
- **Responsive Layout**: Adapts gracefully to tablet and mobile screens.

---

## 7. Badges & Tags

Badges provide quick categorical classification:

- **Category Badges**:
  - *Term Insurance / Investment Basics*: Soft Sky (`#E0F2FE`, text `#0284C7`)
  - *Health Insurance / Insurance Awareness*: Soft Emerald (`#ECFDF5`, text `#059669`)
  - *Life Insurance / Mutual Funds*: Soft Indigo (`#EEF2FF`, text `#4F46E5`)
  - *General Insurance / Gold*: Soft Amber (`#FEF3C7`, text `#D97706`)
  - *Accident Insurance / Savings*: Soft Rose / Mint (`#F0FDF4`, text `#16A34A`)
  - *Retirement & Pension / Market Education*: Soft Purple (`#FDF4FF`, text `#9333EA`)
- **CSR Indicator Pill**: `#EBF5FB`, text `#2196D2` displaying Claim Settlement Ratio.
- **Bookmark Pill Counter**: Dynamic numeric indicator displaying total saved items.

---

## 8. Loading States

Visual feedback during asynchronous requests and user submissions:

- **Button Loading Spinner**:
  - Circular animated CSS spinner (`.spinner-dot`) displayed alongside "Subscribing..." text.
  - Button disabled to prevent duplicate submissions.
- **Optimized Static Generation**:
  - Next.js `generateStaticParams` pre-renders all dynamic route endpoints (`/insurance/[id]`).

---

## 9. Empty States

Polished handling for zero-result scenarios:

- **Empty Schemes (`.empty-schemes-card`)**:
  - Illustrated folder icon (`📂`).
  - Contextual heading: "No insurance schemes match your current criteria".
  - Explanation guiding the user (e.g. if bookmarks filter is active vs search query).
  - "Reset All Filters" secondary action button to restore complete listing.
- **Empty Newsletter Search**:
  - Illustrated newspaper icon (`📰`).
  - Search term echo: "No articles found matching \"...\"".
  - One-click "View All Articles" recovery action.
- **404 / Missing Scheme Dynamic Route**:
  - Search icon (`🔍`), descriptive error message, and "← Back to Insurance Schemes Directory" button.
