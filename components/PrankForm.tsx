
import React from 'react';
import { MIN_MESSAGES, MAX_MESSAGES } from '../constants';
import { LoaderIcon, RocketIcon } from './icons';

interface PrankFormProps {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  messageCount: number;
  setMessageCount: (value: number) => void;
  theme: string;
  setTheme: (value: string) => void;
  onLaunch: () => void;
  isLoading: boolean;
}

export const PrankForm: React.FC<PrankFormProps> = ({
  phoneNumber,
  setPhoneNumber,
  messageCount,
  setMessageCount,
  theme,
  setTheme,
  onLaunch,
  isLoading,
}) => {
  const isFormValid = theme.trim() !== '' && phoneNumber.trim() !== '';

  return (
    <div className="w-full max-w-md mx-auto bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 p-8 space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <label htmlFor="phone" className="block text-sm font-medium text-purple-300">
          Friend's Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="+1 (555) 123-4567"
          className="w-full bg-gray-800/70 border border-gray-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="theme" className="block text-sm font-medium text-purple-300">
          Prank Theme
        </label>
        <input
          id="theme"
          type="text"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="e.g., 'Useless Cat Facts', 'Bad Pickup Lines'"
          className="w-full bg-gray-800/70 border border-gray-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all outline-none"
        />
      </div>

      <div className="space-y-4">
        <label htmlFor="count" className="block text-sm font-medium text-purple-300">
          Number of Messages: <span className="font-bold text-green-400">{messageCount}</span>
        </label>
        <input
          id="count"
          type="range"
          min={MIN_MESSAGES}
          max={MAX_MESSAGES}
          value={messageCount}
          onChange={(e) => setMessageCount(Number(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
        />
      </div>

      <button
        onClick={onLaunch}
        disabled={isLoading || !isFormValid}
        className="w-full flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-lg shadow-purple-600/30"
      >
        {isLoading ? (
          <>
            <LoaderIcon className="w-5 h-5 mr-2 animate-spin" />
            Generating Prank...
          </>
        ) : (
          <>
            <RocketIcon className="w-5 h-5 mr-2" />
            Launch Prank
          </>
        )}
      </button>
    </div>
  );
};
