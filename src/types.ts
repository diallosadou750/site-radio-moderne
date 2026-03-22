export interface RadioStation {
  id: string;
  name: string;
  url: string;
  genre: string;
  country: string;
  language: string;
  favicon: string;
  votes: number;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
}

export interface Podcast {
  id: string;
  title: string;
  description: string;
  url: string;
  duration: string;
  image: string;
  date: string;
}

export interface LiveTV {
  id: string;
  name: string;
  url: string;
  thumbnail: string;
}

export interface Program {
  id: string;
  title: string;
  time: string;
  host: string;
  day: string;
}

export interface PrayerTime {
  name: string;
  time: string;
}

export interface Weather {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  forecast: {
    day: string;
    temp: number;
    condition: string;
  }[];
}

export interface Dedication {
  id: string;
  sender: string;
  recipient: string;
  message: string;
  date: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface SponsorshipPackage {
  id: string;
  name: string;
  price: string;
  features: string[];
  color: string;
}

export type ViewType = 'news' | 'radio' | 'tv' | 'podcasts' | 'schedule' | 'favorites' | 'weather' | 'dedications' | 'team' | 'support' | 'project2026' | 'sports' | 'culture' | 'legal';

export interface PlayerState {
  isPlaying: boolean;
  volume: number;
  currentStation: RadioStation | null;
  currentPodcast: Podcast | null;
  isMuted: boolean;
  currentTime: number;
  duration: number;
}
