import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

interface CitySearchProps {
  onSearch: (city: string) => void;
  currentCity?: string;
}

const CitySearch: React.FC<CitySearchProps> = ({ onSearch, currentCity }) => {
  const [query, setQuery] = useState(currentCity || '');

  useEffect(() => {
    if (currentCity) {
      setQuery(currentCity);
    }
  }, [currentCity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-blue-400" />
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city..."
        className="w-full h-12 pl-12 pr-4 bg-white dark:bg-[#272c35] border border-blue-200 dark:border-white/10 rounded-xl text-slate-800 dark:text-white font-medium outline-none shadow-sm focus:border-blue-400"
      />
    </form>
  );
};

export default CitySearch;
