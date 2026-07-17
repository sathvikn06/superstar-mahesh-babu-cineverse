import React, { useState, useEffect, useRef } from 'react';
import YouTube, { YouTubeEvent, YouTubePlayer } from 'react-youtube';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Rewind, FastForward, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface CinematicPlayerProps {
  videoId: string;
  frameStyle: string;
  onClose?: () => void;
  autoPlay?: boolean;
}

export function CinematicPlayer({ videoId, frameStyle, onClose, autoPlay = false }: CinematicPlayerProps) {
  const [player, setPlayer] = useState<YouTubePlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(autoPlay);
  const [duration, setDuration] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: number;
    if (isPlaying && player) {
      interval = setInterval(async () => {
        const currentTime = await player.getCurrentTime();
        const totalTime = await player.getDuration();
        if (totalTime > 0) {
           setProgress((currentTime / totalTime) * 100);
           setDuration(totalTime);
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, player]);

  const onReady = (event: YouTubeEvent) => {
    setPlayer(event.target);
    if (autoPlay) {
      setIsMuted(true);
      event.target.playVideo();
    }
  };

  const onStateChange = (event: YouTubeEvent) => {
    // 1 is playing, 2 is paused, 0 is ended
    if (event.data === 1) setIsPlaying(true);
    if (event.data === 2 || event.data === 0) setIsPlaying(false);
  };

  const handlePlayPause = () => {
    if (!player) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const handleMute = () => {
    if (!player) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const seek = (seconds: number) => {
    if (!player) return;
    player.getCurrentTime().then((time: number) => {
      player.seekTo(time + seconds, true);
    });
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!player || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = clickX / rect.width;
    player.seekTo(pct * duration, true);
  };

  const frameClasses = {
    'action-metal': 'border-4 border-zinc-700 shadow-[0_0_50px_rgba(255,165,0,0.3)] bg-zinc-900',
    'corporate-glass': 'border border-white/20 backdrop-blur-xl shadow-[0_0_40px_rgba(59,130,246,0.3)] bg-slate-900/40 rounded-xl',
    'rustic-stone': 'border-8 border-emerald-950/80 shadow-[0_0_30px_rgba(16,185,129,0.2)] bg-stone-900 rounded-sm',
  }[frameStyle] || 'border-2 border-white/10 shadow-2xl bg-black rounded-lg';

  return (
    <div className="relative w-full max-w-5xl mx-auto aspect-video group">
        <div className={cn("absolute inset-0 overflow-hidden", frameClasses)}>
            <div className="w-full h-full pointer-events-none opacity-0" /> {/* Spacer */}
             <YouTube
                videoId={videoId}
                onReady={onReady}
                onStateChange={onStateChange}
                opts={{
                    width: '100%',
                    height: '100%',
                    playerVars: {
                        autoplay: autoPlay ? 1 : 0,
                        mute: autoPlay ? 1 : 0,
                        controls: 0,
                        rel: 0,
                        modestbranding: 1,
                        playsinline: 1,
                        disablekb: 1,
                        fs: 0,
                    },
                }}
                className="absolute inset-0 w-full h-full object-cover z-0"
                iframeClassName="w-full h-full pointer-events-none" // prevent clicking inner iframe
            />
        </div>

        {/* Custom Overlay Controls */}
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-6 pointer-events-none">
            
            <div className="w-full bg-white/20 h-1.5 rounded-full mb-6 cursor-pointer pointer-events-auto hover:h-2.5 transition-all overflow-hidden" onClick={handleProgressClick}>
                <motion.div 
                    className="h-full bg-white"
                    style={{ width: `${progress}%` }}
                    layout
                />
            </div>

            <div className="flex items-center justify-between pointer-events-auto">
                <div className="flex items-center space-x-6 text-white">
                    <button onClick={handlePlayPause} className="hover:scale-110 transition-transform">
                        {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current" />}
                    </button>
                    
                    <button onClick={() => seek(-10)} className="hover:text-gray-300 transition-colors">
                        <Rewind className="w-6 h-6" />
                    </button>
                    
                    <button onClick={() => seek(10)} className="hover:text-gray-300 transition-colors">
                        <FastForward className="w-6 h-6" />
                    </button>

                    <button onClick={handleMute} className="hover:text-gray-300 transition-colors">
                        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </button>
                </div>

                {onClose && (
                    <button onClick={onClose} className="text-white/70 hover:text-white transition-colors bg-black/40 p-2 rounded-full backdrop-blur-sm">
                        <X className="w-6 h-6" />
                    </button>
                )}
            </div>
        </div>
    </div>
  );
}
