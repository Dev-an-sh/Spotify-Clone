
import React, { useState } from 'react';
import { PlayerProvider } from './context/PlayerContext';
import { Sidebar } from './components/Sidebar';
import { MainView } from './components/MainView';
import { Player } from './components/Player';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

  const handlePlaylistSelect = (id: string) => {
    setSelectedPlaylistId(id);
    setCurrentView(View.Playlist);
  };
  
  return (
    <PlayerProvider>
      <div className="h-screen w-screen flex flex-col p-2 gap-2 bg-black overflow-hidden">
        <div className="flex flex-1 gap-2 overflow-hidden">
          <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
          <MainView 
            currentView={currentView} 
            onPlaylistSelect={handlePlaylistSelect} 
            selectedPlaylistId={selectedPlaylistId}
          />
        </div>
        <Player />
      </div>
    </PlayerProvider>
  );
};

export default App;
