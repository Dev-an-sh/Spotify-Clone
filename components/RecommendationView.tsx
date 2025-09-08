
import React, { useState } from 'react';
import { generatePlaylist } from '../services/geminiService';
import { Song } from '../types';
import { usePlayer } from '../context/PlayerContext';
import { ClockIcon, GeminiIcon, PlayIcon, PauseIcon } from './icons';

const GeneratedSongRow: React.FC<{ song: Song, index: number, onPlay: (song: Song) => void, isPlaying: boolean, isCurrent: boolean }> = ({ song, index, onPlay, isPlaying, isCurrent }) => (
  <div className="grid grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 p-2 rounded-md hover:bg-white/10 group">
      <div className="flex items-center justify-center text-gray-400">
        <span className={`group-hover:hidden ${isCurrent && 'text-green-500'}`}>{index + 1}</span>
        <button onClick={() => onPlay(song)} className="hidden group-hover:block">
          {isCurrent && isPlaying ? <PauseIcon className="w-5 h-5"/> : <PlayIcon className="w-5 h-5"/>}
        </button>
      </div>
      <div className="flex items-center gap-4">
          <img src={song.coverArt || 'https://picsum.photos/seed/default/400'} alt={song.album} className="w-10 h-10 rounded-sm" />
          <div>
              <h4 className={`font-medium ${isCurrent ? 'text-green-500' : 'text-white'}`}>{song.title}</h4>
              <p className="text-sm text-gray-400">{song.artist}</p>
          </div>
      </div>
      <p className="text-sm text-gray-400">{song.album}</p>
      <p className="text-sm text-gray-400">{song.duration}</p>
  </div>
);

export const RecommendationView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { playSong, currentSong, isPlaying } = usePlayer();

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setError(null);
    setPlaylist([]);
    try {
      const newPlaylist = await generatePlaylist(prompt);
      setPlaylist(newPlaylist);
    } catch (err) {
      setError('Failed to generate playlist. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaySong = (song: Song) => {
    playSong(song, playlist);
  };

  return (
    <div className="p-6 space-y-8">
      <div className="text-center">
        <GeminiIcon className="w-16 h-16 mx-auto text-green-500" />
        <h1 className="text-4xl font-bold mt-4">Magic Playlist</h1>
        <p className="text-gray-400 mt-2">Describe the kind of music you want to hear, and we'll create a playlist for you.</p>
      </div>
      <div className="flex gap-2">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Upbeat indie rock for a road trip"
          className="w-full bg-[#282828] text-white placeholder-gray-400 border-none rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          rows={3}
          disabled={isLoading}
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt}
          className="bg-green-500 text-black font-bold px-8 py-4 rounded-lg hover:bg-green-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Create'}
        </button>
      </div>
      
      {error && <p className="text-red-500 text-center">{error}</p>}

      {playlist.length > 0 && (
        <div>
          <div className="grid grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 p-2 border-b border-white/20 text-gray-400 uppercase text-xs mb-4 mt-8">
            <span>#</span>
            <span>Title</span>
            <span>Album</span>
            <ClockIcon className="w-5 h-5"/>
          </div>
          <div className="space-y-1">
            {playlist.map((song, index) => (
              <GeneratedSongRow 
                key={`${song.title}-${index}`} 
                song={song} 
                index={index}
                onPlay={handlePlaySong}
                isPlaying={isPlaying}
                isCurrent={currentSong?.title === song.title && currentSong?.artist === song.artist}
               />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
