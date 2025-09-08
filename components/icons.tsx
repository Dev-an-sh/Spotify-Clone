
import React from 'react';

const createIcon = (path: React.ReactNode): React.FC<React.SVGProps<SVGSVGElement>> => 
  ({ className = 'w-6 h-6' }) => (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {path}
    </svg>
  );

export const HomeIcon = createIcon(<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z" />);
export const SearchIcon = createIcon(<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />);
export const LibraryIcon = createIcon(<path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 10h-2.5v2.5h-3V12H8V9h2.5V6.5h3V9H16v3z" />);
export const PlayIcon = createIcon(<path d="M8 5v14l11-7z" />);
export const PauseIcon = createIcon(<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />);
export const SkipNextIcon = createIcon(<path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />);
export const SkipPreviousIcon = createIcon(<path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z" />);
export const VolumeUpIcon = createIcon(<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />);
export const ClockIcon = createIcon(<path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM12 20a8 8 0 100-16 8 8 0 000 16zm1-13h-2v6h6v-2h-4V7z" />);
// FIX: Corrected typo 'export-const' to 'export const' to properly export the GeminiIcon component.
export const GeminiIcon = createIcon(<path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.12 12.88L12 11.76l-2.12 3.12-1.7-1.14 2.96-4.38-2.96-4.38 1.7-1.14L12 8.24l2.12-3.12 1.7 1.14-2.96 4.38 2.96 4.38-1.7 1.14z" />);
