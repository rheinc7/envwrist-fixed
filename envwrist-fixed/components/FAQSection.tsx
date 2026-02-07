
import React, { useState } from 'react';
import { getFAQAnswers } from '../services/geminiService';

const FAQSection: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const predefinedFAQs = [
    { q: "What is VOC?", a: "VOC stands for Volatile Organic Compounds, which are gases emitted from certain solids or liquids. Measuring them helps estimate indoor and outdoor air quality." },
    { q: "How is altitude calculated?", a: "Altitude is calculated using GPS data or barometric pressure sensors relative to sea level." },
    { q: "Is 'Good Status' reliable?", a: "Yes, it's based on the US Air Quality Index (AQI) standards, aggregating pollutants like ozone, nitrogen dioxide, and particulate matter." }
  ];

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    const res = await getFAQAnswers(question);
    setAnswer(res);
    setLoading(false);
  };

  return (
    <div className="mt-12 w-full max-w-4xl mx-auto pb-20">
      <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
        Frequently Asked Questions
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {predefinedFAQs.map((faq, i) => (
          <div key={i} className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-blue-300 mb-2">{faq.q}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-4">Ask our AI Meteorologist</h3>
        <form onSubmit={handleAsk} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., Why does humidity feel hotter?"
            className="flex-1 bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold py-3 px-8 rounded-xl transition-all"
          >
            {loading ? "Thinking..." : "Ask"}
          </button>
        </form>
        {answer && (
          <div className="mt-6 p-4 bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-20 rounded-xl">
            <p className="text-gray-200 text-sm leading-relaxed">{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQSection;
