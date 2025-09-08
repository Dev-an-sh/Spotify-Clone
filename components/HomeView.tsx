
import React from 'react';
import { playlists } from '../data/mockData';
import { MusicCard } from './MusicCard';

interface HomeViewProps {
  onPlaylistSelect: (id: string) => void;
}

const MusicSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h2 className="text-2xl font-bold mb-4 text-white">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {children}
        </div>
    </div>
);

export const HomeView: React.FC<HomeViewProps> = ({ onPlaylistSelect }) => {
  return (
    <div className="p-6 space-y-8">
      <MusicSection title="Featured Playlists">
        {playlists.map(playlist => (
          <MusicCard 
            key={playlist.id} 
            imageUrl={playlist.coverArt} 
            title={playlist.name} 
            subtitle={playlist.description}
            onClick={() => onPlaylistSelect(playlist.id)}
          />
        ))}
      </MusicSection>
    </div>
  );
};
