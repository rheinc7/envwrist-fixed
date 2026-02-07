
import React from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit: string;
  icon: string;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, unit, icon, color }) => {
  return (
    <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform duration-300">
      <div className={`p-3 rounded-xl ${color} bg-opacity-20 text-xl`}>
        <i className={`${icon}`}></i>
      </div>
      <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">{label}</span>
      <div className="flex items-baseline space-x-1">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-gray-400 text-sm font-medium">{unit}</span>
      </div>
    </div>
  );
};

export default MetricCard;
