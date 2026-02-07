
import { WeatherData } from '../types';

export const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  // Sanitize coordinates
  const latitude = lat.toFixed(4);
  const longitude = lon.toFixed(4);

  // Corrected URLs: Removed invalid &elevation=true and simplified air quality params
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,pressure_msl,surface_pressure,wind_speed_10m`;
  const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=european_aqi,us_aqi,pm10,pm2_5`;

  try {
    const [wRes, aRes] = await Promise.all([fetch(weatherUrl), fetch(airQualityUrl)]);
    
    if (!wRes.ok) {
      const errorText = await wRes.text();
      console.error("Forecast API Error:", errorText);
      throw new Error(`Weather Forecast API returned status ${wRes.status}`);
    }
    
    if (!aRes.ok) {
      const errorText = await aRes.text();
      console.error("Air Quality API Error:", errorText);
      throw new Error(`Air Quality API returned status ${aRes.status}`);
    }

    const weather = await wRes.json();
    const airQuality = await aRes.json();

    if (!weather.current) {
      throw new Error("Weather current data is missing in API response");
    }

    // Defensive handling for air quality data
    const currentAQ = airQuality.current || {};
    // Use PM10 as a proxy for dust if dust is not explicitly available
    const dustProxy = currentAQ.pm10 ?? currentAQ.dust ?? 10;
    const usAqi = currentAQ.us_aqi ?? 50;
    
    // Mocking VOC for demo purposes as standard free APIs rarely provide raw VOC
    const vocEstimate = Math.round(dustProxy * 1.5 + (Math.random() * 5));

    return {
      temperature: weather.current.temperature_2m ?? 0,
      humidity: weather.current.relative_humidity_2m ?? 0,
      pressure: weather.current.pressure_msl ?? 1013,
      windSpeed: weather.current.wind_speed_10m ?? 0,
      weatherCode: weather.current.weather_code ?? 0,
      altitude: Math.round(weather.elevation || 0),
      vocEstimate: vocEstimate,
      airQuality: usAqi <= 50 ? "Good" : (usAqi <= 100 ? "Moderate" : "Poor"),
      locationName: "Current Location",
      isDay: weather.current.is_day === 1
    };
  } catch (error) {
    console.error("Weather fetch failed:", error);
    throw error;
  }
};

export const getWeatherType = (code: number): string => {
  if (code === 0) return "Sunny";
  if (code >= 1 && code <= 3) return "Cloudy";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  if (code >= 80 && code <= 82) return "Rainy";
  if (code >= 95) return "Thunderstorm";
  return "Cloudy";
};
