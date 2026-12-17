# Weather App

A lightweight, responsive weather application built with plain **HTML, CSS, and JavaScript**. Search for a city to view current weather conditions using the **OpenWeatherMap API**. No frontend frameworks or build tools are required.

## Features

- Search for current weather by city name
- Display temperature in Celsius
- Show humidity and wind speed
- Display weather condition icons
- Update results without reloading the page
- Responsive layout for desktop and mobile screens
- Handle invalid city names with user-friendly feedback

## Getting Started

### Prerequisites

- A modern web browser
- An [OpenWeatherMap API key](https://home.openweathermap.org/api_keys)
- A local development server, such as VS Code Live Server (recommended)

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/weather-app.git
   ```

2. Open the project folder:

   ```bash
   cd weather-app
   ```

3. Open `script.js` and configure your OpenWeatherMap API key where the project expects it.
4. Start a local server and open `index.html` in your browser.
5. Enter a city name and submit the search.

> **Important:** Never commit a secret API key to GitHub. Client-side API keys can be viewed by visitors. For a public deployment, consider making weather requests through a serverless function or backend that holds the key securely.

## How to Use

| Step | Action |
| --- | --- |
| **1** | Type a city name in the search field |
| **2** | Use the app's search button or submit the search form |
| **3** | View the current temperature and weather conditions |
| **4** | Check humidity, wind speed, and the weather icon |
| **5** | Search another city to update the information |

## Project Structure

```text
weather-app/
├── index.html    # Structure and search interface
├── style.css     # Layout, colors, and responsive styling
├── script.js     # API requests and dynamic weather updates
└── README.md     # Project documentation
```

## How It Works

1. The user enters a city name.
2. JavaScript sends a request to OpenWeatherMap.
3. The app reads the weather data returned by the API.
4. The interface updates the temperature, humidity, wind, and conditions.
5. If the search fails, the app displays an error message instead of weather data.

## Built With

| Technology | Used For |
| --- | --- |
| **HTML5** | Semantic page structure |
| **CSS3** | Styling and responsive layout |
| **JavaScript (ES6+)** | User interactions, fetching weather data, and DOM updates |
| **OpenWeatherMap API** | Current weather information |

## Publish with GitHub Pages

You can publish the static frontend using GitHub Pages:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/(root)` folder, then click **Save**.
5. Find the published site link in the Pages settings.

**Note:** GitHub Pages hosts static files. It does not keep API keys secret. Use a secure backend or serverless function if you need to protect a key.

## What I Learned

- Fetching data from external APIs using `async/await`
- Working with JSON responses
- Updating the page with DOM manipulation
- Handling search events and failed API requests
- Designing responsive pages with CSS

## Future Improvements

- [ ] Five-day forecast
- [ ] Weather based on device location
- [ ] Dark and light theme
- [ ] Recent city search history
- [ ] Celsius and Fahrenheit toggle
- [ ] Sunrise and sunset times
- [ ] Air quality information
- [ ] Weather maps

## Author

**Rishav Raj**

Created as a frontend development project to practice JavaScript, API integration, and responsive web design.

## License

No license file is included in the supplied project structure. Add a `LICENSE` file to define reuse permissions before describing the repository as open-source.

