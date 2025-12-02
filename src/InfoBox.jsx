import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography'; 
import "./InfoBox.css"; 
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
export default function InfoBox({info}){  
  const INIT_URL = "https://images.unsplash.com/photo-1641970304222-b2b332808a4b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600";
  const HOT_URL = "https://media.istockphoto.com/id/988274822/photo/young-mother-and-child-with-heatstroke.webp?a=1&b=1&s=612x612&w=0&k=20&c=lV2-InazovodD1cGXyR3grvNPCO0rHm7z1KQvr6rLcc=";
  const COLD_URL = "https://images.unsplash.com/photo-1603219596236-b9cab50d8c1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAINY_URL = "https://images.unsplash.com/photo-1626124902047-f3db8b02f740?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnklMjBkYXl8ZW58MHx8MHx8fDA%3D";
  return(
    <div className="InfoBox">
     
      <div className="cardContainer">
      <Card sx={{ maxWidth: 345, margin: "0 auto" }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity>80 
          ?RAINY_URL 
          : info.temp>15 
          ? HOT_URL 
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
            info.humidity>80 
            ? <ThunderstormIcon/>
            : info.temp>15 
            ? <SunnyIcon/> 
            : < AcUnitIcon/>
          }
        </Typography>
        <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
          <p>Temperature: {info.temp}&deg;C</p>
          <p>Humidity: {info.humidity}</p>
          <p>Min Temp:  {info.tempMin}&deg;C</p>
          <p>Max Temp:  {info.tempMax}&deg;C</p>
          <p>The Weather can be Described as <b>{info.weather}</b> and Feels like:  {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
      
    </Card> 
    </div>
    </div>
  )
}