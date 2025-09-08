
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverArt: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverArt: string;
  songs: Song[];
}

export interface Artist {
    id: string;
    name: string;
    imageUrl: string;
}

export interface Album {
    id: string;
    name: string;
    artist: string;
    coverArt: string;
    songs: Song[];
}

export enum View {
  Home = 'Home',
  Search = 'Search',
  Library = 'Library',
  Playlist = 'Playlist',
  Recommendations = 'Recommendations'
}
