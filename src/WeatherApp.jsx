import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css"; 

export default function WeatherApp(){ 
  let[weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelsLike:25.14,
    humidity:47,
    temp:26,
    tempMin:26.04,
    tempMax:26.04,
    weather:"haze",
  });
  let updateInfo = (newInfo)=>{
    setWeatherInfo(newInfo);
  };
  return(
    <div className="weatherApp">
      <h3>Weather-Pulse</h3> 
    <SearchBox updateInfo = {updateInfo}/>
     <InfoBox info={weatherInfo}/>
    </div>
  )
}