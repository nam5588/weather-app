const changeLocation = document.getElementById('change-location')
const card = document.getElementById('card')
const details = document.getElementById('details')
const weatherIcon = document.getElementById('weather-icon')
const overlay = document.getElementById('overlay')
const body = document.querySelector('body')
const text1 = document.getElementById('matn1')
const text2 = document.getElementById('matn2')


changeLocation.city.focus()

//loader

function loader(state) {
    if (state) {
        overlay.classList.remove('d-none')
    } else {
        overlay.classList.add('d-none')
    }
}

//update UI
const updateUI = (weather) => {
    console.log(weather)
    details.innerHTML = `
    <div id="details" class="text-uppercase">
        <h5 class="mb-3">${weather.name}, ${weather.sys.country}</h5>
        <p class="mb-3">${weather.weather[0].main}</p>
        <div class="display-4 mb-3">
          <span>${Math.round(weather.main.temp)}</span>
          <span>&deg;C</span>
        </div>
    </div>
    `
    if (card.classList.contains("d-none")) {
        card.classList.remove("d-none")
    }

    weatherIcon.src = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
    body.style.backgroundImage = `url(./image/${weather.weather[0].icon}.jpg)`
    body.style.backgroundRepeat = 'no-repeat'
    body.style.backgroundSize = '100%'

    text1.classList.add('text')
    text2.classList.add('text')
}

//getWeather
const getWeather = async (city) => {
    const data = await getData(city)
    return data
}

//getLocation
changeLocation.addEventListener('submit', (e) => {
    e.preventDefault()
    const cityName = changeLocation.city.value.trim()
    changeLocation.reset()
    getWeather(cityName).then((data) => updateUI(data))

})



