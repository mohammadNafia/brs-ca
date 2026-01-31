import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, Info, Cpu, Database, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Educational: React.FC = () => {
  const { t } = useTranslation();

  const sections = [
    {
      title: 'How it Works',
      content: 'Our app collects real-time environmental data from various public APIs and processes it using industry-standard algorithms to provide you with actionable health insights.',
      icon: Activity,
      color: 'text-blue-400'
    },
    {
      title: 'Smart Sensors',
      content: 'We use virtual sensors integrated with global monitors (SDS011 for PM2.5, DHT22 for Humidity) to ensure high-accuracy local readings.',
      icon: Cpu,
      color: 'text-purple-400'
    },
    {
      title: 'Data Sources',
      content: 'Data is aggregated from Open-Meteo, World Air Quality Index, and local environmental stations to provide a comprehensive health overview.',
      icon: Database,
      color: 'text-green-400'
    },
    {
      title: 'Health Guidelines',
      content: 'Our risk levels are based on WHO (World Health Organization) and EPA (Environmental Protection Agency) standards for air quality and UV exposure.',
      icon: ShieldCheck,
      color: 'text-red-400'
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center text-center gap-4 mb-4 pt-4">
        <div className="w-16 h-16 rounded-[24px] bg-brand/20 flex items-center justify-center">
            <Info className="w-8 h-8 text-brand" />
        </div>
        <div>
            <h1 className="text-4xl font-black text-white">{t('nav.education')}</h1>
            <p className="text-gray-400 mt-2 font-medium max-w-xs mx-auto">Learn about the sensors and data powering your health assistant.</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass rounded-[32px] p-6 border-l-4 border-l-brand"
            style={{ borderLeftColor: section.color.includes('blue') ? '#3b82f6' : (section.color.includes('purple') ? '#a855f7' : (section.color.includes('green') ? '#22c55e' : '#ef4444')) }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-2 rounded-xl bg-white/5 ${section.color}`}>
                <section.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{section.title}</h3>
            </div>
            <p className="text-gray-400 leading-relaxed font-medium">
              {section.content}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-[32px] p-8 mt-4 bg-gradient-to-br from-brand/20 to-transparent border border-brand/20">
         <h3 className="text-2xl font-black text-white mb-4">Stay Safe!</h3>
         <p className="text-gray-300 font-medium opacity-90">Always consult with a medical professional for health advice. These readings are for informational purposes only.</p>
      </div>
    </div>
  );
};

export default Educational;
