const KEY = '96b947a45d33d7dc1c49af3203966408'
// XXX
// const KEY = '649bc90a6b6ff140fa46977ad79a9cd9'

//https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=96b947a45d33d7dc1c49af3203966408
// XXX
//https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=649bc90a6b6ff140fa46977ad79a9cd9

//request getData

const getData = async (city) => {
    const base = 'https://api.openweathermap.org/data/2.5/weather'
    const query = `?q=${city}&units=metric&appid=${KEY}`
    loader(true)
    const request = await fetch(base + query)
    const data = await request.json()
    loader(false)
    return data
}