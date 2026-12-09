# FloraDesk

Nursery inventory management with live farm weather, built with 100 % Vanilla JavaScript.

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Data model](#data-model)
- [Form validation](#form-validation)
- [Weather API](#weather-api)
- [Accessibility](#accessibility)
- [Roadmap](#roadmap)
- [Author](#author)

## Overview

FloraDesk is a plant nursery specialized in ornamental, aromatic and fruit plants. Its stock was tracked on paper, which led to counting errors, unexpected stock-outs and difficulty planning watering according to the local weather.

This web application digitalizes the daily inventory management. It lets the team:

- Load and consult the inventory from a JSON data source
- Add, edit and delete plants, with a visual alert on critical stock
- Check the live weather of the nursery by city and get a care advice
- Search, filter and sort any plant instantly

## Features

### Dashboard and KPIs

Key indicators calculated dynamically with `reduce` and `filter`, and refreshed after every change:

- Total number of references (plant species in stock)
- Total quantity of units in stock
- Total inventory value in DH (quantity × unit price)

### Weather widget

- Select a city from the list or search any city (Rabat, Casablanca, Marrakech, Safi, Agadir, Nador, Meknès, Youssoufia, etc.)
- Current temperature, wind speed and precipitation
- A care advice based on the conditions, for example "Rain expected: reduce outdoor watering" or "High heat: watch plant hydration"
- Loader, clear error message and "city not found" handling with `try / catch`

### Inventory management

- Responsive grid of plant cards, rendered without page reload
- Add a plant through a Regex-validated form
- Edit a plant through a pre-filled modal
- Delete a plant after a confirmation modal
- "Stock critique" badge when the quantity is 5 or less, and "Stock vide" badge at 0

### Search, filter, sort and pagination

- Dynamic search by common or scientific name
- Filter by category: Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale
- Sort by name (A-Z / Z-A), price (ascending / descending) and quantity
- Pagination applied on the filtered and sorted list
- Dedicated empty states for an empty inventory and for no search results

### Persistence

- Initial data loaded from `plants.json` with `fetch`
- Changes saved in `localStorage` and restored after a page reload

## Tech stack

| Layer | Technology |
|:------|:-----------|
| Structure | HTML5, semantic and accessible |
| Styling | Tailwind CSS, mobile-first with Flexbox and Grid |
| Logic | JavaScript ES6+, ES modules, no framework |
| Data | Local JSON file (`plants.json`) and `localStorage` |
| API | [Open-Meteo](https://open-meteo.com/), free and without API key |
| Icons | Font Awesome |

## Getting started

### Prerequisites

A modern browser and a local web server. The app uses ES modules and `fetch` on a local JSON file, so opening `index.html` directly (`file://`) will not work.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/floradesk.git
   cd floradesk
   ```

2. Start a local server, using one of these options:

   - **VS Code Live Server**: install the extension, right click `index.html` and choose "Open with Live Server".
   - **Node.js**:

     ```bash
     npx serve .
     ```

3. Open the local address shown in the terminal or in your editor.

### Reset the data

The inventory is stored in `localStorage`. To restore the initial data from `plants.json`, use the "Reset data" button in the app, or clear the site data from your browser's developer tools.

## Project structure

```
floradesk/
├── js/
│   ├── api.js           # loads the initial data from plants.json
│   ├── crud.js          # add, edit and delete logic
│   ├── dashboard.js     # KPIs calculation
│   ├── main.js          # entry point and event listeners
│   ├── ui.js            # DOM rendering and modals
│   └── weather.js       # Open-Meteo requests and care advice
├── index.html
├── plants.json          # initial inventory
└── readme.md
```

## Data model

Each plant is an object stored in an array in memory:

```json
{
  "id": 1,
  "name": "Menthe",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Plein soleil",
  "watering": "Fréquent",
  "quantity": 24,
  "price": 15,
  "image": "https://example.com/menthe.jpg"
}
```

| Field | Type | Description |
|:------|:-----|:------------|
| `id` | number or string | Unique identifier, used by edit and delete |
| `name` | string | Common name |
| `scientificName` | string | Scientific name |
| `category` | string | Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale |
| `exposition` | string | Plein soleil, Lumière indirecte, Mi-ombre, Ombre |
| `watering` | string | Faible, Modéré, Fréquent |
| `quantity` | number | Units in stock (5 or less is critical stock) |
| `price` | number | Unit price in DH |
| `image` | string | Optional image URL |

## Form validation

The Add and Edit forms share the same validation function, with an inline error message under each invalid field.

| Field | Rule |
|:------|:-----|
| Name, scientific name | Required, letters, numbers, spaces, apostrophes and hyphens (accents supported) |
| Category, exposition, watering | Required |
| Quantity | Required, whole number, 0 or more |
| Unit price | Required, positive number |
| Image URL | Optional, must be a valid `https://` image URL when filled |

## Weather API

FloraDesk uses two free Open-Meteo endpoints:

| Purpose | Endpoint |
|:--------|:---------|
| Geocoding: city name to coordinates | `https://geocoding-api.open-meteo.com/v1/search?name={city}` |
| Forecast: current weather | `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,precipitation,wind_speed_10m` |

The weather code is split into small reusable functions (`getCoordinates()`, `getWeather()`, `getAdvice()`, `renderWeather()`). All requests use `async / await` with `try / catch` and a `response.ok` check.

## Accessibility

- Semantic HTML5: `header`, `main`, `section`, `article`, `footer`
- A linked `label` on every form field
- Visible focus on interactive elements
- `aria-live` regions for status and error messages
- `aria-label` on icon-only buttons
- Critical stock shown with an icon and text, not color alone

## Roadmap

- [ ] Export the inventory to CSV
- [ ] Stock charts by category
- [ ] Authentication for the nursery team
- [ ] Offline mode with a Service Worker
- [ ] Dark mode

## Author

**Your Name**
GitHub: [QaddouraMohamed](https://github.com/QaddouraMohamed)