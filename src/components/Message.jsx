import React from 'react';
import { Bot, User } from 'lucide-react';

export default function Message({ message }) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex max-w-[80%] ${isAssistant ? 'flex-row' : 'flex-row-reverse'} items-start gap-2`}>
        <div className={`p-2 rounded-full ${isAssistant ? 'bg-blue-100' : 'bg-purple-100'}`}>
          {isAssistant ? (
            <Bot className="w-5 h-5 text-blue-600" />
          ) : (
            <User className="w-5 h-5 text-purple-600" />
          )}
        </div>
        <div
          className={`px-4 py-3 rounded-2xl ${isAssistant
              ? 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-none'
            } shadow-sm`}
        >
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {message.content}
          </div>
          <div className={`text-[10px] mt-1 ${isAssistant ? 'text-gray-400' : 'text-blue-100'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </div>
  );
}
