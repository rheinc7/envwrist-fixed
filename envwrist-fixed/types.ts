
export interface WeatherData {
  temperature: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  weatherCode: number;
  altitude: number;
  vocEstimate: number;
  airQuality: string;
  locationName: string;
  isDay: boolean;
}

export interface AIInsight {
  status: string;
  description: string;
  advice: string;
}

export enum WeatherType {
  Sunny = "Sunny",
  Cloudy = "Cloudy",
  Rainy = "Rainy",
  Snowy = "Snowy",
  Thunderstorm = "Thunderstorm",
  Foggy = "Foggy"
}
