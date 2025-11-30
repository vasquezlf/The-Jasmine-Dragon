
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isIroh = message.role === 'model';

  return (
    <div className={`flex w-full ${isIroh ? 'justify-start' : 'justify-end'} mb-4 animate-fade-in-up`}>
      <div
        className={`
          max-w-[80%] md:max-w-[70%] 
          rounded-2xl px-6 py-4 
          shadow-sm
          ${isIroh 
            ? 'bg-jasmine-100 text-gray-800 rounded-bl-none border border-jasmine-200' 
            : 'bg-white text-gray-700 rounded-br-none border border-gray-100'
          }
        `}
      >
        <p className={`text-base leading-relaxed whitespace-pre-wrap ${isIroh ? 'font-medium' : ''}`}>
          {message.text}
        </p>
        <div className={`text-xs mt-2 opacity-60 ${isIroh ? 'text-jasmine-700' : 'text-gray-400'}`}>
          {isIroh ? 'Uncle Iroh' : 'You'}
        </div>
      </div>
    </div>
  );
};
