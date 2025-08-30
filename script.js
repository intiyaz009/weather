function Weather(){
    let city = document.getElementById('inp').value

    document.getElementsByTagName('input').value = ''

    fetch(`https://api.weatherapi.com/v1/current.json?key=412b492bf8de4497ae193119252801&q=${city}`)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data)
        document.getElementById('location').innerHTML=`${data.location.name}, ${data.location.region}, ${data.location.country}`
        document.getElementById('temp').innerHTML=`Temperature in C = ${data.current.temp_c}`
        document.getElementById('wind').innerHTML= `Windspeed = ${data.current.wind_kph}`
        document.getElementById('humi').innerHTML=  `Humidity = ${data.current.humidity}`
        document.getElementById('img').src=data.current.condition.icon
    })
    .catch(()=>{alert('please enter a location')})
}