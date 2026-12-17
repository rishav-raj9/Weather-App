const appMessage = document.getElementById("appMessage");

async function getWeather() {

    const cityInput = document.getElementById("cityInput").value;

    if(cityInput === ""){
        appMessage.textContent = "Please enter a city.";
        return;
    }

    appMessage.textContent = "Loading weather…";

    const url = `/api/weather?city=${encodeURIComponent(cityInput)}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(Number(data.cod) !== 200){
            if (Number(data.cod) === 401) {
                appMessage.textContent = "The API key was rejected. Check that it was copied correctly; a new key can take up to 2 hours to activate.";
            } else if (Number(data.cod) === 404) {
                appMessage.textContent = "City not found. Check the spelling and try a nearby major city.";
            } else {
                appMessage.textContent = data.message || "Weather service returned an error. Please try again.";
            }
            return;
        }

        appMessage.textContent = "";

        document.getElementById("city").innerText =
        data.name;

        document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").innerText =
        data.weather[0].main;

        document.getElementById("humidity").innerText =
        `Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerText =
        `Wind Speed: ${data.wind.speed} m/s`;

        document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }
    catch(error){

        console.error(error);

        appMessage.textContent = "Could not load weather. Check your connection and try again.";
    }
}
