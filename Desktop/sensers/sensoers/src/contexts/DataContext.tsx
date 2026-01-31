import React, { createContext, useContext, useState } from 'react';
import { EnvironmentalData } from '../types';
import { fetchEnvironmentalData } from '../api/environmentalData';

interface DataContextType {
  data: EnvironmentalData | null;
  loading: boolean;
  error: string | null;
  fetchData: (city: string, language?: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<EnvironmentalData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (city: string, language: string = 'en') => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchEnvironmentalData(city, language);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch data');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DataContext.Provider value={{ data, loading, error, fetchData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
