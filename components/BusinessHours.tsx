
import React from 'react';
import { BusinessHours as IBusinessHours } from '../types';

interface Props {
  hours: { [key: string]: IBusinessHours };
  onChange: (day: string, field: keyof IBusinessHours, value: any) => void;
}

const days = [
  { id: 'segunda', label: 'Segunda-feira' },
  { id: 'terca', label: 'Terça-feira' },
  { id: 'quarta', label: 'Quarta-feira' },
  { id: 'quinta', label: 'Quinta-feira' },
  { id: 'sexta', label: 'Sexta-feira' },
  { id: 'sabado', label: 'Sábado' },
  { id: 'domingo', label: 'Domingo' },
];

export const BusinessHoursSelector: React.FC<Props> = ({ hours, onChange }) => {
  return (
    <div className="space-y-4">
      {days.map((day) => (
        <div key={day.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-black border border-neutral-800 rounded-xl gap-4 min-h-[72px]">
          <div className="flex items-center gap-3 min-w-[140px] shrink-0">
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={hours[day.id].isOpen}
                onChange={(e) => onChange(day.id, 'isOpen', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
            <div className="flex items-center gap-2">
              <span className="text-neutral-200 font-medium whitespace-nowrap text-sm">{day.label}</span>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2">
            {hours[day.id].isOpen ? (
              <div className="flex items-center gap-2 animate-in fade-in zoom-in-95 duration-300">
                <input 
                  type="time" 
                  value={hours[day.id].open}
                  onChange={(e) => onChange(day.id, 'open', e.target.value)}
                  className="bg-black border border-neutral-800 text-white text-xs sm:text-sm rounded-lg p-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none"
                />
                <span className="text-neutral-500 font-bold px-0.5">›</span>
                <input 
                  type="time" 
                  value={hours[day.id].close}
                  onChange={(e) => onChange(day.id, 'close', e.target.value)}
                  className="bg-black border border-neutral-800 text-white text-xs sm:text-sm rounded-lg p-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none"
                />
              </div>
            ) : (
              <span className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.2em] italic bg-black px-4 py-1.5 rounded-lg border border-neutral-800 whitespace-nowrap animate-in fade-in slide-in-from-right-2">
                FECHADO
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
