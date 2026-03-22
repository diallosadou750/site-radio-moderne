/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Search, 
  Heart, 
  Radio, 
  Tv, 
  Newspaper, 
  Mic2, 
  Globe, 
  ChevronRight,
  SkipForward,
  SkipBack,
  ListMusic,
  Settings,
  Calendar,
  Clock,
  Share2,
  ExternalLink,
  MessageCircle,
  Info,
  CalendarDays,
  Cloud,
  Wind,
  Droplets,
  Thermometer,
  MessageSquare,
  Send,
  Users,
  HeartHandshake,
  CreditCard,
  Trophy,
  CheckCircle2,
  Target,
  Rocket,
  Cpu,
  Zap,
  Layout,
  Palette,
  Trophy as TrophyIcon,
  TrendingUp,
  Volume1,
  Maximize2,
  Minimize2,
  ChevronLeft,
  X,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RadioStation, PlayerState, ViewType, Article, Podcast, LiveTV, Program, PrayerTime, Dedication, TeamMember, SponsorshipPackage } from './types';
import { RADIO_STATIONS, ARTICLES, PODCASTS, LIVE_TV, PROGRAMS, PRAYER_TIMES, WEATHER_DATA, DEDICATION_CATEGORIES, TEAM_MEMBERS, SPONSORSHIP_PACKAGES, SPORTS_ARTICLES, CULTURE_ARTICLES } from './constants';

