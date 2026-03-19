import mapboxgl from 'mapbox-gl';
import { CONFIG } from '../config/config';

export const MapService = {
    initializeMap(containerId) {
        mapboxgl.accessToken = CONFIG.MAPBOX_TOKEN;

        const map = new mapboxgl.Map({
            container: containerId,
            style: 'mapbox://styles/mapbox/streets-v12',
            center: CONFIG.DEFAULT_CENTER,
            zoom: CONFIG.DEFAULT_ZOOM
        });

        map.addControl(new mapboxgl.NavigationControl(), 'top-right');

        return map;
    },

    addRoute(map, coordinates) {
        if (!map) return;

        // Remove existing route if any
        if (map.getSource('route')) {
            map.removeLayer('route');
            map.removeSource('route');
        }

        map.addSource('route', {
            'type': 'geojson',
            'data': {
                'type': 'Feature',
                'properties': {},
                'geometry': {
                    'type': 'LineString',
                    'coordinates': coordinates
                }
            }
        });

        map.addLayer({
            'id': 'route',
            'type': 'line',
            'source': 'route',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#4F46E5', // Indigo-600
                'line-width': 4
            }
        });

        // Fit bounds to route
        const bounds = new mapboxgl.LngLatBounds();
        coordinates.forEach(coord => bounds.extend(coord));
        map.fitBounds(bounds, { padding: 50 });
    },

    addMarker(map, coordinate, title) {
        if (!map) return;

        new mapboxgl.Marker()
            .setLngLat(coordinate)
            .setPopup(new mapboxgl.Popup().setHTML(`<h3>${title}</h3>`))
            .addTo(map);
    },

    clearMap(map) {
        if (!map) return;
        // Implementation to clear markers would go here if we tracked them
        // For now we just clear the route
        if (map.getSource('route')) {
            map.removeLayer('route');
            map.removeSource('route');
        }
    },

    async getCoordinates(query) {
        try {
            const response = await fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${CONFIG.MAPBOX_TOKEN}&limit=1`
            );
            const data = await response.json();
            if (data.features && data.features.length > 0) {
                return data.features[0].center; // [lng, lat]
            }
            return null;
        } catch (error) {
            console.error('Geocoding error:', error);
            return null;
        }
    },

    async getRoute(startCoords, endCoords) {
        try {
            const response = await fetch(
                `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoords[0]},${startCoords[1]};${endCoords[0]},${endCoords[1]}?geometries=geojson&access_token=${CONFIG.MAPBOX_TOKEN}`
            );
            const data = await response.json();
            if (data.routes && data.routes.length > 0) {
                const route = data.routes[0];
                return {
                    coordinates: route.geometry.coordinates,
                    distance: (route.distance / 1000).toFixed(1) + ' km',
                    duration: Math.round(route.duration / 60) + ' mins'
                };
            }
            return null;
        } catch (error) {
            console.error('Routing error:', error);
            return null;
        }
    }
};