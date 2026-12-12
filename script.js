// Add your OpenWeatherMap API key here: https://openweathermap.org/api
const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const cityInput = document.getElementById("cityInput").value;

    if (apiKey === "YOUR_API_KEY") {
        alert("Add your OpenWeatherMap API key in script.js first.");
        return;
    }

    if(cityInput === ""){
        alert("Please enter a city.");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityInput)}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod !== 200){
            alert("City not found");
            return;
        }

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

        alert("Something went wrong");
    }
}
