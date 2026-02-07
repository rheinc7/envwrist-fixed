
import { GoogleGenAI, Type } from "@google/genai";
import { WeatherData, AIInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWeatherInsights = async (data: WeatherData): Promise<AIInsight> => {
  const prompt = `Based on the following real-time weather data, provide a status summary, a brief poetic description, and a piece of lifestyle advice.
  Temperature: ${data.temperature}°C
  Humidity: ${data.humidity}%
  VOC Estimate: ${data.vocEstimate} ppb
  Air Quality: ${data.airQuality}
  Condition: ${data.weatherCode}
  Pressure: ${data.pressure} hPa
  
  Return the response as a JSON object with keys: "status", "description", "advice".`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            description: { type: Type.STRING },
            advice: { type: Type.STRING }
          },
          required: ["status", "description", "advice"]
        }
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Gemini Insight failed", error);
    return {
      status: "Analyzing...",
      description: "Atmospheric conditions are being processed by SkyCast AI.",
      advice: "Stay prepared for local micro-climate shifts."
    };
  }
};

export const getFAQAnswers = async (question: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Answer this weather app user question briefly: ${question}. Focus on weather science or how the SkyCast app works.`,
    });
    return response.text || "I couldn't generate an answer. Please try asking something else.";
  } catch (error) {
    return "I'm having trouble connecting to my knowledge base right now. Please try again later!";
  }
};
