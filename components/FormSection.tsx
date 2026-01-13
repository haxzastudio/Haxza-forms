
import React, { ReactNode } from 'react';

interface FormSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  description?: string;
}

export const FormSection: React.FC<FormSectionProps> = ({ title, icon, children, description }) => {
  return (
    <div className="bg-black border border-neutral-800 rounded-3xl p-6 md:p-8 hover:border-emerald-500/30 transition-all duration-500 group relative">
      <div className="flex items-center gap-5 mb-8">
        <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500/20 transition-all shadow-lg shadow-emerald-500/5">
          {icon}
        </div>
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase italic leading-none">{title}</h2>
          {description && <p className="text-sm text-neutral-500 mt-1 font-medium">{description}</p>}
        </div>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};
