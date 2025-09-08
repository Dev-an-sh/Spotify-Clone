
import React from 'react';
import { HomeIcon, SearchIcon, LibraryIcon, GeminiIcon } from './icons';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const SidebarButton: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 text-sm font-bold transition-colors duration-200 ease-in-out ${
      isActive ? 'text-white' : 'text-gray-400 hover:text-white'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  return (
    <div className="w-64 flex-shrink-0 flex flex-col gap-2">
      <div className="bg-[#121212] rounded-lg p-6 flex flex-col gap-4">
        <SidebarButton
          icon={<HomeIcon />}
          label="Home"
          isActive={currentView === View.Home}
          onClick={() => setCurrentView(View.Home)}
        />
        <SidebarButton
          icon={<SearchIcon />}
          label="Search"
          isActive={currentView === View.Search}
          onClick={() => setCurrentView(View.Search)}
        />
         <SidebarButton
          icon={<GeminiIcon className="w-6 h-6" />}
          label="Magic Playlist"
          isActive={currentView === View.Recommendations}
          onClick={() => setCurrentView(View.Recommendations)}
        />
      </div>
      <div className="bg-[#121212] rounded-lg p-2 flex-1">
        <div className="p-4 flex flex-col gap-4">
           <SidebarButton
            icon={<LibraryIcon />}
            label="Your Library"
            isActive={currentView === View.Library}
            onClick={() => setCurrentView(View.Library)}
          />
          {/* Library content would go here */}
        </div>
      </div>
    </div>
  );
};
