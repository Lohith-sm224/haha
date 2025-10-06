
import React, { useState, useEffect } from 'react';
import { CheckCircleIcon, RedoIcon } from './icons';

interface PrankConsoleProps {
  target: string;
  messages: string[];
  onComplete: () => void;
}

export const PrankConsole: React.FC<PrankConsoleProps> = ({ target, messages, onComplete }) => {
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (currentIndex < messages.length) {
      const delay = Math.random() * 800 + 200; // Random delay between 200ms and 1000ms
      const timer = setTimeout(() => {
        setSentMessages((prev) => [...prev, messages[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else if (messages.length > 0 && currentIndex === messages.length) {
       const timer = setTimeout(() => {
           setIsFinished(true);
       }, 1000);
       return () => clearTimeout(timer);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, messages]);

  return (
    <div className="w-full max-w-2xl mx-auto bg-black border border-green-500/30 rounded-2xl shadow-2xl shadow-green-500/20 p-6 font-mono text-sm animate-fade-in">
      <div className="flex items-center pb-4 border-b border-green-500/20 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <div className="ml-auto text-gray-400">/dev/prank_sms</div>
      </div>
      <div className="h-80 overflow-y-auto pr-2">
        <p><span className="text-green-400">$</span> initializing_prank.sh</p>
        <p><span className="text-gray-400">Target acquired:</span> <span className="text-yellow-400">{target}</span></p>
        <p><span className="text-gray-400">Message payload:</span> <span className="text-yellow-400">{messages.length} SMS</span></p>
        <p><span className="text-green-400">$</span> begin transmission...</p>
        <p className="text-gray-500">------------------------------------</p>
        {sentMessages.map((msg, index) => (
          <div key={index} className="flex items-start animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
            <span className="text-green-400 mr-2">[SENT]</span>
            <p className="text-gray-300 flex-1">
                {`> ${msg}`}
            </p>
          </div>
        ))}
        {!isFinished && currentIndex < messages.length && (
            <div className="flex items-center text-purple-400 animate-pulse mt-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                Sending...
            </div>
        )}
        {isFinished && (
            <div className="mt-4 text-center animate-fade-in">
                <div className="flex items-center justify-center text-green-400 text-lg font-bold">
                    <CheckCircleIcon className="w-6 h-6 mr-2" />
                    PRANK COMPLETE
                </div>
                <p className="text-gray-400 mt-1">All {messages.length} messages have been "sent".</p>
            </div>
        )}
      </div>
       {isFinished && (
           <button
             onClick={onComplete}
             className="w-full mt-6 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-600/30"
           >
                <RedoIcon className="w-5 h-5 mr-2" />
                Start New Prank
           </button>
       )}
    </div>
  );
};
