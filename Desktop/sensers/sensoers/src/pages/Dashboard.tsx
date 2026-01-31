import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../contexts/SettingsContext';
import { useData } from '../contexts/DataContext';
import CitySearch from '../components/dashboard/CitySearch';
import QuickCities from '../components/dashboard/QuickCities';
import MetricCard from '../components/dashboard/MetricCard';
import { Sun, Wind, Thermometer, Droplets, ArrowLeft, Zap, Eye } from 'lucide-react';
import { getAQICategory, getUVLevel } from '../domain/riskCalculation';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useSettings();
  const { data, loading, error, fetchData } = useData();
  const [selectedCity, setSelectedCity] = useState<string>('Baghdad');
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchData(selectedCity, language);
  }, [selectedCity, language]);

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setShowDetails(false);
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 w-full max-w-2xl mx-auto px-4">
        <div className="w-full bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-2xl p-8 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white">X</div>
            <p className="text-red-600 dark:text-red-400 font-bold">Air Quality: Failed to fetch air quality data</p>
          </div>
          <button 
            onClick={() => fetchData(selectedCity)}
            className="text-red-500 font-bold hover:underline w-fit"
          >
            Retry
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
           <MetricCard
              title="Weather"
              value="12"
              unit="°"
              subtitle="clear sky"
              icon={Thermometer}
              type="summary"
              badge={true}
           />
           <MetricCard
              title="UV Index"
              value="UV 0.4"
              subtitle="Low"
              info="uv.advice.low"
              icon={Sun}
              type="summary"
           />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-10 w-full max-w-5xl mx-auto px-4">
      <AnimatePresence mode="wait">
        {!showDetails ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="w-full max-w-xl mx-auto mb-10">
              <CitySearch onSearch={handleCitySelect} currentCity={selectedCity} />
              
              <div className="flex flex-col items-start mt-6">
                <span className="text-slate-400 text-sm font-bold mb-4">Quick Cities</span>
                <div className="flex gap-2">
                   <QuickCities onSelect={handleCitySelect} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <MetricCard
                title={t('dashboard.weather')}
                value={data?.weather.temp || '12'}
                unit="°"
                subtitle={data ? t(data.weather.condition) : 'clear sky'}
                icon={Thermometer}
                type="summary"
                onClick={() => setShowDetails(true)}
              />

              <MetricCard
                title={t('dashboard.air_quality')}
                value={data ? `AQI ${data.airQuality.aqi}` : 'AQI 95'}
                subtitle={data ? t(`dashboard.aqi_${getAQICategory(data.airQuality.aqi).toLowerCase().replace(/ /g, '_')}`) : 'Moderate'}
                icon={Wind}
                type="summary"
                onClick={() => setShowDetails(true)}
              />

              <MetricCard
                title={t('dashboard.uv_index')}
                value={data ? `UV ${data.uv.uvIndex.toFixed(1)}` : 'UV 0.2'}
                subtitle={data ? t(`dashboard.uv_${getUVLevel(data.uv.uvIndex)}`) : 'Low'}
                icon={Sun}
                type="summary"
                onClick={() => setShowDetails(true)}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-col w-full"
          >
            <div className="flex flex-col gap-1 mb-10">
              <button 
                onClick={() => setShowDetails(false)}
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-4xl font-bold mt-4">{data?.weather.cityName.toLowerCase() || 'baghdad'}</h2>
              <p className="text-slate-500 font-medium tracking-wide">
                {data ? t(`dashboard.aqi_${getAQICategory(data.airQuality.aqi).toLowerCase().replace(/ /g, '_')}`) : 'Moderate'}
              </p>
            </div>

            <div className="flex justify-center mb-16">
               <div className="relative w-64 h-64 flex items-center justify-center rounded-full border-[1.5px] border-blue-100 aqi-circle-shadow bg-white dark:bg-transparent">
                  <div className="text-center">
                     <div className="text-7xl font-bold text-slate-800 dark:text-white">{data?.airQuality.aqi || 95}</div>
                     <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">AQI</div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <MetricCard
                title={t('dashboard.temp')}
                value={data?.weather.temp || "15"}
                unit="°"
                icon={Thermometer}
                iconColor="text-red-400"
                type="detail-item"
              />
              <MetricCard
                title={t('dashboard.feels_like')}
                value={data?.weather.feelsLike || "15"}
                unit="°"
                icon={Zap}
                iconColor="text-orange-400"
                type="detail-item"
              />
              <MetricCard
                title={t('dashboard.humidity')}
                value={data?.weather.humidity || "94"}
                unit="%"
                icon={Droplets}
                iconColor="text-cyan-400"
                type="detail-item"
              />
              <MetricCard
                title={t('dashboard.uv_index')}
                value={data?.uv.uvIndex.toFixed(1) || "0.2"}
                icon={Sun}
                iconColor="text-yellow-400"
                type="detail-item"
              />
              <MetricCard
                title={t('dashboard.pm25')}
                value={data?.airQuality.pm25 || "95.0"}
                unit="μg/m³"
                icon={Wind}
                iconColor="text-blue-400"
                type="detail-item"
              />
              <MetricCard
                title={t('dashboard.pm10')}
                value={data?.airQuality.pm10 || "N/A"}
                icon={Wind}
                iconColor="text-indigo-400"
                type="detail-item"
              />
              <MetricCard
                title={t('details.ozone')}
                value="280.50"
                unit="DU"
                icon={Eye}
                iconColor="text-purple-400"
                type="detail-item"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {loading && (
        <div className="fixed inset-0 bg-white/60 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100]">
           <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