const Visualizer = ({ isPlaying }: { isPlaying: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const bars = 30;
    const barWidth = 3;
    const barGap = 2;
    const heights = Array(bars).fill(0).map(() => Math.random() * 40);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < bars; i++) {
        if (isPlaying) {
          heights[i] += (Math.random() - 0.5) * 8;
          heights[i] = Math.max(4, Math.min(50, heights[i]));
        } else {
          heights[i] *= 0.9;
        }

        const x = i * (barWidth + barGap);
        const y = canvas.height - heights[i];
        
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, '#ef4444');
        gradient.addColorStop(1, '#f87171');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, heights[i]);
      }
      
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  return <canvas ref={canvasRef} width={150} height={50} className="opacity-60" />;
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('radio');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [dedicationForm, setDedicationForm] = useState({
    sender: '',
    recipient: '',
    message: '',
    category: DEDICATION_CATEGORIES[0]
  });
  const [dedications, setDedications] = useState<Dedication[]>([
    {
      id: '1',
      sender: 'Amadou',
      recipient: 'Mariam',
      message: 'Joyeux anniversaire à ma chère épouse !',
      date: '2026-03-22',
      category: 'Anniversaire'
    },
    {
      id: '2',
      sender: 'Fatoumata',
      recipient: 'Toute la famille',
      message: 'Bonne écoute de la Fraternité FM à tous.',
      date: '2026-03-22',
      category: 'Message d\'amour'
    }
  ]);
  
  const [weather] = useState(WEATHER_DATA);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    volume: 0.7,
    currentStation: RADIO_STATIONS[0],
    currentPodcast: null,
    isMuted: false,
    currentTime: 0,
    duration: 0,
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio();

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setPlayerState(prev => ({ ...prev, currentTime: audio.currentTime }));
    };

    const handleLoadedMetadata = () => {
      setPlayerState(prev => ({ ...prev, duration: audio.duration }));
    };

    const handleEnded = () => {
      setPlayerState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      const url = playerState.currentPodcast?.url || playerState.currentStation?.url;
      if (url) {
        audioRef.current.src = url;
        if (playerState.isPlaying) {
          audioRef.current.play().catch(err => console.error("Playback failed:", err));
        }
      }
    }
  }, [playerState.currentStation, playerState.currentPodcast]);

  useEffect(() => {
    if (audioRef.current) {
      if (playerState.isPlaying) {
        audioRef.current.play().catch(err => console.error("Playback failed:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [playerState.isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = playerState.isMuted ? 0 : playerState.volume;
    }
  }, [playerState.volume, playerState.isMuted]);

  const togglePlay = () => {
    setPlayerState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const selectStation = (station: RadioStation) => {
    setPlayerState(prev => ({
      ...prev,
      currentStation: station,
      currentPodcast: null,
      isPlaying: true
    }));
  };

  const selectPodcast = (podcast: Podcast) => {
    setPlayerState(prev => ({
      ...prev,
      currentPodcast: podcast,
      currentStation: null,
      isPlaying: true
    }));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setPlayerState(prev => ({ ...prev, volume: newVolume, isMuted: newVolume === 0 }));
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setPlayerState(prev => ({ ...prev, currentTime: newTime }));
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const skip = (seconds: number) => {
    if (audioRef.current && playerState.currentPodcast) {
      audioRef.current.currentTime += seconds;
    }
  };

  const toggleMute = () => {
    setPlayerState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  };

  const filteredArticles = useMemo(() => {
    if (!searchQuery) return ARTICLES;
    const query = searchQuery.toLowerCase();
    return ARTICLES.filter(article => 
      article.title.toLowerCase().includes(query) || 
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const filteredPodcasts = useMemo(() => {
    if (!searchQuery) return PODCASTS;
    const query = searchQuery.toLowerCase();
    return PODCASTS.filter(podcast => 
      podcast.title.toLowerCase().includes(query) || 
      podcast.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const shareContent = (title: string, text: string) => {
    if (navigator.share) {
      navigator.share({
        title,
        text,
        url: window.location.href,
      }).catch(err => console.error('Error sharing:', err));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${title}\n${text}\n${window.location.href}`);
      alert('Lien copié dans le presse-papier !');
    }
  };

  const openWhatsApp = () => {
    const phoneNumber = '224622000000'; // Placeholder pour le numéro du studio
    const message = encodeURIComponent('Bonjour La Fraternité FM Mamou, je vous écoute depuis l\'application !');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const renderNewsTicker = () => (
    <div className="bg-red-600/10 border-y border-white/5 py-1 overflow-hidden relative group">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="flex items-center gap-4 whitespace-nowrap animate-marquee group-hover:pause">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-[10px] font-black uppercase tracking-widest text-white shrink-0">
          <TrendingUp className="w-3 h-3" /> Flash Info
        </div>
        {ARTICLES.map((article, i) => (
          <span key={i} className="text-sm font-medium text-white/60 flex items-center gap-4 cursor-pointer hover:text-white transition-colors" onClick={() => setSelectedArticle(article)}>
            {article.title}
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          </span>
        ))}
      </div>
    </div>
  );

  const renderArticleModal = () => (
    <AnimatePresence>
      {selectedArticle && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-xl"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#0a0a0a] border border-white/10 w-full max-w-4xl max-h-[90vh] rounded-[3rem] overflow-hidden flex flex-col relative"
          >
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-red-600 transition-all group"
            >
              <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform" />
            </button>

            <div className="overflow-y-auto flex-1 custom-scrollbar">
              <div className="aspect-video w-full relative">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <span className="px-4 py-1.5 rounded-full bg-red-600 text-xs font-black uppercase tracking-widest text-white mb-4 inline-block">
                    {selectedArticle.category}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight">{selectedArticle.title}</h2>
                </div>
              </div>
              
              <div className="p-10 md:p-16 space-y-8">
                <div className="flex items-center gap-6 text-white/40 text-sm font-bold uppercase tracking-widest pb-8 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> {selectedArticle.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" /> 5 min de lecture
                  </div>
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 cursor-pointer hover:text-white transition-colors" /> Partager
                  </div>
                </div>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-xl text-white/80 leading-relaxed font-medium mb-8">
                    {selectedArticle.excerpt}
                  </p>
                  <div className="text-lg text-white/60 leading-relaxed space-y-6">
                    {selectedArticle.content.split('\n').map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const renderNews = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Actualités de Mamou</h2>
        <div className="flex gap-2">
          {['Tout', 'Local', 'Culture', 'Sport'].map(cat => (
            <button key={cat} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredArticles.map(article => (
          <motion.div 
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-white/5 rounded-3xl overflow-hidden border border-white/5 hover:border-red-500/30 transition-all cursor-pointer relative"
            onClick={() => setSelectedArticle(article)}
          >
            <button 
              onClick={(e) => toggleFavorite(article.id, e)}
              className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
                favorites.includes(article.id) ? 'bg-red-600 text-white' : 'bg-black/30 text-white/70 hover:bg-black/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorites.includes(article.id) ? 'fill-current' : ''}`} />
            </button>
            <div className="aspect-video overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-red-600/20 text-red-400 text-xs font-bold uppercase tracking-wider">{article.category}</span>
                <span className="text-white/40 text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-red-400 transition-colors">{article.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderRadio = () => (
    <div className="space-y-8">
      <div className="relative h-64 rounded-3xl overflow-hidden group">
        <img src="https://picsum.photos/seed/radio-hero/1200/400" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
        <div className="absolute bottom-8 left-8">
          <h2 className="text-4xl font-bold mb-2">Radio en Direct</h2>
          <p className="text-white/60">Écoutez La Fraternité FM Mamou partout dans le monde.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RADIO_STATIONS.map(station => (
          <motion.div
            key={station.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => selectStation(station)}
            className={`p-6 rounded-3xl border transition-all cursor-pointer flex items-center gap-6 ${
              playerState.currentStation?.id === station.id 
              ? 'bg-red-600/10 border-red-500/30' 
              : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <div className="w-20 h-20 rounded-2xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/20">
              <Radio className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">{station.name}</h3>
              <p className="text-white/40 text-sm">{station.genre} • {station.language}</p>
              {playerState.currentStation?.id === station.id && playerState.isPlaying && (
                <div className="mt-3 flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  En direct
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderTV = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">La Fraternité TV Live</h2>
      <div className="aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 relative group shadow-2xl">
        <img src={LIVE_TV[0].thumbnail} className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-20 h-20 rounded-full bg-red-600 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xl shadow-red-600/40">
            <Play className="w-10 h-10 fill-current ml-1" />
          </button>
        </div>
        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className="px-3 py-1 bg-red-600 rounded-md text-xs font-bold uppercase tracking-widest animate-pulse">Live</div>
          <span className="font-bold text-lg">{LIVE_TV[0].name}</span>
        </div>
      </div>
    </div>
  );

  const renderPodcasts = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Podcasts & Replays</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPodcasts.map(podcast => (
          <motion.div
            key={podcast.id}
            onClick={() => selectPodcast(podcast)}
            className={`p-4 rounded-3xl border transition-all cursor-pointer flex gap-6 relative group ${
              playerState.currentPodcast?.id === podcast.id 
              ? 'bg-red-600/10 border-red-500/30' 
              : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <button 
              onClick={(e) => toggleFavorite(podcast.id, e)}
              className={`absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 ${
                favorites.includes(podcast.id) ? 'bg-red-600 text-white opacity-100' : 'bg-black/30 text-white/70 hover:bg-black/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorites.includes(podcast.id) ? 'fill-current' : ''}`} />
            </button>
            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={podcast.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 min-w-0 py-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold truncate text-lg">{podcast.title}</h3>
                <span className="text-white/40 text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> {podcast.duration}</span>
              </div>
              <p className="text-white/60 text-sm line-clamp-2 mb-3">{podcast.description}</p>
              <div className="text-white/40 text-xs">{podcast.date}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSchedule = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Grille des Programmes</h2>
      <div className="bg-white/5 rounded-3xl border border-white/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40">Horaire</th>
              <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40">Émission</th>
              <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40">Animateur</th>
              <th className="p-6 text-xs font-bold uppercase tracking-widest text-white/40">Jours</th>
            </tr>
          </thead>
          <tbody>
            {PROGRAMS.map(prog => (
              <tr key={prog.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="p-6 font-mono text-red-400">{prog.time}</td>
                <td className="p-6 font-bold">{prog.title}</td>
                <td className="p-6 text-white/60">{prog.host}</td>
                <td className="p-6 text-white/40 text-sm">{prog.day}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderFavorites = () => {
    const favoriteArticles = ARTICLES.filter(a => favorites.includes(a.id));
    const favoritePodcasts = PODCASTS.filter(p => favorites.includes(p.id));

    return (
      <div className="space-y-12">
        <h2 className="text-3xl font-bold">Mes Favoris</h2>
        
        {favoriteArticles.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white/60">Articles</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {favoriteArticles.map(article => (
                <motion.div 
                  key={article.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="group bg-white/5 rounded-3xl overflow-hidden border border-white/5 hover:border-red-500/30 transition-all cursor-pointer relative"
                  onClick={() => setSelectedArticle(article)}
                >
                  <button 
                    onClick={(e) => toggleFavorite(article.id, e)}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md bg-red-600 text-white"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                  <div className="aspect-video overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-red-400 transition-colors">{article.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {favoritePodcasts.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white/60">Podcasts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {favoritePodcasts.map(podcast => (
                <motion.div
                  key={podcast.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => selectPodcast(podcast)}
                  className={`p-4 rounded-3xl border transition-all cursor-pointer flex gap-6 relative group ${
                    playerState.currentPodcast?.id === podcast.id 
                    ? 'bg-red-600/10 border-red-500/30' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }`}
                >
                  <button 
                    onClick={(e) => toggleFavorite(podcast.id, e)}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full backdrop-blur-md bg-red-600 text-white"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={podcast.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0 py-1">
                    <h3 className="font-bold truncate text-lg">{podcast.title}</h3>
                    <p className="text-white/60 text-sm line-clamp-2">{podcast.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {favoriteArticles.length === 0 && favoritePodcasts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-white/30">
            <Heart className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg">Vous n'avez pas encore de favoris.</p>
          </div>
        )}
      </div>
    );
  };

  const renderWeather = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tight">Météo Mamou</h2>
          <p className="text-white/50 text-sm">Prévisions locales en temps réel</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Globe className="w-4 h-4 text-red-500" />
          <span className="text-xs font-bold uppercase tracking-widest">Guinée</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 p-8 rounded-[2rem] bg-gradient-to-br from-red-600/20 to-yellow-600/10 border border-white/10 relative overflow-hidden">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-6xl font-black mb-2">{weather.temp}°C</p>
                <p className="text-xl font-bold text-white/70">{weather.condition}</p>
              </div>
              <Cloud className="w-24 h-24 text-white/20" />
            </div>
            
            <div className="grid grid-cols-3 gap-4 mt-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Humidité</p>
                  <p className="text-sm font-bold">{weather.humidity}%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Wind className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Vent</p>
                  <p className="text-sm font-bold">{weather.windSpeed} km/h</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <Thermometer className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Pression</p>
                  <p className="text-sm font-bold">{weather.pressure} hPa</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Prévisions 5 jours</h3>
          <div className="space-y-4">
            {weather.forecast.map((f, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                <span className="text-sm font-bold w-12">{f.day}</span>
                <Cloud className="w-5 h-5 text-white/40" />
                <span className="text-sm font-bold">{f.temp}°C</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const handleSendDedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dedicationForm.sender || !dedicationForm.message) return;
    
    const newDedication: Dedication = {
      id: Date.now().toString(),
      ...dedicationForm,
      date: new Date().toISOString().split('T')[0]
    };
    
    setDedications([newDedication, ...dedications]);
    setDedicationForm({
      sender: '',
      recipient: '',
      message: '',
      category: DEDICATION_CATEGORIES[0]
    });
  };

  const renderSports = () => (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Sports Mamou</h2>
        <p className="text-white/40 max-w-2xl mx-auto text-lg">
          Toute l'actualité sportive de la région et du pays.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SPORTS_ARTICLES.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-6">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-red-600 text-[10px] font-black uppercase tracking-widest text-white mb-2 inline-block">
                  {article.category}
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderCulture = () => (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Culture & Traditions</h2>
        <p className="text-white/40 max-w-2xl mx-auto text-lg">
          Célébrons ensemble la richesse culturelle de la Moyenne Guinée.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {CULTURE_ARTICLES.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-6">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-yellow-600 text-[10px] font-black uppercase tracking-widest text-white mb-2 inline-block">
                  {article.category}
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderProject2026 = () => (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-black uppercase tracking-widest">
          <Rocket className="w-3 h-3" />
          Vision & Futur
        </div>
        <h2 className="text-6xl font-black uppercase tracking-tighter text-white leading-none">Projet 2026</h2>
        <p className="text-white/40 max-w-3xl mx-auto text-xl leading-relaxed">
          La vision de modernisation et de transformation digitale de la Radio Fraternité FM Mamou (95.0 MHz).
        </p>
      </div>

      {/* Main Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: <Globe className="w-6 h-6" />,
            title: "Rayonnement International",
            desc: "Passer d'une diffusion locale FM à un portail multimédia mondial via le streaming."
          },
          {
            icon: <Cpu className="w-6 h-6" />,
            title: "Modernisation Technique",
            desc: "Transition vers React, Vite et Static Sites pour une expérience fluide."
          },
          {
            icon: <Users className="w-6 h-6" />,
            title: "Engagement Communautaire",
            desc: "Interactions facilitées via WhatsApp et les réseaux sociaux."
          },
          {
            icon: <Zap className="w-6 h-6" />,
            title: "Pérennisation",
            desc: "Systèmes de soutien Mobile Money et offres publicitaires structurées."
          }
        ].map((obj, i) => (
          <div key={i} className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 space-y-4 hover:bg-white/10 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
              {obj.icon}
            </div>
            <h3 className="text-lg font-bold leading-tight">{obj.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed">{obj.desc}</p>
          </div>
        ))}
      </div>

      {/* Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-8">
          <h3 className="text-3xl font-black uppercase tracking-tighter">Le Nouveau Site Web</h3>
          <p className="text-white/60 leading-relaxed">
            Le socle actuel du projet (fraternite-fm-2026-main), une plateforme statique moderne et optimisée.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold">Direct Audio</p>
                <p className="text-sm text-white/40">Intégration du flux Zeno FM pour une écoute 24h/24 sans interruption.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center shrink-0">
                <Tv className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold">Direct Vidéo</p>
                <p className="text-sm text-white/40">Espaces dédiés pour le live Facebook et YouTube depuis le studio.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center shrink-0">
                <Layout className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="font-bold">Gestion de Contenu (CMS)</p>
                <p className="text-sm text-white/40">Utilisation de Decap CMS pour une gestion autonome par l'équipe rédactionnelle.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-10 rounded-[3rem] bg-red-600 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Rocket className="w-64 h-64" />
          </div>
          <div className="relative z-10 space-y-6">
            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">Rejoignez l'aventure</h3>
            <p className="text-white/90 font-medium text-lg leading-relaxed">
              Le Projet 2026 est plus qu'une mise à jour technique, c'est une promesse de proximité et d'excellence pour tous les fils et filles de Mamou, où qu'ils soient dans le monde.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-white text-red-600 font-bold text-sm hover:bg-zinc-100 transition-all shadow-xl flex items-center gap-2">
                Voir sur GitHub <ExternalLink className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 rounded-2xl bg-black/20 text-white font-bold text-sm hover:bg-black/30 transition-all flex items-center gap-2">
                Accès Admin <Layout className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSupport = () => (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Soutenir La Fraternité FM</h2>
        <p className="text-white/40 max-w-2xl mx-auto text-lg">
          Aidez-nous à maintenir une information de qualité et indépendante pour la région de Mamou.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Mobile Money Donations */}
        <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold">Dons Mobile Money</h3>
          </div>
          
          <p className="text-white/60 leading-relaxed">
            Soutenez nos programmes locaux en faisant un don direct via Orange Money ou MTN MoMo. Chaque contribution compte pour le développement de notre média.
          </p>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-between group hover:bg-orange-500/20 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center font-black text-white text-xs">OM</div>
                <div>
                  <p className="font-bold text-white">Orange Money</p>
                  <p className="text-xs text-white/40">622 00 00 00</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-all" />
            </div>

            <div className="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-between group hover:bg-yellow-500/20 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500 flex items-center justify-center font-black text-black text-xs">MTN</div>
                <div>
                  <p className="font-bold text-white">MTN MoMo</p>
                  <p className="text-xs text-white/40">664 00 00 00</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-all" />
            </div>
          </div>
        </div>

        {/* Why Support Us */}
        <div className="p-10 rounded-[3rem] bg-red-600 space-y-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <Globe className="w-64 h-64" />
          </div>
          <div className="relative z-10 space-y-6">
            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">Pourquoi nous soutenir ?</h3>
            <ul className="space-y-4">
              {[
                "Garantir l'indépendance de l'information",
                "Soutenir les journalistes locaux de Mamou",
                "Améliorer la qualité de notre diffusion technique",
                "Développer de nouveaux contenus éducatifs"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/90 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-8 py-4 rounded-2xl bg-white text-red-600 font-bold text-sm hover:bg-zinc-100 transition-all shadow-xl">
              Devenir Partenaire
            </button>
          </div>
        </div>
      </div>

      {/* Advertising Packages */}
      <div className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-yellow-600/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <h3 className="text-2xl font-bold">Offres Publicitaires</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPONSORSHIP_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 flex flex-col h-full group hover:border-white/20 transition-all"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pkg.color} mb-6 flex items-center justify-center shadow-lg`}>
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-2">{pkg.name}</h4>
              <p className="text-red-500 font-black text-lg mb-8">{pkg.price}</p>
              
              <ul className="space-y-4 flex-1">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="text-sm text-white/60 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="mt-10 w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-all">
                Choisir ce pack
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black uppercase tracking-tighter text-white">Équipe Dirigeante</h2>
        <p className="text-white/40 max-w-2xl mx-auto text-lg">
          Le projet est porté par une équipe de professionnels engagés pour le rayonnement de Mamou.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {TEAM_MEMBERS.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/10 mb-6 relative">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer">
                    <Globe className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-1 text-center">
              <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">{member.name}</h3>
              <p className="text-xs font-black uppercase tracking-widest text-white/30">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <Info className="w-48 h-48" />
        </div>
        <div className="relative z-10 space-y-6 max-w-3xl">
          <h3 className="text-3xl font-bold">Notre Engagement</h3>
          <p className="text-white/60 leading-relaxed text-lg">
            Depuis sa création, La Fraternité FM Mamou s'est donnée pour mission d'informer, d'éduquer et de divertir les populations de la ville carrefour et au-delà. Notre équipe travaille sans relâche pour garantir une information de qualité, neutre et constructive.
          </p>
          <div className="flex gap-8 pt-4">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-red-500">24/7</span>
              <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Diffusion</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-red-500">100%</span>
              <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Local</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black text-red-500">12k+</span>
              <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">Auditeurs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDedications = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tight">Dédicaces</h2>
          <p className="text-white/50 text-sm">Envoyez vos messages en direct à l'antenne</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <form onSubmit={handleSendDedication} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-6 sticky top-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Votre Nom</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-red-500/50"
                placeholder="Ex: Amadou Diallo"
                value={dedicationForm.sender}
                onChange={e => setDedicationForm({...dedicationForm, sender: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Pour qui ?</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-red-500/50"
                placeholder="Ex: Mariam"
                value={dedicationForm.recipient}
                onChange={e => setDedicationForm({...dedicationForm, recipient: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Catégorie</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-red-500/50 appearance-none"
                value={dedicationForm.category}
                onChange={e => setDedicationForm({...dedicationForm, category: e.target.value})}
              >
                {DEDICATION_CATEGORIES.map(c => <option key={c} value={c} className="bg-zinc-900">{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Votre Message</label>
              <textarea 
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-red-500/50 resize-none"
                placeholder="Écrivez votre dédicace ici..."
                value={dedicationForm.message}
                onChange={e => setDedicationForm({...dedicationForm, message: e.target.value})}
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/20"
            >
              <Send className="w-4 h-4" /> Envoyer la dédicace
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6">Dédicaces Récentes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dedications.map(d => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={d.id} 
                className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MessageSquare className="w-12 h-12" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-lg bg-red-600/10 text-red-500 text-[10px] font-black uppercase tracking-widest">
                    {d.category}
                  </span>
                  <span className="text-[10px] text-white/30 font-bold">{d.date}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/90 leading-relaxed italic">"{d.message}"</p>
                </div>
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase font-bold">De</span>
                    <span className="text-xs font-bold">{d.sender}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20" />
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-white/40 uppercase font-bold">Pour</span>
                    <span className="text-xs font-bold">{d.recipient || 'Tous'}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderLegal = () => (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-black uppercase tracking-tighter">Mentions Légales</h2>
        <p className="text-white/40 font-bold uppercase tracking-widest">Informations juridiques et protection des données</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-6"
        >
          <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center">
            <Users className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight">Éditeur du site</h3>
          <div className="space-y-4 text-white/60 font-medium leading-relaxed">
            <p><strong>Radio Fraternité FM Mamou</strong></p>
            <p>Adresse: Quartier Poudrière, Mamou, République de Guinée</p>
            <p>Téléphone: +224 629 020 259</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-6"
        >
          <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight">Propriété Intellectuelle</h3>
          <p className="text-white/60 font-medium leading-relaxed">
            Tous les contenus présents sur la radio et le site (logos, émissions, musiques protégées) sont la propriété absolue de Fraternité FM ou de leurs auteurs respectifs.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-10 rounded-[3rem] bg-white/5 border border-white/10 space-y-6 md:col-span-2"
        >
          <div className="w-14 h-14 rounded-2xl bg-red-600/10 flex items-center justify-center">
            <Zap className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight">Protection des Données</h3>
          <p className="text-white/60 font-medium leading-relaxed">
            Nous ne collectons aucune donnée personnelle sensible sans votre accord. Les données issues des dons et contacts sont purement confidentielles.
          </p>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#050505] text-white font-sans selection:bg-red-500/30 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 320 : 100 }}
        className="border-r border-white/5 flex flex-col bg-[#0a0a0a] z-50 relative group/sidebar"
      >
        <div className={`p-8 flex items-center ${isSidebarOpen ? 'gap-4' : 'justify-center'}`}>
          <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/20 shrink-0">
            <Radio className="w-7 h-7 text-white" />
          </div>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-lg font-black tracking-tighter leading-tight">LA FRATERNITÉ</h1>
              <p className="text-[10px] text-red-500 font-bold uppercase tracking-[0.2em]">FM MAMOU 95.0</p>
            </motion.div>
          )}
        </div>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute -right-4 top-10 w-8 h-8 rounded-full bg-red-600 border border-white/10 flex items-center justify-center hover:scale-110 transition-transform z-50 shadow-xl"
        >
          <ChevronLeft className={`w-4 h-4 text-white transition-transform duration-500 ${!isSidebarOpen ? 'rotate-180' : ''}`} />
        </button>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <div className="py-4">
            {isSidebarOpen && (
              <p className="px-4 mb-4 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Menu Principal</p>
            )}
            
            <div className="space-y-1">
              {[
                { id: 'news', icon: Newspaper, label: 'Actualités' },
                { id: 'sports', icon: TrophyIcon, label: 'Sports' },
                { id: 'culture', icon: Palette, label: 'Culture' },
                { id: 'radio', icon: Radio, label: 'Radio Direct' },
                { id: 'tv', icon: Tv, label: 'TV Direct' },
                { id: 'podcasts', icon: Mic2, label: 'Podcasts' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setCurrentView(item.id as ViewType)}
                  className={`w-full flex items-center ${isSidebarOpen ? 'gap-4 px-4' : 'justify-center px-0'} py-3.5 rounded-2xl transition-all group relative ${
                    currentView === item.id 
                      ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${currentView === item.id ? 'text-white' : ''}`} />
                  {isSidebarOpen && <span className="text-sm font-black uppercase tracking-widest">{item.label}</span>}
                  {!isSidebarOpen && (
                    <div className="absolute left-full ml-4 px-3 py-2 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="py-4 border-t border-white/5">
            {isSidebarOpen && (
              <p className="px-4 mb-4 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Interactif</p>
            )}
            <div className="space-y-1">
              {[
                { id: 'schedule', icon: CalendarDays, label: 'Programmes' },
                { id: 'favorites', icon: Heart, label: 'Mes Favoris' },
                { id: 'weather', icon: Cloud, label: 'Météo' },
                { id: 'dedications', icon: MessageSquare, label: 'Dédicaces' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setCurrentView(item.id as ViewType)}
                  className={`w-full flex items-center ${isSidebarOpen ? 'gap-4 px-4' : 'justify-center px-0'} py-3.5 rounded-2xl transition-all group relative ${
                    currentView === item.id 
                      ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  {isSidebarOpen && <span className="text-sm font-black uppercase tracking-widest">{item.label}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="py-4 border-t border-white/5">
            {isSidebarOpen && (
              <p className="px-4 mb-4 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Station</p>
            )}
            <div className="space-y-1">
              {[
                { id: 'team', icon: Users, label: 'L\'Équipe' },
                { id: 'support', icon: HeartHandshake, label: 'Soutenir' },
                { id: 'project2026', icon: Rocket, label: 'Projet 2026' },
                { id: 'legal', icon: ShieldCheck, label: 'Légal' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setCurrentView(item.id as ViewType)}
                  className={`w-full flex items-center ${isSidebarOpen ? 'gap-4 px-4' : 'justify-center px-0'} py-3.5 rounded-2xl transition-all group relative ${
                    currentView === item.id 
                      ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                  {isSidebarOpen && <span className="text-sm font-black uppercase tracking-widest">{item.label}</span>}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="p-6 space-y-4">
          {/* Radio Widget */}
          <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${!isSidebarOpen ? 'flex justify-center' : ''}`}>
            {isSidebarOpen ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                    <Radio className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">En Direct</p>
                    <p className="text-xs font-bold truncate">La Fraternité FM</p>
                  </div>
                </div>
                <button 
                  onClick={togglePlay}
                  className="w-full py-2 rounded-xl bg-red-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  {playerState.isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {playerState.isPlaying ? 'Pause' : 'Écouter'}
                </button>
              </div>
            ) : (
              <button 
                onClick={togglePlay}
                className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                {playerState.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            )}
          </div>

          <button 
            onClick={openWhatsApp}
            className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-green-600/10 border border-green-600/20 text-green-500 transition-all hover:bg-green-600/20 ${!isSidebarOpen ? 'px-0' : ''}`}
          >
            <MessageCircle className="w-5 h-5" />
            {isSidebarOpen && <span className="text-xs font-black uppercase tracking-widest">WhatsApp</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative bg-[#050505]">
        {/* Atmosphere */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-yellow-600/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        {/* Header */}
        <header className="h-14 px-10 flex items-center justify-between border-b border-white/5 z-20 bg-[#050505]/50 backdrop-blur-xl">
          <div className="relative w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-red-500 transition-colors" />
            <input 
              type="text" 
              placeholder="RECHERCHER..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-red-500/50 focus:bg-white/10 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-4 cursor-pointer group"
              onClick={() => setCurrentView('weather')}
            >
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Mamou, Guinée</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white/40 group-hover:text-white transition-colors">{weather.temp}°C • {weather.condition}</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-red-500/50 transition-all">
                <Cloud className="w-5 h-5 text-white/40 group-hover:text-red-500 transition-colors" />
              </div>
            </div>

            <div className="h-10 w-px bg-white/5" />

            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Heure Locale</span>
              <span className="text-xl font-black tracking-tighter text-white">
                {currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </header>

        {/* News Ticker */}
        {renderNewsTicker()}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-10 z-10 custom-scrollbar scroll-smooth">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              {currentView === 'news' && renderNews()}
              {currentView === 'radio' && renderRadio()}
              {currentView === 'tv' && renderTV()}
              {currentView === 'podcasts' && renderPodcasts()}
              {currentView === 'schedule' && renderSchedule()}
              {currentView === 'favorites' && renderFavorites()}
              {currentView === 'weather' && renderWeather()}
              {currentView === 'dedications' && renderDedications()}
              {currentView === 'team' && renderTeam()}
              {currentView === 'support' && renderSupport()}
              {currentView === 'project2026' && renderProject2026()}
              {currentView === 'sports' && renderSports()}
              {currentView === 'culture' && renderCulture()}
              {currentView === 'legal' && renderLegal()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Player Bar */}
        <motion.footer 
          animate={{ height: isPlayerExpanded ? '100%' : '48px' }}
          className={`bg-[#0a0a0a] border-t border-white/5 z-[60] relative overflow-hidden flex flex-col ${isPlayerExpanded ? 'fixed inset-0' : ''}`}
        >
          {/* Background Image for Expanded Player */}
          {isPlayerExpanded && (
            <div className="absolute inset-0 z-0">
              <img 
                src={playerState.currentPodcast?.image || playerState.currentStation?.favicon} 
                className="w-full h-full object-cover opacity-20 blur-3xl scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505] to-[#050505]" />
            </div>
          )}

          <div className={`flex-1 flex ${isPlayerExpanded ? 'flex-col items-center justify-center p-10 md:p-20' : 'items-center justify-between px-10'} relative z-10`}>
            {/* Left: Info */}
            <div className={`flex items-center ${isPlayerExpanded ? 'flex-col text-center mb-12' : 'gap-6 w-1/3'}`}>
              {(playerState.currentStation || playerState.currentPodcast) ? (
                <>
                  <motion.div 
                    layout
                    className={`${isPlayerExpanded ? 'w-64 h-64 md:w-96 md:h-96 mb-10' : 'w-7 h-7'} rounded-md overflow-hidden bg-white/5 shadow-2xl border border-white/10`}
                  >
                    <img 
                      src={playerState.currentPodcast?.image || playerState.currentStation?.favicon} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <div className="min-w-0">
                    <motion.h4 layout className={`${isPlayerExpanded ? 'text-4xl md:text-6xl' : 'text-base'} font-black uppercase tracking-tighter truncate mb-2`}>
                      {playerState.currentPodcast?.title || playerState.currentStation?.name}
                    </motion.h4>
                    <motion.p layout className={`${isPlayerExpanded ? 'text-lg' : 'text-[10px]'} text-red-500 font-black uppercase tracking-[0.3em]`}>
                      {playerState.currentPodcast ? 'Podcast' : 'Radio Direct'}
                    </motion.p>
                  </div>
                  {!isPlayerExpanded && <Visualizer isPlaying={playerState.isPlaying} />}
                </>
              ) : (
                <div className="text-xs font-black uppercase tracking-widest text-white/20">Aucun média sélectionné</div>
              )}
            </div>

            {/* Center: Controls */}
            <div className={`flex flex-col items-center ${isPlayerExpanded ? 'w-full max-w-2xl' : 'gap-3 w-1/3'}`}>
              <div className={`flex items-center ${isPlayerExpanded ? 'gap-12 mb-10' : 'gap-8'}`}>
                <button 
                  onClick={() => skip(-10)}
                  className={`transition-all hover:scale-110 ${playerState.currentPodcast ? 'text-white/40 hover:text-white' : 'text-white/5 cursor-not-allowed'}`}
                  disabled={!playerState.currentPodcast}
                >
                  <SkipBack className={isPlayerExpanded ? 'w-10 h-10' : 'w-3.5 h-3.5'} />
                </button>
                <button 
                  onClick={togglePlay}
                  className={`${isPlayerExpanded ? 'w-24 h-24' : 'w-7 h-7'} rounded-md bg-red-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-red-600/40 group`}
                >
                  {playerState.isPlaying ? (
                    <Pause className={`${isPlayerExpanded ? 'w-10 h-10' : 'w-3.5 h-3.5'} fill-current`} />
                  ) : (
                    <Play className={`${isPlayerExpanded ? 'w-10 h-10' : 'w-3.5 h-3.5'} fill-current ml-0.5`} />
                  )}
                </button>
                <button 
                  onClick={() => skip(10)}
                  className={`transition-all hover:scale-110 ${playerState.currentPodcast ? 'text-white/40 hover:text-white' : 'text-white/5 cursor-not-allowed'}`}
                  disabled={!playerState.currentPodcast}
                >
                  <SkipForward className={isPlayerExpanded ? 'w-10 h-10' : 'w-3.5 h-3.5'} />
                </button>
              </div>
              
              {playerState.currentPodcast && (
                <div className="w-full flex items-center gap-4">
                  <span className="text-[10px] font-black text-white/30 w-12 text-right">{formatTime(playerState.currentTime)}</span>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full relative group cursor-pointer overflow-hidden">
                    <input 
                      type="range" 
                      min="0" 
                      max={playerState.duration || 0} 
                      step="0.1"
                      value={playerState.currentTime}
                      onChange={handleProgressChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div 
                      className="absolute inset-y-0 left-0 bg-red-600 transition-all"
                      style={{ width: `${(playerState.currentTime / (playerState.duration || 1)) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-black text-white/30 w-12">{formatTime(playerState.duration)}</span>
                </div>
              )}
            </div>

            {/* Right: Volume & Actions */}
            <div className={`flex items-center ${isPlayerExpanded ? 'mt-12 gap-10' : 'justify-end gap-6 w-1/3'}`}>
              <div className="flex items-center gap-4">
                <button onClick={toggleMute} className="text-white/30 hover:text-white transition-colors">
                  {playerState.isMuted || playerState.volume === 0 ? (
                    <VolumeX className={isPlayerExpanded ? 'w-8 h-8' : 'w-3.5 h-3.5'} />
                  ) : (
                    <Volume2 className={isPlayerExpanded ? 'w-8 h-8' : 'w-3.5 h-3.5'} />
                  )}
                </button>
                {!isPlayerExpanded && (
                  <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden relative group cursor-pointer">
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.01"
                      value={playerState.isMuted ? 0 : playerState.volume}
                      onChange={handleVolumeChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div 
                      className="absolute inset-y-0 left-0 bg-white/20 group-hover:bg-red-600 transition-all"
                      style={{ width: `${(playerState.isMuted ? 0 : playerState.volume) * 100}%` }}
                    />
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => setIsPlayerExpanded(!isPlayerExpanded)}
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white hover:border-red-500/50 transition-all"
              >
                {isPlayerExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </motion.footer>
      </main>

      {/* Article Modal */}
      {renderArticleModal()}
    </div>
  );
}
