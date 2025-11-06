const searchInput = document.querySelector(".search input");

searchInput.addEventListener("input", () => {
    let city = searchInput.value.trim() || "Cairo"
    getWeather(city);
});

getWeather("Cairo");

async function getWeather(city) {
    var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=552e7e9d7b5148cba00155304241907&q=${city}&days=3`);
    var weatherList = await res.json();
    console.log(weatherList);
    displayWeather(weatherList);
}


function displayWeather(weatherList) {

    // (((day 1)))

    document.querySelector("#city").innerHTML = weatherList.location.name
    document.querySelector("#temp_c").innerHTML = `${weatherList.current.temp_c}<sup>o</sup>C`
    document.querySelector("#weatherStatus").innerHTML = weatherList.current.condition.text
    document.querySelector("#precip_mm").innerHTML = `<img src="./images/icon-umberella.png" alt=""> ${weatherList.current.precip_mm}%`
    document.querySelector("#wind_kph").innerHTML = `<img src="./images/icon-wind.png" alt=""> ${weatherList.current.wind_kph}km/h`
    document.querySelector("#wind_dir").innerHTML = `<img src="./images/icon-compass.png" alt=""> ${weatherList.current.wind_dir}`
    document.querySelector("#weatherIcon").src = "https:" + weatherList.current.condition.icon;

    // convert localtime to date
    const date = new Date(weatherList.location.localtime);
    // console.log(date)
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];

    const dayName = days[date.getDay()];
    const dayNumber = date.getDate();
    const monthName = months[date.getMonth()];

    document.querySelector("#day").innerHTML = dayName;
    document.querySelector("#date").innerHTML = `${dayNumber} ${monthName}`;


    //((((day 2))))

    const date2 = new Date(weatherList.forecast.forecastday[1].date);
    const dayName2 = days[date2.getDay()];
    document.querySelector("#day2").innerHTML = dayName2;

    document.querySelector("#maxtemp_c2").innerHTML = `${weatherList.forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>C`
    document.querySelector("#mintemp_c2").innerHTML = `${weatherList.forecast.forecastday[1].day.mintemp_c}<sup>o</sup>C`
    document.querySelector("#weatherStatus2").innerHTML = weatherList.forecast.forecastday[1].day.condition.text
    document.querySelector("#weatherIcon2").src = "https:" + weatherList.forecast.forecastday[1].day.condition.icon


    //((((day 3))))

    const date3 = new Date(weatherList.forecast.forecastday[2].date);
    const dayName3 = days[date3.getDay()];
    document.querySelector("#day3").innerHTML = dayName3;

    document.querySelector("#maxtemp_c3").innerHTML = `${weatherList.forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>C`
    document.querySelector("#mintemp_c3").innerHTML = `${weatherList.forecast.forecastday[2].day.mintemp_c}<sup>o</sup>C`
    document.querySelector("#weatherStatus3").innerHTML = weatherList.forecast.forecastday[2].day.condition.text
    document.querySelector("#weatherIcon3").src = "https:" + weatherList.forecast.forecastday[2].day.condition.icon



}



