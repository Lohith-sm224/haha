
import React, { useState, useCallback } from 'react';
import { PrankStatus } from './types';
import { MIN_MESSAGES } from './constants';
import { generatePrankMessages } from './services/geminiService';
import { PrankForm } from './components/PrankForm';
import { PrankConsole } from './components/PrankConsole';
import { AlertTriangleIcon } from './components/icons';

const App: React.FC = () => {
  const [status, setStatus] = useState<PrankStatus>(PrankStatus.IDLE);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [messageCount, setMessageCount] = useState(MIN_MESSAGES);
  const [theme, setTheme] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleLaunchPrank = useCallback(async () => {
    if (!theme) return;
    setStatus(PrankStatus.GENERATING);
    setError(null);
    try {
      const generatedMessages = await generatePrankMessages(theme, messageCount);
      setMessages(generatedMessages);
      setStatus(PrankStatus.BOMBING);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setStatus(PrankStatus.ERROR);
    }
  }, [theme, messageCount]);

  const handleReset = () => {
    setStatus(PrankStatus.IDLE);
    setPhoneNumber('');
    setMessageCount(MIN_MESSAGES);
    setTheme('');
    setMessages([]);
    setError(null);
  };

  const renderContent = () => {
    switch (status) {
      case PrankStatus.BOMBING:
        return <PrankConsole target={phoneNumber} messages={messages} onComplete={handleReset} />;
      case PrankStatus.IDLE:
      case PrankStatus.GENERATING:
      case PrankStatus.ERROR:
      default:
        return (
          <>
            <PrankForm
              phoneNumber={phoneNumber}
              setPhoneNumber={setPhoneNumber}
              messageCount={messageCount}
              setMessageCount={setMessageCount}
              theme={theme}
              setTheme={setTheme}
              onLaunch={handleLaunchPrank}
              isLoading={status === PrankStatus.GENERATING}
            />
            {status === PrankStatus.ERROR && (
              <div className="w-full max-w-md mx-auto mt-4 bg-red-900/50 border border-red-500/50 text-red-300 p-4 rounded-lg flex items-center animate-fade-in-up">
                <AlertTriangleIcon className="w-6 h-6 mr-3 flex-shrink-0" />
                <div>
                  <p className="font-bold">Error Generating Messages</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 selection:bg-purple-500 selection:text-white">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://picsum.photos/seed/tech/1920/1080")', filter: 'blur(8px) brightness(0.4)'}}
      ></div>
      <div 
        className="absolute inset-0 z-10"
        style={{ background: 'radial-gradient(circle, rgba(18,18,18,0.4) 0%, rgba(18,18,18,0.9) 100%)'}}
      ></div>
      
      <main className="z-20 w-full flex flex-col items-center justify-center flex-grow">
        <header className="text-center mb-8 animate-fade-in-down">
          <h1 className="font-orbitron text-4xl md:text-6xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-green-400 to-purple-400">
            SMS Bomber
          </h1>
          <p className="text-gray-400 mt-2 max-w-lg">
            AI-powered prank tool to "spam" your friends. Don't worry, it doesn't actually send anything!
          </p>
        </header>
        
        {renderContent()}

        <footer className="mt-8 text-center text-gray-500 text-xs">
          <p>
            <span className="font-bold text-yellow-500">Disclaimer:</span> This is a simulation for entertainment purposes only.
            No SMS messages are actually sent.
          </p>
          <p>Have fun, and prank responsibly!</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
