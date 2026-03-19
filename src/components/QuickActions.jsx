import React from 'react';
import { Navigation, MapPin, Clock, Sparkles } from 'lucide-react';

export const QuickActions = ({ onActionClick }) => {
  const actions = [
    { icon: Navigation, text: 'Plan a trip', action: 'Plan a weekend trip from Delhi to Agra with scenic stops' },
    { icon: MapPin, text: 'Find places', action: 'Show me unique places to visit between Mumbai and Pune' },
    { icon: Clock, text: 'Optimize route', action: 'What is the fastest route from Bangalore to Mysore avoiding tolls?' },
    { icon: Sparkles, text: 'Discover', action: 'Suggest hidden gems and local food spots from Jaipur to Udaipur' }
  ];

  return (
    <div className="px-4 pb-4">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-gray-600 mb-3 font-medium">Quick Actions</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={() => onActionClick(action.action)}
              className="flex flex-col items-center justify-center p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all duration-200 group"
            >
              <action.icon className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors mb-2" />
              <span className="text-xs font-medium text-gray-700 text-center">{action.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};