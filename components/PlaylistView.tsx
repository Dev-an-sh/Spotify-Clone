
import React from 'react';
import { playlists } from '../data/mockData';
import { usePlayer } from '../context/PlayerContext';
import { ClockIcon, PlayIcon, PauseIcon } from './icons';
import { Song } from '../types';

interface PlaylistViewProps {
  playlistId: string;
}

const SongRow: React.FC<{ song: Song, index: number, onPlay: (song: Song) => void, isPlaying: boolean, isCurrent: boolean }> = ({ song, index, onPlay, isPlaying, isCurrent }) => {
    return (
        <div className="grid grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 p-2 rounded-md hover:bg-white/10 group">
            <div className="flex items-center justify-center text-gray-400">
              <span className={`group-hover:hidden ${isCurrent && 'text-green-500'}`}>{index + 1}</span>
              <button onClick={() => onPlay(song)} className="hidden group-hover:block">
                {isCurrent && isPlaying ? <PauseIcon className="w-5 h-5"/> : <PlayIcon className="w-5 h-5"/>}
              </button>
            </div>
            <div className="flex items-center gap-4">
                <img src={song.coverArt} alt={song.album} className="w-10 h-10 rounded-sm" />
                <div>
                    <h4 className={`font-medium ${isCurrent ? 'text-green-500' : 'text-white'}`}>{song.title}</h4>
                    <p className="text-sm text-gray-400">{song.artist}</p>
                </div>
            </div>
            <p className="text-sm text-gray-400">{song.album}</p>
            <p className="text-sm text-gray-400">{song.duration}</p>
        </div>
    );
};


export const PlaylistView: React.FC<PlaylistViewProps> = ({ playlistId }) => {
  const { playSong, currentSong, isPlaying } = usePlayer();
  const playlist = playlists.find(p => p.id === playlistId);

  if (!playlist) {
    return <div className="p-6 text-center">Playlist not found.</div>;
  }

  const handlePlaySong = (song: Song) => {
    playSong(song, playlist.songs);
  };
  
  return (
    <div className="p-6">
      <div className="flex items-end gap-6 mb-8">
        <img src={playlist.coverArt} alt={playlist.name} className="w-48 h-48 rounded-md shadow-2xl" />
        <div>
          <h2 className="text-sm font-bold">PLAYLIST</h2>
          <h1 className="text-6xl font-black">{playlist.name}</h1>
          <p className="text-gray-300 mt-2">{playlist.description}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 p-2 border-b border-white/20 text-gray-400 uppercase text-xs mb-4">
          <span>#</span>
          <span>Title</span>
          <span>Album</span>
          <ClockIcon className="w-5 h-5"/>
      </div>
      <div className="space-y-1">
        {playlist.songs.map((song, index) => (
          <SongRow 
            key={song.id} 
            song={song} 
            index={index} 
            onPlay={handlePlaySong}
            isPlaying={isPlaying}
            isCurrent={currentSong?.id === song.id}
          />
        ))}
      </div>
    </div>
  );
};
