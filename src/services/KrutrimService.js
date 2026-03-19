import { CONFIG } from '../config/config';
import { GeminiService } from './GeminiService';

export const KrutrimService = {
    async getDirections(origin, destination, mode = 'driving') {
        try {
            const response = await fetch(`${CONFIG.ROUTING_API_BASE_URL}/routing/v1/directions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': CONFIG.KRUTRIM_API_KEY
                },
                body: JSON.stringify({
                    origin,
                    destination,
                    mode,
                    alternatives: true,
                    steps: true
                })
            });

            if (!response.ok) {
                throw new Error(`Directions API failed: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Directions API Error:', error);
            throw error;
        }
    },

    async getOptimizedRoute(locations, source, destination) {
        try {
            const response = await fetch(`${CONFIG.ROUTING_API_BASE_URL}/routing/v1/routeOptimizer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': CONFIG.KRUTRIM_API_KEY
                },
                body: JSON.stringify({
                    locations,
                    source,
                    destination
                })
            });

            if (!response.ok) {
                throw new Error(`Route Optimizer API failed: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Route Optimizer API Error:', error);
            throw error;
        }
    },

    async searchPlaces(query) {
        try {
            const response = await fetch(`${CONFIG.ROUTING_API_BASE_URL}/places/v1/text-search`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': CONFIG.KRUTRIM_API_KEY
                },
                body: JSON.stringify({
                    query
                })
            });

            if (!response.ok) {
                throw new Error(`Places API failed: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Places API Error:', error);
            throw error;
        }
    },

    async optimizeRoute(userMessage, conversationHistory) {
        // Use Gemini for route optimization and query handling
        return await GeminiService.generateRouteResponse(userMessage, conversationHistory);
    },

    extractRouteData(aiResponse) {
        // Handle both 'routes' array formats shown in user prompt
        // If aiResponse is a string (chat message), try regex
        if (typeof aiResponse === 'string') {
            const distanceMatch = aiResponse.match(/(\d+)\s*(km|kilometers)/i);
            const durationMatch = aiResponse.match(/(\d+)\s*(hour|hr|min|minute)/i);
            const placesMatch = aiResponse.match(/(\d+)\s*(place|stop|location)/i);

            return {
                distance: distanceMatch ? `${distanceMatch[1]} km` : null,
                duration: durationMatch ? durationMatch[0] : null,
                places: placesMatch ? parseInt(placesMatch[1]) : null
            };
        }

        // If aiResponse is an object (API response), try parsing
        const route = aiResponse.routes?.[0];
        if (!route) return { distance: null, duration: null, places: 0 };

        const leg = route.legs?.[0];
        if (!leg) return { distance: null, duration: null, places: 0 };

        return {
            distance: leg.readable_distance || `${(leg.distance / 1000).toFixed(1)} km`,
            duration: leg.readable_duration || `${Math.round(leg.duration / 60)} mins`,
            places: route.waypoint_order?.length || 0,
            coordinates: route.overview_polyline // Mapbox might need decoding, or we use steps
        };
    }
};