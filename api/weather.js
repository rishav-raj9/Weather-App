export default async function handler(request, response) {
    const city = String(request.query.city || "").trim();

    if (!city) {
        return response.status(400).json({ message: "Please enter a city." });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) {
        return response.status(500).json({ message: "Weather API is not configured on the server." });
    }

    const weatherUrl = new URL("https://api.openweathermap.org/data/2.5/weather");
    weatherUrl.searchParams.set("q", city);
    weatherUrl.searchParams.set("appid", apiKey);
    weatherUrl.searchParams.set("units", "metric");

    try {
        const weatherResponse = await fetch(weatherUrl);
        const data = await weatherResponse.json();
        return response.status(weatherResponse.status).json(data);
    } catch {
        return response.status(502).json({ message: "Could not connect to the weather service." });
    }
}
