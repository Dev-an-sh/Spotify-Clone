
import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { PlayIcon, PauseIcon, SkipNextIcon, SkipPreviousIcon, VolumeUpIcon } from './icons';

export const Player: React.FC = () => {
  const { currentSong, isPlaying, togglePlay, playNext, playPrev } = usePlayer();

  if (!currentSong) {
    return (
      <footer className="h-24 bg-black border-t border-gray-800 flex items-center justify-center text-gray-500">
        Select a song to start playing
      </footer>
    );
  }

  return (
    <footer className="h-24 bg-[#181818] flex items-center justify-between px-6 rounded-lg">
      <div className="flex items-center gap-4 w-1/4">
        <img src={currentSong.coverArt} alt={currentSong.album} className="w-14 h-14 rounded-md" />
        <div>
          <h3 className="font-semibold text-white">{currentSong.title}</h3>
          <p className="text-sm text-gray-400">{currentSong.artist}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 w-1/2">
        <div className="flex items-center gap-4">
          <button onClick={playPrev} className="text-gray-400 hover:text-white transition-colors">
            <SkipPreviousIcon />
          </button>
          <button onClick={togglePlay} className="bg-white text-black rounded-full p-2 hover:scale-105 transition-transform">
            {isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
          </button>
          <button onClick={playNext} className="text-gray-400 hover:text-white transition-colors">
            <SkipNextIcon />
          </button>
        </div>
        <div className="w-full flex items-center gap-2 text-xs text-gray-400">
          <span>1:23</span>
          <div className="w-full h-1 bg-gray-600 rounded-full">
            <div className="h-full bg-white rounded-full" style={{ width: '40%' }}></div>
          </div>
          <span>{currentSong.duration}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 w-1/4 justify-end">
        <VolumeUpIcon className="text-gray-400" />
        <div className="w-24 h-1 bg-gray-600 rounded-full">
          <div className="h-full bg-white rounded-full" style={{ width: '75%' }}></div>
        </div>
      </div>
    </footer>
  );
};
