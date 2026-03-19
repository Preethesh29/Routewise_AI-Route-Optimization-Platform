import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Message from './components/Message';
import { LoadingIndicator } from './components/LoadingIndicator';
import { QuickActions } from './components/QuickActions';
import { ChatInput } from './components/ChatInput';
import { MapPanel } from './components/MapPanel';
import { KrutrimService } from './services/KrutrimService';

const App = () => {
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: 'Welcome to Routewise! 🗺️ I can help you optimize routes, discover unique places, and plan your journey efficiently. Where would you like to go today?',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [routeData, setRouteData] = useState(null);
    const [mapData, setMapData] = useState(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = {
            role: 'user',
            content: input,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const conversationHistory = messages.map(msg => ({
            role: msg.role,
            content: msg.content
        }));

        const response = await KrutrimService.optimizeRoute(input, conversationHistory);

        if (response.success) {
            const extractedData = KrutrimService.extractRouteData(response.message);

            // Update route data if we extracted any info
            if (extractedData.distance || extractedData.duration || extractedData.places) {
                setRouteData(extractedData);
            }

            // Update map data if we have coordinates from the service (mock or real)
            if (response.coordinates) {
                setMapData({
                    ...extractedData,
                    coordinates: response.coordinates
                });
            } else if (extractedData.distance) {
                // Fallback if we just have text data but no coordinates yet
                setMapData(extractedData);
            }
        }

        const assistantMessage = {
            role: 'assistant',
            content: response.message,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);
        setIsLoading(false);
    };

    const handleQuickAction = (actionText) => {
        setInput(actionText);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <Header routeData={routeData} />
            <div className="flex-1 overflow-hidden flex">
                <div className="flex-1 flex flex-col">
                    <div className="flex-1 overflow-y-auto px-4 py-6">
                        <div className="max-w-4xl mx-auto space-y-6">
                            {messages.map((message, index) => (
                                <Message key={index} message={message} />
                            ))}
                            {isLoading && <LoadingIndicator />}
                            <div ref={messagesEndRef} />
                        </div>
                    </div>
                    {messages.length <= 1 && <QuickActions onActionClick={handleQuickAction} />}
                    <ChatInput
                        value={input}
                        onChange={setInput}
                        onSend={handleSendMessage}
                        isLoading={isLoading}
                    />
                </div>
                <MapPanel mapData={mapData} />
            </div>
        </div>
    );
};

export default App;