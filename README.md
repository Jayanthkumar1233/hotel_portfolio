# The Aurelia Grand - Luxury Resort Portfolio Website

An ultra-luxury, premium hotel portfolio website built with **React**, **Vite**, **Framer Motion**, and **Lucide Icons** styled using **Custom CSS Variables** and **Glassmorphism Panels**.

This website represents a premium hotel brand called **The Aurelia Grand** communicating the core message: *"No other hotel matches the luxury, comfort, hospitality, and unforgettable experience offered by our hotel."*

---

## 🌟 Key Features

* **Glassmorphism Aesthetic**: Rich semi-transparent overlay panels, backdrop blurs, delicate gold borders, custom HSL navy/gold palette, and serif typography.
* **Interactive Booking Engine**: A complete **6-Step Booking Wizard** containing:
  1. Stay date validation (no past dates, check-out > check-in).
  2. Live room filter checking constraints (type, capacity counts).
  3. Interactive **Room Comparisons Table** (select up to 3 rooms, view side-by-side specs).
  4. Secured Guest Details form with **Indian Aadhaar card masking** and privacy disclosures.
  5. Add-on services calculator (breakfast, spa, pick-ups, etc.) that updates totals dynamically.
  6. Secure Mock Payment layout and invoice receipt PDF-style download.
* **Filterable Rooms Engine**: Live search based on category, view, price caps, capacities, and an amenities checklist.
* **Responsive Lightbox Gallery**: Masonry layouts with tab filters and overlay details. Active slide show modal supporting image navigation and description captions.
* **Gastronomy Reservations**: Table booking forms and menu download simulation toasts for L'Etoile and related outlets.
* **Signature Excursions**: Interactive enquiry portals for custom yacht trips, honeymoons, and helicopter flight proposals.
* **Operational Sheet & Policies**: Structured accordions for FAQs, hotel directories, cancellation windows, and GDPR statements.

---

## 🛠️ Technology Stack

* **Core**: React 18, Vite
* **Routing**: React Router DOM (Single Page Application Router)
* **Animations**: Framer Motion (page transitions, scroll reveals, slides, count metrics)
* **Icons**: Lucide React
* **Styling**: Vanilla CSS with CSS custom properties (variables) for theme customizability

---

## 📂 Project Structure

```text
src/
├── assets/         # Static assets
├── components/     # Reusable layout blocks
│   ├── Footer.jsx
│   ├── GlassCard.jsx
│   ├── Navbar.jsx
│   ├── RoomCard.jsx
│   ├── ScrollToTop.jsx
│   ├── TestimonialCarousel.jsx
│   └── Toast.jsx
├── data/           # Structured mock content databases
│   ├── amenities.js
│   ├── faqs.js
│   ├── gallery.js
│   ├── offers.js
│   ├── rooms.js
│   └── testimonials.js
├── pages/          # Complete website views
│   ├── About.jsx
│   ├── Booking.jsx
│   ├── Contact.jsx
│   ├── Dining.jsx
│   ├── Events.jsx
│   ├── Experiences.jsx
│   ├── FAQ.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── Offers.jsx
│   ├── Policies.jsx
│   ├── PrivacyPolicy.jsx
│   ├── Rooms.jsx
│   ├── Services.jsx
│   └── TermsAndConditions.jsx
├── styles/         # Styling sheets
│   ├── About.css
│   ├── Amenities.css
│   ├── Booking.css
│   ├── Contact.css
│   ├── Dining.css
│   ├── Experiences.css
│   ├── FAQ.css
│   ├── Footer.css
│   ├── global.css
│   ├── Home.css
│   ├── Navbar.css
│   ├── Offers.css
│   ├── RoomCard.css
│   ├── RoomDetails.css
│   ├── variables.css
│   └── Toast.css
├── App.jsx         # App router configuration
├── index.css       # Core styling link
└── main.jsx        # App entry point
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** installed.

### Installation

1. Navigate to the project directory:
   ```powershell
   cd c:\Users\ADMIN\Desktop\Hotel
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```

### Running Locally

To launch the Vite hot-reloading development server:
```powershell
npm run dev
```
Open your browser and navigate to the local address provided (typically `http://localhost:5173`).

### Production Compilation

To bundle the application for production hosting (runs type checks and compiles chunk assets):
```powershell
npm run build
```
The built assets will be written to the `/dist` directory.
