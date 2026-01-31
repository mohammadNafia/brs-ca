import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  info?: string;
  icon: LucideIcon;
  iconColor?: string;
  type: 'summary' | 'detail-item';
  onClick?: () => void;
  badge?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, value, unit, subtitle, info, icon: Icon, iconColor, type, onClick, badge 
}) => {
  if (type === 'detail-item') {
    return (
      <div className="flex flex-col items-center justify-center p-4 rounded-xl gap-1 bg-[#e0f7fa] dark:bg-[#38bdf81a] h-28 text-center">
        <Icon className={`w-5 h-5 mb-1 ${iconColor || 'text-red-400'}`} />
        <span className="text-[10px] text-slate-500 font-medium">{title}</span>
        <div className="flex items-baseline gap-0.5">
          <span className="text-lg font-bold text-slate-800 dark:text-white">{value}</span>
          {unit && <span className="text-xs font-medium text-slate-500">{unit}</span>}
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={onClick}
      className="p-8 rounded-3xl bg-[#e0f7fa] dark:bg-[#272c35] flex flex-col gap-6 cursor-pointer relative overflow-hidden group transition-all active:scale-[0.98]"
    >
      {badge && (
        <div className="absolute top-6 right-8 w-4 h-4 bg-orange-500 rounded-full" />
      )}
      {!badge && (
         <Icon className="absolute top-6 right-8 w-8 h-8 opacity-10 text-slate-400" />
      )}
      
      <h3 className="text-xl font-bold opacity-80">{title}</h3>
      
      <div className="mt-2">
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-bold">{value}{unit}</span>
        </div>
        <div className="mt-2 flex flex-col">
          {subtitle && <p className="text-slate-500 font-medium">{subtitle}</p>}
          {info && <p className="text-slate-400 text-xs mt-1">{info}</p>}
          {title === 'Weather' && <p className="text-slate-400 text-[10px] mt-1">Feels Like: 10°</p>}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
