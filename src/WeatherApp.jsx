import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo,setWeatherInfo]=useState({
        city: "Meerut",
        temp: 28.75,
        tempMin: 28.75,
        humidity: 90,
        feelsLike: 35.75,
        weather: "overcast clouds",
    });

    let updateInfo = (newInfo)=>{
setWeatherInfo(newInfo);
    }
    return(
    <div style={{textAlign:"center"}}>
        <h2>Weather App by Delta</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
    </div>)
}