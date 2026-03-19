import { CONFIG } from '../config/config';
import { MapService } from './MapService';

export const GeminiService = {
    async analyzeQuery(userQuery, conversationHistory) {
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': CONFIG.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are an AI assistant for a navigation app called Routewise.
                            Analyze the user's query and return a JSON object with the following structure:
                            {
                                "type": "route" | "search" | "chat",
                                "origin": "string (optional, inferred from context or query)",
                                "destination": "string (optional, inferred from context or query)",
                                "waypoints": ["string"] (optional),
                                "searchQuery": "string (for search type)",
                                "chatResponse": "string (for chat type)"
                            }
                            
                            User Query: "${userQuery}"
                            
                            Context: ${JSON.stringify(conversationHistory)}
                            
                            Return ONLY the JSON object.`
                        }]
                    }]
                })
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(`Gemini API failed with status ${response.status}: ${errorBody}`);
            }

            const data = await response.json();
            const text = data.candidates[0].content.parts[0].text;

            // Extract JSON from markdown code block if present
            const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
            const jsonString = jsonMatch ? jsonMatch[1] : text;

            return JSON.parse(jsonString);
        } catch (error) {
            console.error('Gemini API Error:', error);
            // Fallback to chat if analysis fails - include error for debugging
            return {
                type: 'chat',
                chatResponse: `I'm having trouble connecting to my brain (Gemini API). Error details: ${error.message}`
            };
        }
    },

    async generateRouteResponse(userQuery, conversationHistory) {
        try {
            // 1. Analyze the query to get structured data
            const analysis = await this.analyzeQuery(userQuery, conversationHistory);

            let realRouteData = null;
            let routeContext = "";

            // 2. If it's a route request, try to get real data from Mapbox
            if (analysis.type === 'route' && analysis.origin && analysis.destination) {
                try {
                    const originCoords = await MapService.getCoordinates(analysis.origin);
                    const destCoords = await MapService.getCoordinates(analysis.destination);

                    if (originCoords && destCoords) {
                        const route = await MapService.getRoute(originCoords, destCoords);
                        if (route) {
                            realRouteData = route;
                            routeContext = `
                            REAL ROUTE DATA (Use this for your response):
                            - Distance: ${route.distance}
                            - Duration: ${route.duration}
                            - Origin: ${analysis.origin}
                            - Destination: ${analysis.destination}
                            `;
                        }
                    }
                } catch (mapError) {
                    console.error('Map service error:', mapError);
                }
            }

            // 3. Generate the conversational response using Gemini
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': CONFIG.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are Routewise, an AI route optimization assistant.

User Query: "${userQuery}"

${routeContext}

Analyze this query and provide a helpful response. 
If I provided REAL ROUTE DATA above, you MUST use those exact numbers for distance and duration.
If no real route data is provided, but it looks like a route request, estimate reasonable values but mention they are estimates.

1. Identify the origin and destination
2. Provide distance and duration
3. Suggest 2-3 interesting stops or waypoints along the route
4. Give travel tips if relevant

Format your response naturally and conversationally. Include emojis where appropriate.

Example format for route queries:
"I've found the best route for you! 🚗

Route Details:
- Distance: [Value]
- Duration: [Value]
- Suggested Stops: 2

Recommended Waypoints:
1. [Place Name]: [Brief description]
2. [Place Name]: [Brief description]

Traffic is [condition]. Have a great trip!"

For non-routing queries, provide helpful travel advice or information.`
                        }]
                    }]
                })
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(`Gemini API failed with status ${response.status}: ${errorBody}`);
            }

            const data = await response.json();
            const messageContent = data.candidates[0].content.parts[0].text;

            // 4. Return the combined result
            return {
                success: true,
                message: messageContent,
                coordinates: realRouteData ? realRouteData.coordinates : null,
                routeData: realRouteData ? {
                    distance: realRouteData.distance,
                    duration: realRouteData.duration,
                    places: 0 // We could parse this from the message if needed
                } : null
            };

        } catch (error) {
            console.error('Gemini Route Generation Error:', error);
            return {
                success: false,
                message: `I encountered an error: ${error.message}. Please try again.`
            };
        }
    }
};
