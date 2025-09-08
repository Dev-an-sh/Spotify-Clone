
import React from 'react';
import { View } from '../types';
import { HomeView } from './HomeView';
import { PlaylistView } from './PlaylistView';
import { SearchView } from './SearchView';
import { RecommendationView } from './RecommendationView';

interface MainViewProps {
  currentView: View;
  onPlaylistSelect: (id: string) => void;
  selectedPlaylistId: string | null;
}

export const MainView: React.FC<MainViewProps> = ({ currentView, onPlaylistSelect, selectedPlaylistId }) => {
  const renderView = () => {
    switch (currentView) {
      case View.Home:
        return <HomeView onPlaylistSelect={onPlaylistSelect} />;
      case View.Playlist:
        return selectedPlaylistId ? <PlaylistView playlistId={selectedPlaylistId} /> : <HomeView onPlaylistSelect={onPlaylistSelect} />;
      case View.Search:
        return <SearchView onPlaylistSelect={onPlaylistSelect} />;
      case View.Recommendations:
        return <RecommendationView />;
      default:
        return <HomeView onPlaylistSelect={onPlaylistSelect} />;
    }
  };

  return (
    <main className="flex-1 bg-[#121212] rounded-lg overflow-y-auto">
      {renderView()}
    </main>
  );
};
