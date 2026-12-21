# 🌤️ Weather Dashboard

A responsive weather dashboard built with **React 19**, **Redux Toolkit**, and **Vite**. Search for cities, monitor weather conditions, manage your favorite locations, and explore detailed weather information through a clean and intuitive interface.

<p align="center">
  <a href="https://novosadnazar.github.io/weather-project/">🌐 Live Demo</a> ·
  <a href="https://github.com/novosadnazar/weather-project">📂 Source Code</a>
</p>

---

## 📌 About the Project

Weather Dashboard is a frontend application designed to help users track weather conditions in multiple cities.

The application integrates with the **OpenWeatherMap API** to retrieve real-time weather information and uses Redux Toolkit to manage application state.

It also includes city management, favorites, additional weather details, and separate pages for easier navigation.

**Project Status:** In Development

## ✨ Features

- 🔍 **City Search** — search for cities and add them to your weather dashboard.
- 🌍 **Multiple Cities** — manage weather information for different locations in one place.
- 🌡️ **Weather Information** — view current temperature, weather conditions, and weather icons.
- 💧 **Weather Details** — access additional information, including humidity, wind speed, pressure, visibility, and feels-like temperature.
- ❤️ **Favorites** — add cities to your favorites and access them on a separate page.
- 🔄 **Refresh Weather** — update weather information for individual cities.
- 🗑️ **City Management** — select and remove cities from your dashboard.
- 💾 **Local Storage** — preserve cities, favorites, and user-related application data between sessions.
- 🧭 **Navigation** — navigate between the main dashboard, favorites, and contacts pages.
- 🔔 **Notifications** — receive feedback about application actions.
- 📱 **Responsive Design** — optimized for different screen sizes.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| JavaScript (ES6+) | Application logic |
| Redux Toolkit | Global state management |
| React Redux | Connecting React components to Redux |
| React Router DOM | Client-side navigation |
| Vite | Development environment and build tool |
| CSS Modules | Component-scoped styling |
| OpenWeatherMap API | Retrieving weather information |
| date-fns | Date formatting |
| React Icons | Interface and weather icons |
| Swiper | Sliders and carousels |
| Local Storage | Persisting application data |
| ESLint | Code quality and linting |
| GitHub Pages | Application deployment |

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (included with Node.js)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/novosadnazar/weather-project.git
```

**2. Navigate to the project directory**

```bash
cd weather-project
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint to check the code |
| `npm run deploy` | Builds and deploys the application to GitHub Pages |

## 📁 Project Structure

```text
weather-project/
├── public/
├── src/
│   ├── assets/
│   │   └── img/
│   ├── components/
│   │   ├── CardList/
│   │   ├── CityCard/
│   │   ├── Contacts/
│   │   ├── Footer/
│   │   ├── Gallery/
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── Modal/
│   │   ├── NewsPart/
│   │   ├── Slider/
│   │   └── Toasts/
│   ├── services/
│   │   └── weatherOpen.js
│   ├── store/
│   │   ├── citiesSlice.js
│   │   ├── index.js
│   │   ├── load.js
│   │   └── notesSlice.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🧠 What I Learned

Through this project, I gained practical experience with:

- Building larger React applications using reusable components.
- Managing global application state with Redux Toolkit.
- Working with asynchronous operations and external APIs.
- Implementing client-side routing with React Router.
- Persisting application data using Local Storage.
- Organizing application logic into separate components, services, and Redux slices.
- Creating responsive layouts with CSS Modules.
- Handling user interactions, notifications, and application errors.
- Deploying React applications using GitHub Pages.

## 🖼️ Screenshots

Screenshots of the application will be added here.

<!-- Add screenshots of the dashboard, favorites page, and other sections -->

## 👨‍💻 Author

**Nazar Novosad**

- GitHub: [@novosadnazar](https://github.com/novosadnazar)
- Repository: [Weather Dashboard](https://github.com/novosadnazar/weather-project)
- Live Demo: [Weather Dashboard](https://novosadnazar.github.io/weather-project/)

---

⭐ Feel free to explore the project and check out the source code!
