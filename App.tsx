import React, { useState, useEffect, useRef } from 'react';
import { Chat } from '@google/genai';
import { createChatSession, sendMessageToGemini } from './services/geminiService';
import { Message, LoadingState } from './types';
import { INITIAL_GREETING } from './constants';
import { ChatMessage } from './components/ChatMessage';
import { LotusIcon } from './components/LotusIcon';
import { Hero } from './components/Hero';
import { BackgroundEffects } from './components/BackgroundEffects';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Ref to hold the mutable chat session
  const chatSessionRef = useRef<Chat | null>(null);
  // Ref for auto-scrolling
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    try {
      chatSessionRef.current = createChatSession();
      setMessages([
        {
          id: 'init-1',
          role: 'model',
          text: INITIAL_GREETING,
          timestamp: new Date(),
        },
      ]);
      setIsInitialized(true);
    } catch (error) {
      console.error("Failed to initialize chat:", error);
    }
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loadingState]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!inputText.trim() || !chatSessionRef.current || loadingState === LoadingState.LOADING) {
      return;
    }

    const userMessageText = inputText.trim();
    setInputText(''); // Clear input immediately
    
    // Add user message to state
    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userMessageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setLoadingState(LoadingState.LOADING);

    try {
      // Get response from Gemini
      const responseText = await sendMessageToGemini(chatSessionRef.current, userMessageText);

      const newIrohMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newIrohMessage]);
      setLoadingState(LoadingState.IDLE);
    } catch (error) {
      console.error("Error sending message:", error);
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto md:py-6 relative">
      
      {/* Main Container */}
      <div className="flex-1 flex flex-col bg-cream md:rounded-2xl md:shadow-lg overflow-hidden border border-jasmine-100 relative">
        
        {/* Animated Background inside the card */}
        <BackgroundEffects />

        {/* Header - z-20 to sit above background and content */}
        <header className="bg-jasmine-500 text-white p-4 shadow-md flex items-center justify-between z-20 shrink-0 relative">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <LotusIcon className="w-6 h-6 text-white" />
             </div>
             <div>
               <h1 className="text-3xl font-script tracking-wide text-white">The Jasmine Dragon</h1>
               <p className="text-xs font-sans text-jasmine-100 opacity-90">Fine Tea & Wisdom</p>
             </div>
          </div>
          {/* Status Indicator */}
          <div className="hidden md:flex items-center gap-2 bg-jasmine-700/50 px-3 py-1 rounded-full border border-jasmine-500">
             <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
             <span className="text-xs font-medium">Open for business</span>
          </div>
        </header>

        {/* Chat Area - z-10 to sit above background */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
          
          {/* Hero Section placed at the top of the scrollable area */}
          <Hero />

          <div className="p-4 md:p-6 space-y-2">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            
            {loadingState === LoadingState.LOADING && (
              <div className="flex justify-start mb-4 animate-fade-in-up">
                <div className="bg-jasmine-5 px-6 py-4 rounded-2xl rounded-bl-none border border-jasmine-100 flex items-center gap-2">
                   <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-jasmine-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-jasmine-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-jasmine-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                   </div>
                   <span className="text-sm text-jasmine-700 italic ml-2">Brewing thought...</span>
                </div>
              </div>
            )}
            
            {loadingState === LoadingState.ERROR && (
               <div className="text-center p-4 text-fire-600 text-sm bg-red-50 rounded-lg mx-auto w-fit">
                 The steam is too thick. I cannot connect to the spirits right now.
               </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area - z-20 to sit above background */}
        <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-jasmine-100 shrink-0 relative z-20">
          <form 
            onSubmit={handleSendMessage}
            className="flex items-center gap-3 max-w-3xl mx-auto"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Speak your mind..."
              className="flex-1 bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-200 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-jasmine-500 focus:border-transparent transition-all shadow-sm"
              disabled={loadingState === LoadingState.LOADING || !isInitialized}
            />
            
            <button
              type="submit"
              disabled={!inputText.trim() || loadingState === LoadingState.LOADING || !isInitialized}
              className={`
                h-14 w-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
                ${!inputText.trim() || loadingState === LoadingState.LOADING 
                  ? 'bg-gray-200 cursor-not-allowed opacity-70' 
                  : 'bg-fire-500 hover:bg-fire-600 text-white transform hover:scale-105 active:scale-95'
                }
              `}
              aria-label="Send message"
            >
              <LotusIcon className="w-6 h-6" />
            </button>
          </form>
          <div className="text-center mt-2">
             <p className="text-[10px] text-gray-400 uppercase tracking-widest">Ba Sing Se • Upper Ring</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;