
import { Song, Playlist, Artist, Album } from '../types';

export const songs: Song[] = [
  { id: 's1', title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We\'re Dreaming', duration: '4:04', coverArt: 'https://picsum.photos/seed/m83/400' },
  { id: 's2', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', coverArt: 'https://picsum.photos/seed/weeknd/400' },
  { id: 's3', title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: '5:55', coverArt: 'https://picsum.photos/seed/queen/400' },
  { id: 's4', title: 'Get Lucky', artist: 'Daft Punk', album: 'Random Access Memories', duration: '6:09', coverArt: 'https://picsum.photos/seed/daftpunk/400' },
  { id: 's5', title: 'Rolling in the Deep', artist: 'Adele', album: '21', duration: '3:48', coverArt: 'https://picsum.photos/seed/adele/400' },
  { id: 's6', title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', album: 'Uptown Special', duration: '4:30', coverArt: 'https://picsum.photos/seed/ronson/400' },
  { id: 's7', title: 'Take On Me', artist: 'a-ha', album: 'Hunting High and Low', duration: '3:45', coverArt: 'https://picsum.photos/seed/aha/400' },
  { id: 's8', title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', duration: '5:01', coverArt: 'https://picsum.photos/seed/nirvana/400' },
  { id: 's9', title: 'Wonderwall', artist: 'Oasis', album: '(What\'s the Story) Morning Glory?', duration: '4:18', coverArt: 'https://picsum.photos/seed/oasis/400' },
  { id: 's10', title: 'Hey Ya!', artist: 'OutKast', album: 'Speakerboxxx/The Love Below', duration: '3:55', coverArt: 'https://picsum.photos/seed/outkast/400' }
];

export const playlists: Playlist[] = [
  { 
    id: 'p1', 
    name: '80s Rewind', 
    description: 'The biggest hits from the 1980s.',
    coverArt: 'https://picsum.photos/seed/80s/400', 
    songs: [songs[6]]
  },
  { 
    id: 'p2', 
    name: '90s Rock Anthems', 
    description: 'All the grunge and alternative rock you can handle.',
    coverArt: 'https://picsum.photos/seed/90s/400', 
    songs: [songs[7], songs[8]]
  },
  { 
    id: 'p3', 
    name: 'Indie Electronic', 
    description: 'Pulsating beats and dreamy synths.',
    coverArt: 'https://picsum.photos/seed/indie/400', 
    songs: [songs[0], songs[3]]
  },
  { 
    id: 'p4', 
    name: 'Pop Hits', 
    description: 'Chart-topping pop music from the last decade.',
    coverArt: 'https://picsum.photos/seed/pop/400', 
    songs: [songs[1], songs[4], songs[5]]
  },
  { 
    id: 'p5', 
    name: 'All Out 2000s', 
    description: 'The songs that defined the millennium.',
    coverArt: 'https://picsum.photos/seed/2000s/400', 
    songs: [songs[9]]
  },
  { 
    id: 'p6', 
    name: 'Classic Rock', 
    description: 'Legendary tracks from rock royalty.',
    coverArt: 'https://picsum.photos/seed/classicrock/400', 
    songs: [songs[2]]
  }
];

export const artists: Artist[] = [
    {id: 'a1', name: 'M83', imageUrl: 'https://picsum.photos/seed/a-m83/400'},
    {id: 'a2', name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/a-weeknd/400'},
    {id: 'a3', name: 'Queen', imageUrl: 'https://picsum.photos/seed/a-queen/400'},
    {id: 'a4', name: 'Daft Punk', imageUrl: 'https://picsum.photos/seed/a-daftpunk/400'}
];

export const albums: Album[] = [
    {id: 'al1', name: 'Hurry Up, We\'re Dreaming', artist: 'M83', coverArt: 'https://picsum.photos/seed/m83/400', songs: [songs[0]]},
    {id: 'al2', name: 'After Hours', artist: 'The Weeknd', coverArt: 'https://picsum.photos/seed/weeknd/400', songs: [songs[1]]},
    {id: 'al3', name: 'A Night at the Opera', artist: 'Queen', coverArt: 'https://picsum.photos/seed/queen/400', songs: [songs[2]]},
    {id: 'al4', name: 'Random Access Memories', artist: 'Daft Punk', coverArt: 'https://picsum.photos/seed/daftpunk/400', songs: [songs[3]]}
];
