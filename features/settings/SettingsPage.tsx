import React from 'react';
import { Settings, Moon, Type, Shield, Bell } from 'lucide-react';

export const SettingsPage = () => {
  return (
    <div className="p-6 space-y-8 pb-24">
      <header>
        <h2 className="serif text-2xl font-bold">App Settings</h2>
        <p className="text-sm text-gray-500">Personalize your study experience.</p>
      </header>

      <div className="space-y-2">
        {[
          { icon: <Moon size={20} />, label: 'Dark Mode', val: 'System' },
          { icon: <Type size={20} />, label: 'Font Size', val: 'Medium' },
          { icon: <Bell size={20} />, label: 'Notifications', val: 'Daily' },
          { icon: <Shield size={20} />, label: 'Data Privacy', val: 'Encrypted' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-5 bg-white border border-gray-50 rounded-2xl">
            <div className="flex items-center gap-4 text-gray-600">
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            <span className="text-[10px] font-bold text-[#D4AF37] uppercase">{item.val}</span>
          </div>
        ))}
      </div>

      <div className="p-6 border border-gray-100 rounded-3xl text-center space-y-2">
        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Digital Edition</p>
        <p className="text-xs text-gray-500">Version 2.4.0 (Build 89)</p>
        <button className="text-[#D4AF37] text-xs font-bold mt-2">Check for Updates</button>
      </div>
    </div>
  );
};