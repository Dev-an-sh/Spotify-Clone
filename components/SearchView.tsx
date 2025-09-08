
import React, { useState, useMemo } from 'react';
import { songs, playlists, artists } from '../data/mockData';
import { Song, Playlist } from '../types';
import { usePlayer } from '../context/PlayerContext';
import { MusicCard } from './MusicCard';

const SongResult: React.FC<{song: Song, onPlay: (song: Song) => void}> = ({ song, onPlay }) => (
    <div onClick={() => onPlay(song)} className="flex items-center gap-4 p-2 rounded-md hover:bg-white/10 cursor-pointer">
        <img src={song.coverArt} alt={song.album} className="w-12 h-12 rounded-sm" />
        <div>
            <h4 className="font-medium text-white">{song.title}</h4>
            <p className="text-sm text-gray-400">{song.artist}</p>
        </div>
    </div>
);

export const SearchView: React.FC<{ onPlaylistSelect: (id: string) => void }> = ({ onPlaylistSelect }) => {
  const [query, setQuery] = useState('');
  const { playSong } = usePlayer();

  const filteredResults = useMemo(() => {
    if (!query) return { songs: [], playlists: [], artists: [] };
    const lowerCaseQuery = query.toLowerCase();
    return {
      songs: songs.filter(
        s => s.title.toLowerCase().includes(lowerCaseQuery) || s.artist.toLowerCase().includes(lowerCaseQuery)
      ),
      playlists: playlists.filter(p => p.name.toLowerCase().includes(lowerCaseQuery)),
      artists: artists.filter(a => a.name.toLowerCase().includes(lowerCaseQuery)),
    };
  }, [query]);

  return (
    <div className="p-6 space-y-8">
      <input
        type="text"
        placeholder="What do you want to listen to?"
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="w-full bg-[#282828] text-white placeholder-gray-400 border-none rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      {query && (
        <>
          {filteredResults.songs.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Songs</h2>
              <div className="space-y-2">
                {filteredResults.songs.map(song => (
                  <SongResult key={song.id} song={song} onPlay={playSong}/>
                ))}
              </div>
            </div>
          )}
          {filteredResults.playlists.length > 0 && (
             <div>
              <h2 className="text-2xl font-bold mb-4">Playlists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                 {filteredResults.playlists.map(p => (
                   <MusicCard key={p.id} imageUrl={p.coverArt} title={p.name} subtitle="Playlist" onClick={() => onPlaylistSelect(p.id)} />
                 ))}
               </div>
             </div>
          )}
        </>
      )}
    </div>
  );
};
