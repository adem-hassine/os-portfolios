import { BeethovenImage } from '@/assets/images';
import React, { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export interface Track {
  title: string;
  artist: string;
  src: string;
  image: string;
  background: string;
}

export interface AudioState {
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  currentTrackIndex: number;
}

export interface AudioControls {
  play: () => Promise<void>;
  pause: () => void;
  toggle: () => Promise<void>;
  setVolume: (value: number) => void;
  toggleMute: () => void;
  nextTrack: () => Promise<void>;
  prevTrack: () => Promise<void>;
  seek: (time: number) => void;
}

interface AudioContextType {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  audioState: AudioState;
  controls: AudioControls;
  tracks: Track[];
  currentTrack: Track;
}

// Default tracks
const defaultTracks: Track[] = [
  {
    title: 'Symphony No. 5',
    artist: 'Ludwig van Beethoven',
    src: '/sounds/music/sample-track.mp3',
    image: BeethovenImage,
    background: 'blue',
  },
];

// Create the context
const AudioContext = createContext<AudioContextType | undefined>(undefined);

// Audio Provider Component
export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastVolumeRef = useRef(100);
  const shouldAutoPlayRef = useRef(false);

  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    volume: 100,
    currentTime: 0,
    duration: 0,
    isMuted: false,
    currentTrackIndex: 0,
  });

  const currentTrack = defaultTracks[audioState.currentTrackIndex];

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setAudioState(prev => ({
        ...prev,
        currentTime: audio.currentTime,
        duration: audio.duration || 0,
      }));
    };

    const handleEnded = () => {
      controls.nextTrack();
    };

    const handleLoadedMetadata = async () => {
      setAudioState(prev => ({
        ...prev,
        duration: audio.duration || 0,
      }));

      // Auto-play if we should continue playing after track change
      if (shouldAutoPlayRef.current) {
        shouldAutoPlayRef.current = false;
        try {
          await audio.play();
          setAudioState(prev => ({ ...prev, isPlaying: true }));
        } catch (error) {
          console.error('Error auto-playing after track change:', error);
        }
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [audioState.currentTrackIndex]);

  // Update audio volume when state changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioState.volume / 100;
    }
  }, [audioState.volume]);

  // Audio controls
  const controls: AudioControls = {
    play: async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setAudioState(prev => ({ ...prev, isPlaying: true }));
        } catch (error) {
          console.error('Error playing audio:', error);
        }
      }
    },

    pause: () => {
      if (audioRef.current) {
        audioRef.current.pause();
        setAudioState(prev => ({ ...prev, isPlaying: false }));
      }
    },

    toggle: async () => {
      if (audioState.isPlaying) {
        controls.pause();
      } else {
        await controls.play();
      }
    },

    setVolume: (value: number) => {
      setAudioState(prev => ({ ...prev, volume: value, isMuted: false }));
    },

    toggleMute: () => {
      if (audioState.isMuted) {
        setAudioState(prev => ({
          ...prev,
          isMuted: false,
          volume: lastVolumeRef.current,
        }));
      } else {
        lastVolumeRef.current = audioState.volume;
        setAudioState(prev => ({
          ...prev,
          isMuted: true,
          volume: 0,
        }));
      }
    },

    nextTrack: async () => {
      const wasPlaying = audioState.isPlaying;
      const nextIndex = (audioState.currentTrackIndex + 1) % defaultTracks.length;

      // Set flag to auto-play if music was playing
      shouldAutoPlayRef.current = wasPlaying;

      setAudioState(prev => ({
        ...prev,
        currentTrackIndex: nextIndex,
        currentTime: 0,
        isPlaying: false, // Will be set to true in handleLoadedMetadata if needed
      }));
    },

    prevTrack: async () => {
      const wasPlaying = audioState.isPlaying;
      const prevIndex = (audioState.currentTrackIndex - 1 + defaultTracks.length) % defaultTracks.length;

      // Set flag to auto-play if music was playing
      shouldAutoPlayRef.current = wasPlaying;

      setAudioState(prev => ({
        ...prev,
        currentTrackIndex: prevIndex,
        currentTime: 0,
        isPlaying: false, // Will be set to true in handleLoadedMetadata if needed
      }));
    },

    seek: (time: number) => {
      if (audioRef.current) {
        audioRef.current.currentTime = time;
        setAudioState(prev => ({ ...prev, currentTime: time }));
      }
    },
  };

  return (
    <AudioContext.Provider
      value={{
        audioRef,
        audioState,
        controls,
        tracks: defaultTracks,
        currentTrack,
      }}
    >
      {children}
      {/* Hidden audio element */}
      <audio ref={audioRef} src={currentTrack.src} preload="metadata" />
    </AudioContext.Provider>
  );
};

// Custom hook to use the audio context
export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
};
