
import React from 'react';
import { PlayIcon } from './icons';

interface MusicCardProps {
  imageUrl: string;
  title: string;
  subtitle: string;
  onClick: () => void;
}

export const MusicCard: React.FC<MusicCardProps> = ({ imageUrl, title, subtitle, onClick }) => {
  return (
    <div 
      className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition-colors duration-300 cursor-pointer group relative"
      onClick={onClick}
    >
      <img src={imageUrl} alt={title} className="w-full h-auto rounded-md mb-4 shadow-lg" />
      <h3 className="font-bold text-white truncate">{title}</h3>
      <p className="text-sm text-gray-400 truncate">{subtitle}</p>
      <div className="absolute bottom-24 right-6 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-2 transition-all duration-300">
        <button className="bg-green-500 rounded-full p-3 shadow-lg hover:scale-105">
          <PlayIcon className="w-6 h-6 text-black" />
        </button>
      </div>
    </div>
  );
};
