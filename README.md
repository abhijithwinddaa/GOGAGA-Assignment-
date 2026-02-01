# 🏝️ Gogaga Holidays - Holiday Package Booking Interface

A modern, responsive holiday package booking interface built with **ReactJS** and **Vite**.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?logo=vite)
![CSS3](https://img.shields.io/badge/CSS3-Custom-1572B6?logo=css3)
![Netlify](https://img.shields.io/badge/Deployed-Netlify-00C7B7?logo=netlify)

## 🔗 Live Demo

**[👉 View Live Application](https://gogaga-holidays-abhij.netlify.app)**

---

## 📸 Preview

The interface includes:
- Sidebar navigation with grouped menu sections
- Holiday category tabs (Indian/International)
- Package type selection (With/Without Flights)
- Search filters with hotel star ratings
- Route information display
- Fare summary with gradient banner
- Two-column flight listings with detailed cards

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **ReactJS** | Frontend framework |
| **Vite** | Build tool & dev server |
| **CSS3** | Custom styling with CSS variables |
| **HTML5** | Semantic markup |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar/           # Left navigation panel
│   ├── Header/            # Top bar with user profile
│   ├── HolidayTabs/       # Indian/International toggle
│   ├── PackageTabs/       # With/Without flights toggle
│   ├── SearchFilters/     # Destination, date, passengers
│   ├── RouteInfo/         # Airport & date display
│   ├── FareSummary/       # Fare summary banner
│   └── FlightList/
│       └── FlightCard/    # Individual flight cards
├── App.jsx                # Main application component
├── App.css                # App-level styles
├── index.css              # Design system & CSS variables
└── main.jsx               # React entry point
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/abhijithwinddaa/GOGAGA-Assignment-.git

# Navigate to project directory
cd GOGAGA-Assignment-

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## ✨ Features

### Sidebar Navigation
- Brand logo section
- Primary navigation (Dashboard, Leads, Itineraries, etc.)
- Grouped sections (User Control, Participants, Miscellaneous)
- Active state styling

### Header
- Notification icons with badges
- User profile dropdown

### Search & Filters
- Destination city input
- Trip start date selector
- Passenger selection
- Hotel standard badges (3★, 4★, 5★)
- Add-ons (Lunch, Dinner checkboxes)
- Search button

### Flight Listings
- Two-column layout (Departure/Return)
- Multiple flight cards per column
- Airline logos and flight details
- Fare information with badges
- Baggage and refund indicators

---

## 📝 Assignment Details

This project was built as part of the **Gogaga Holidays Assignment** to demonstrate:
- React component architecture
- Clean UI/UX implementation
- CSS styling skills
- Code organization

---

## 👤 Author

**Abhijith**

- GitHub: [@abhijithwinddaa](https://github.com/abhijithwinddaa)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
