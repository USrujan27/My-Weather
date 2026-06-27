let cityinput = document.getElementById("cityinput");
let searchbtn = document.getElementById("searchbtn");

let city = document.getElementById("city");
let temperature = document.getElementById("temperature");
let humidity = document.getElementById("humidity");

const API_KEY = "YOUR_API_KEY";

searchbtn.addEventListener("click", searchweather);

cityinput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchbtn.click();
    }
})

async function searchweather() {
    if (cityinput.value === "") {
        alert("enter something man");
        return;
    }

    try {
        let inputcity = cityinput.value;
        searchbtn.disabled = true;
        city.textContent = inputcity;
        temperature.textContent = "Searching...";
        humidity.textContent = "Searching...";

        let url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${inputcity}`;

        let response = await fetch(url);
        let data = await response.json();
        if (data.error) {
            city.textContent = "city not found";
            temperature.textContent = "--";
            humidity.textContent = "--";
            return;
        }
        city.textContent = data.location.name;
        temperature.textContent = data.current.temp_c + "°C";
        humidity.textContent = data.current.humidity + "%";
       
    } catch (error) {
        city.textContent = "NO INTERNET";
        temperature.textContent = "--";
        humidity.textContent = "--";
        console.error(error);
    }
    finally {
    cityinput.value = "";
    cityinput.focus();
    searchbtn.disabled = false;
}
}

