import React from 'react';
import { useTranslation } from 'react-i18next';

interface QuickCitiesProps {
  onSelect: (city: string) => void;
}

const QuickCities: React.FC<QuickCitiesProps> = ({ onSelect }) => {
  const { t } = useTranslation();
  const cities = [
    { id: 'Baghdad', label: 'cities.baghdad' },
    { id: 'Dubai', label: 'cities.dubai' },
    { id: 'New York', label: 'cities.new_york' }
  ];
  const current = 'Baghdad'; 

  return (
    <div className="flex gap-2">
      {cities.map((city) => (
        <button
          key={city.id}
          onClick={() => onSelect(city.id)}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
            city.id === current 
            ? 'bg-[#e0f7fa] dark:bg-blue-500/20 text-blue-600 dark:text-blue-400' 
            : 'bg-white dark:bg-[#272c35] text-slate-500 border border-slate-100 dark:border-white/5'
          }`}
        >
          {t(city.label)}
        </button>
      ))}
    </div>
  );
};

export default QuickCities;
