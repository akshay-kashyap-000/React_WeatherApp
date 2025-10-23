import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city:"Muzaffarnagar",
        humidity: 26,
        temp: 30.25,
        tempMin: 30.25,
        tempMax: 30.25,
        feelsLike: 28.72,
        weather: "Clear Sky"
    })
    let updateInfo=(result)=>{
        setWeatherInfo(result)
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Akshay</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox Info={weatherInfo} />
        </div>
    )
}