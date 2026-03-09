# 🌤️ Weather Dashboard

A modern, responsive weather dashboard with real-time weather data, 5-day forecasts, interactive charts, and personalized outfit suggestions based on gender and age.

---

## Table of Contents

1. [Features](#features)
2. [Screenshots](#screenshots)
3. [Demo](#demo)
4. [Installation](#installation)
5. [Usage](#usage)
6. [Configuration](#configuration)
7. [Dependencies](#dependencies)
8. [Folder Structure](#folder-structure)
9. [Contributing](#contributing)
10. [License](#license)
11. [Developer Info](#developer-info)

---

## Features

### Current Weather
| Feature | Description |
|---------|-------------|
| 🌡️ Temperature | Real-time temperature in Celsius |
| 💧 Humidity | Current humidity percentage |
| 💨 Wind Speed | Wind speed in km/h |
| 📊 Pressure | Atmospheric pressure in hPa |
| 👁️ Visibility | Visibility distance in km |
| ☀️ UV Index | UV index value |
| 🌅 Sunrise/Sunset | Sunrise and sunset times |

### 5-Day Forecast
- Daily weather summaries
- Weather icons for each day
- High/Low temperatures
- Rain chance and wind speed

### Interactive Charts
- 📈 5-Day Temperature Trend (Line Chart)
- 📊 Humidity Levels (Bar Chart)
- Built with Chart.js

### 🎨 Personalized Outfit Suggestions
The app provides **gender and age-specific outfit recommendations**:

| Category | Options |
|----------|---------|
| **Gender** | Male, Female, Other/Unisex |
| **Age Groups** | Young Adult (Under 30), Adult (30-54), Senior (55+) |
| **Weather** | Hot, Warm, Mild, Cool, Cold, Rainy |

Each outfit includes:
- 👕 Clothing items with icons
- 🛒 Shopping links (Takealot)
- 🎨 Visual background images
- 💡 Weather-specific tips

### Responsive Design
- 📱 Mobile-first design
- 📲 Works on phones, tablets, and desktops
- ✋ Touch-friendly controls
- 🔍 No zoom on mobile search

---

## 📸 Screenshots

| View | Preview | Description |
|:----:|:-------:|:------------|
| **Main Dashboard** | <img width="400" alt="dashboard" src="https://github.com/user-attachments/assets/56ff5f38-ac9b-47c4-aa6d-ae0751679356" /> | Main weather dashboard with current conditions |
| **5-Day Forecast** | <img width="400" alt="forecast" src="https://github.com/user-attachments/assets/6efb6331-7c05-43cd-97e9-97f8f4430116" /> | Extended weather forecast for the next 5 days |
| **Outfit Suggestions** | <img width="400" alt="outfit" src="https://github.com/user-attachments/assets/f8a2cff5-3bfe-4cd6-8b3f-cb7f8c2a2a3f" /> | Personalized clothing recommendations |

---
## Demo

Open `index.html` in your browser to see the dashboard in action.

**Default Location**: Johannesburg, South Africa

---

## Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for API calls and CDN resources)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/Griffin71/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Open in browser**
   ```bash
   # Simply open the file
   open index.html
   
   # Or use a local server
   python -m http.server 8000
   ```

3. **That's it!** The app is ready to use.

---

## Usage

1. **First Launch**: Enter your gender and age for personalized outfit suggestions
2. **Search**: Type any city name in the search bar
3. **View Weather**: See current conditions and forecast
4. **Get Outfits**: View personalized clothing recommendations
5. **Shop**: Click outfit items to view on Takealot

### Search Tips
- Use city name only (e.g., "London")
- Include country for better results (e.g., "Paris, France")
- Click "Use Current Location" for local weather

---

## Configuration

### API Settings

Edit `script.js` to customize:

```javascript
const CONFIG = {
    API_KEY: 'f741638aba1446b28c2104315260903',
    DEFAULT_CITY: 'Johannesburg',
    FORECAST_DAYS: 5,
    TIMEOUT: 10000
};
```

| Setting | Description | Default |
|---------|-------------|---------|
| `API_KEY` | WeatherAPI.com key | Provided |
| `DEFAULT_CITY` | Startup city | Johannesburg |
| `FORECAST_DAYS` | Forecast days | 5 |
| `TIMEOUT` | Request timeout (ms) | 10000 |

---

## Dependencies

### CDN Resources

| Resource | Version | Purpose |
|----------|---------|---------|
| FontAwesome | 6.4.0 | Icons |
| Chart.js | Latest | Charts |
| Google Fonts | - | Poppins font |

### FontAwesome Inclusion

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

### Icons Used

| Category | Icons |
|----------|-------|
| Weather | `fa-cloud-sun`, `fa-thermometer-half`, `fa-tint`, `fa-wind` |
| Outfits | `fa-tshirt`, `fa-shirt`, `fa-hat-cowboy`, `fa-shoe-prints` |
| UI | `fa-search`, `fa-location-dot`, `fa-chart-line` |

---

## Folder Structure

```
weather-dashboard/
├── index.html          # Main HTML structure
├── styles.css         # Responsive CSS styling
├── script.js          # JavaScript logic & API integration
├── charts.js          # Chart.js visualizations
├── README.md          # This documentation
├── .gitignore        # Git ignore file
└── images/           # Local assets
    └── .gitkeep
```

---

## Contributing

Contributions are welcome! Follow these steps:

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### Guidelines
- Follow existing code style
- Add comments for new functions
- Test on multiple screen sizes
- Update documentation if needed

---

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## Developer Info

| Field | Details |
|-------|---------|
| **Name** | Kabelo Kgosana |
| **Location** | Pretoria, South Africa |
| **GitHub** | [github.com/Griffin71](# 🌤️ Weather Dashboard

A modern, responsive weather dashboard with real-time weather data, 5-day forecasts, interactive charts, and personalized outfit suggestions based on gender and age.

---

## Table of Contents

1. [Features](#features)
2. [Screenshots](#screenshots)
3. [Demo](#demo)
4. [Installation](#installation)
5. [Usage](#usage)
6. [Configuration](#configuration)
7. [Dependencies](#dependencies)
8. [Folder Structure](#folder-structure)
9. [Contributing](#contributing)
10. [License](#license)
11. [Developer Info](#developer-info)

---

## Features

### Current Weather
| Feature | Description |
|---------|-------------|
| 🌡️ Temperature | Real-time temperature in Celsius |
| 💧 Humidity | Current humidity percentage |
| 💨 Wind Speed | Wind speed in km/h |
| 📊 Pressure | Atmospheric pressure in hPa |
| 👁️ Visibility | Visibility distance in km |
| ☀️ UV Index | UV index value |
| 🌅 Sunrise/Sunset | Sunrise and sunset times |

### 5-Day Forecast
- Daily weather summaries
- Weather icons for each day
- High/Low temperatures
- Rain chance and wind speed

### Interactive Charts
- 📈 5-Day Temperature Trend (Line Chart)
- 📊 Humidity Levels (Bar Chart)
- Built with Chart.js

### 🎨 Personalized Outfit Suggestions
The app provides **gender and age-specific outfit recommendations**:

| Category | Options |
|----------|---------|
| **Gender** | Male, Female, Other/Unisex |
| **Age Groups** | Young Adult (Under 30), Adult (30-54), Senior (55+) |
| **Weather** | Hot, Warm, Mild, Cool, Cold, Rainy |

Each outfit includes:
- 👕 Clothing items with icons
- 🛒 Shopping links (Takealot)
- 🎨 Visual background images
- 💡 Weather-specific tips

### Responsive Design
- 📱 Mobile-first design
- 📲 Works on phones, tablets, and desktops
- ✋ Touch-friendly controls
- 🔍 No zoom on mobile search

---

## Screenshots

| View | Description |
|------|-------------|
| ![Main Dashboard](https://via.placeholder.com/400x200/1a2332/4a90e2?text=Main+Dashboard) | Main weather dashboard |
| ![Forecast](https://via.placeholder.com/400x200/1a2332/f39c12?text=5-Day+Forecast) | 5-day forecast view |
| ![Outfit Suggestions](https://via.placeholder.com/400x200/1a2332/48bb78?text=Outfit+Suggestions) | Personalized outfit suggestions |

---

## Demo

Open `index.html` in your browser to see the dashboard in action.

**Default Location**: Johannesburg, South Africa

---

## Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for API calls and CDN resources)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/kabelskg/weather-dashboard.git
   cd weather-dashboard
   ```

2. **Open in browser**
   ```bash
   # Simply open the file
   open index.html
   
   # Or use a local server
   python -m http.server 8000
   ```

3. **That's it!** The app is ready to use.

---

## Usage

1. **First Launch**: Enter your gender and age for personalized outfit suggestions
2. **Search**: Type any city name in the search bar
3. **View Weather**: See current conditions and forecast
4. **Get Outfits**: View personalized clothing recommendations
5. **Shop**: Click outfit items to view on Takealot

### Search Tips
- Use city name only (e.g., "London")
- Include country for better results (e.g., "Paris, France")
- Click "Use Current Location" for local weather

---

## Configuration

### API Settings

Edit `script.js` to customize:

```javascript
const CONFIG = {
    API_KEY: 'f741638aba1446b28c2104315260903',
    DEFAULT_CITY: 'Johannesburg',
    FORECAST_DAYS: 5,
    TIMEOUT: 10000
};
```

| Setting | Description | Default |
|---------|-------------|---------|
| `API_KEY` | WeatherAPI.com key | Provided |
| `DEFAULT_CITY` | Startup city | Johannesburg |
| `FORECAST_DAYS` | Forecast days | 5 |
| `TIMEOUT` | Request timeout (ms) | 10000 |

---

## Dependencies

### CDN Resources

| Resource | Version | Purpose |
|----------|---------|---------|
| FontAwesome | 6.4.0 | Icons |
| Chart.js | Latest | Charts |
| Google Fonts | - | Poppins font |

### FontAwesome Inclusion

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

### Icons Used

| Category | Icons |
|----------|-------|
| Weather | `fa-cloud-sun`, `fa-thermometer-half`, `fa-tint`, `fa-wind` |
| Outfits | `fa-tshirt`, `fa-shirt`, `fa-hat-cowboy`, `fa-shoe-prints` |
| UI | `fa-search`, `fa-location-dot`, `fa-chart-line` |

---

## Folder Structure

```
weather-dashboard/
├── index.html          # Main HTML structure
├── styles.css         # Responsive CSS styling
├── script.js          # JavaScript logic & API integration
├── charts.js          # Chart.js visualizations
├── README.md          # This documentation
├── .gitignore        # Git ignore file
└── images/           # Local assets
    └── .gitkeep
```

---

## Contributing

Contributions are welcome! Follow these steps:

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### Guidelines
- Follow existing code style
- Add comments for new functions
- Test on multiple screen sizes
- Update documentation if needed

---

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## 👔 Personalized Outfit Suggestions

The website provides **gender and age-specific outfit recommendations** based on current weather conditions!

> 💡 **Outfit Suggestion Concept:** Special thanks to **Mpho Mabjaia** for the innovative idea of personalized weather-based clothing recommendations.

#### Demographic Options
| Category | Options |
|----------|---------|
| **Gender** | Male, Female, Other/Unisex |
| **Age Groups** | Young Adult (Under 30), Adult (30-54), Senior (55+) |

#### Features
- **Weather-Based Categories**: Hot, Warm, Mild, Cool, Cold, and Rainy
- **Shopping Links**: Direct Takealot links for each outfit item
- **Visual Images**: Background images matching outfit styles
- **Personalized Logic**: Recommendations tailored to gender and age demographics
## Developer Info

| Field | Details |
|-------|---------|
| **Name** | Kabelo Kgosana |
| **Location** | Pretoria, South Africa |
| **LinkedIn** | [linkedin.com/in/kabelo-samkelo-aa654931a](https://www.linkedin.com/in/kabelo-samkelo-aa654931a/) |

---

<p align="center">
  Made with ❤️ by <strong>Kabelo Kgosana</strong>
</p>

 |

---

