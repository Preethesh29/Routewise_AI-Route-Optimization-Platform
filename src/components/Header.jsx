import React from 'react';
import { Navigation, TrendingUp, Clock, MapPin } from 'lucide-react';

const Header = ({ routeData }) => {
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Navigation className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Routewise</h1>
              <p className="text-sm text-gray-500">AI-Powered Route Optimization</p>
            </div>
          </div>
          {routeData && (
            <div className="hidden md:flex items-center space-x-6 text-sm">
              {routeData.distance && (
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">{routeData.distance}</span>
                </div>
              )}
              {routeData.duration && (
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span className="font-medium">{routeData.duration}</span>
                </div>
              )}
              {routeData.places && (
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <span className="font-medium">{routeData.places} places</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
