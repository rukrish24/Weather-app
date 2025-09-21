 
        // API key and URL for OpenWeatherMap
       const apiKey ='f00c38e0279b7bc85480c3fe775d518c';// NOTE: You need to replace this with your own API key from OpenWeatherMap
        const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

        // Select all necessary HTML elements
        const searchBox = document.querySelector(".search-input");
        const searchBtn = document.querySelector(".search-button");
        const weatherIcon = document.querySelector(".weather-icon");
        const weatherDiv = document.querySelector(".weather");
        const errorDiv = document.querySelector(".error");

        // Function to fetch and display weather data
        async function checkWeather(city) {
            try {
                const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

                // Handle invalid city names (HTTP status 404)
                if (response.status == 404) {
                    errorDiv.style.display = "block";
                    weatherDiv.style.display = "none";
                } else {
                    const data = await response.json();

                    // Update HTML content with fetched data
                    document.querySelector(".city").innerHTML = data.name;
                    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
                    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
                    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

                    // Show the weather display and hide the error message
                    weatherDiv.style.display = "block";
                    errorDiv.style.display = "none";
                }
            } catch (error) {
                console.error("Error fetching weather data:", error);
                errorDiv.style.display = "block";
                weatherDiv.style.display = "none";
            }
        }

        // Event listener for the search button
        searchBtn.addEventListener("click", () => {
            checkWeather(searchBox.value);
        });

        // Event listener for the Enter key in the search box
        searchBox.addEventListener("keypress", (event) => {
            if (event.key === "Enter") {
                checkWeather(searchBox.value);
            }
        });
    