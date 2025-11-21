# Restaurant Explorer - React Frontend Project

## About the Project

**Restaurant Explorer** is a React-based frontend application that allows users to explore and discover restaurants. The app displays a list of 10 restaurants with their details, cuisine, ratings, addresses, and menus. Users can search restaurants by name and filter by cuisine. Each restaurant has a separate menu page.

This project demonstrates the ability to build a responsive, clean, and modular React application using modern frontend development practices.

---

## Features

- Home page with a welcoming banner
- Header with navigation links (Home, Restaurants)
- Responsive restaurant cards with images and details
- Search bar to filter restaurants by name
- Dropdown filter to select cuisine type
- Separate menu page for each restaurant
- Footer with copyright information
- Fully responsive design using Bootstrap

---

## Skills & Technologies Used

**Frontend:**
- React.js (Functional Components)
- React Router (BrowserRouter, Routes, Route)
- React State Management (`useState`)
- JSX and conditional rendering
- Mapping arrays to components dynamically

**Styling:**
- Bootstrap 5 (Navbar, Grid, Cards, Utility Classes)
- Custom CSS for home banner, cards, header, and footer

**Data Handling:**
- Static JSON array for restaurants and menus
- Search and filter functionality
- Dynamic rendering of restaurant cards and menus

**Project Structure & Best Practices:**
- Components: `Header`, `Footer`
- Pages: `Home`, `Restaurants`, `MenuPage`
- Separate CSS and assets folders
- Serving images from `public/images`

---

## Folder Structure

client/
│
├── public/
│ ├── images/ # 10 restaurant images: rest1.jpg ... rest10.jpg
│ └── index.html
│
├── src/
│ ├── components/
│ │ ├── Header.jsx
│ │ └── Footer.jsx
│ ├── pages/
│ │ ├── Home.jsx
│ │ ├── Restaurants.jsx
│ │ └── MenuPage.jsx
│ ├── data/
│ │ └── restaurants.js
│ ├── styles/
│ │ └── style.css
│ └── main.jsx
│
└── package.json


---

## Installation & Setup

bun create vite
cd client
bun run dev