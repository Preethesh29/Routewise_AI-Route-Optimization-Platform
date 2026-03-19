import React, { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { MapService } from '../services/MapService';

export const MapPanel = ({ mapData }) => {
    const mapContainerRef = useRef(null);
    const mapRef = useRef(null);

    useEffect(() => {
        if (!mapRef.current && mapContainerRef.current) {
            mapRef.current = MapService.initializeMap(mapContainerRef.current);
        }

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (mapRef.current && mapData) {
            if (mapData.coordinates) {
                MapService.addRoute(mapRef.current, mapData.coordinates);
            }
        }
    }, [mapData]);

    return (
        <div
            ref={mapContainerRef}
            id="map-container"
            className="flex-1 relative bg-gray-100 min-h-[400px]"
        >
            {mapData && (
                <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg z-10 max-w-sm">
                    <div className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                        <div>
                            <h4 className="font-semibold text-gray-900 text-sm">Route Details</h4>
                            <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                                <p>{mapData.distance || 'Distance calculated'}</p>
                                <p>{mapData.duration || 'Duration estimated'}</p>
                                <p>{mapData.places ? `${mapData.places} stops` : 'Stops identified'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};