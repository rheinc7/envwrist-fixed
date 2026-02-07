import React, { useState, useEffect, useCallback } from 'react';
import { fetchWeather, getWeatherType } from './services/weatherService';
import { getWeatherInsights } from './services/geminiService';
import { WeatherData, AIInsight } from './types';
import { SunAnimation, CloudAnimation, RainAnimation, ThunderAnimation, FogAnimation } from './components/WeatherAnimations';
import MetricCard from './components/MetricCard';
import FAQSection from './components/FAQSection';

const App: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (lat: number, lon: number) => {
    try {
      setLoading(true);
      const data = await fetchWeather(lat, lon);
      setWeather(data);
      
      const aiResponse = await getWeatherInsights(data);
      setInsight(aiResponse);
      setLoading(false);
    } catch (err) {
      setError("Failed to detect location or fetch weather data. Please ensure location access is granted.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadData(pos.coords.latitude, pos.coords.longitude),
        () => {
          loadData(51.5074, -0.1278); // Default London if rejected
        }
      );
    } else {
      loadData(51.5074, -0.1278);
    }
  }, [loadData]);

  const renderAnimation = () => {
    if (!weather) return null;
    const type = getWeatherType(weather.weatherCode);
    switch (type) {
      case "Sunny": return <SunAnimation />;
      case "Rainy": return <RainAnimation />;
      case "Thunderstorm": return <ThunderAnimation />;
      case "Foggy": return <FogAnimation />;
      case "Cloudy":
      default: return <CloudAnimation />;
    }
  };

  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes("good") || status.toLowerCase().includes("optimal")) return "text-green-400";
    if (status.toLowerCase().includes("poor") || status.toLowerCase().includes("unhealthy")) return "text-red-400";
    return "text-yellow-400";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white p-6">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-lg font-medium animate-pulse">Connecting to EnvWrist sensors...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[150px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-900 rounded-full blur-[150px] opacity-20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <i className="fas fa-microchip text-xl"></i>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Env<span className="text-blue-500">Wrist</span></h1>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="p-3 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-full transition-all border border-white border-opacity-10"
          >
            <i className="fas fa-rotate"></i>
          </button>
        </header>

        {error ? (
          <div className="glass-card p-6 rounded-2xl text-center max-w-lg mx-auto">
            <i className="fas fa-triangle-exclamation text-yellow-500 text-3xl mb-4"></i>
            <p className="text-gray-300">{error}</p>
          </div>
        ) : weather && (
          <main className="max-w-6xl mx-auto space-y-12">
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <h2 className="text-gray-400 font-medium mb-2 flex items-center">
                  <i className="fas fa-location-dot mr-2 text-blue-500"></i>
                  {weather.locationName}
                </h2>
                <div className="flex items-center space-x-6 mb-6">
                  <span className="text-8xl md:text-9xl font-extrabold tracking-tighter">
                    {Math.round(weather.temperature)}°
                  </span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-gray-300">{getWeatherType(weather.weatherCode)}</span>
                    <span className="text-lg text-gray-500">Real-time telemetry active</span>
                  </div>
                </div>
                
                {insight && (
                  <div className="glass-card p-6 rounded-3xl w-full border-l-4 border-l-blue-500">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white bg-opacity-10 ${getStatusColor(insight.status)}`}>
                        {insight.status}
                      </span>
                      <i className="fas fa-brain text-blue-400"></i>
                    </div>
                    <p className="text-xl font-medium mb-3 italic">"{insight.description}"</p>
                    <div className="flex items-start space-x-3 text-sm text-gray-400">
                      <i className="fas fa-shield-halved text-blue-500 mt-1"></i>
                      <p>{insight.advice}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center items-center">
                {renderAnimation()}
              </div>
            </section>

            <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              <MetricCard label="Pressure" value={Math.round(weather.pressure)} unit="hPa" icon="fas fa-gauge" color="text-blue-500" />
              <MetricCard label="Altitude" value={weather.altitude} unit="m" icon="fas fa-mountain" color="text-emerald-500" />
              <MetricCard label="Humidity" value={weather.humidity} unit="%" icon="fas fa-droplet" color="text-cyan-500" />
              <MetricCard label="VOC" value={weather.vocEstimate} unit="ppb" icon="fas fa-wind" color="text-purple-500" />
              <MetricCard label="Wind" value={weather.windSpeed} unit="km/h" icon="fas fa-wind" color="text-slate-400" />
              <MetricCard label="Air Status" value={weather.airQuality} unit="" icon="fas fa-leaf" color="text-green-500" />
            </section>

            <FAQSection />
          </main>
        )}

        <footer className="mt-20 text-center text-gray-600 text-sm pb-10 border-t border-white/5 pt-8">
          <p className="font-bold text-gray-500 mb-1">EnvWrist v1.0.6</p>
          <p>Autonomous Planetary Observation System</p>
        </footer>
      </div>
    </div>
  );
};

export default App;