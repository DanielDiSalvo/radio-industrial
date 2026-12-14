"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type AudioTrack = {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string | null;
};

export const demoTrack: AudioTrack = {
  id: "suicide-commando-murder",
  title: "Murder",
  artist: "Suicide Commando",
  src: "/audio/demo-industrial.mp3",
  cover: "/images/stored-images.jpg",
};

type RadioContextValue = {
  isPlayerOpen: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  error: string | null;
  currentTime: number;
  duration: number;
  analyser: AnalyserNode | null;
  currentTrack: AudioTrack;
  playTrack: (track: AudioTrack) => void;
  startListening: () => void;
  stopListening: () => void;
  togglePlayback: () => void;
  setVolume: (volume: number) => void;
  seek: (seconds: number) => void;
};

type AudioGraph = {
  context: AudioContext;
  source: MediaElementAudioSourceNode;
  analyser: AnalyserNode;
};

const RadioContext = createContext<RadioContextValue | null>(null);

export default function RadioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRequestRef = useRef(0);
  const isStartingRef = useRef(false);
  const audioGraphRef = useRef<AudioGraph | null>(null);
  const currentTrackRef = useRef<AudioTrack>(demoTrack);

  const [currentTrack, setCurrentTrack] = useState<AudioTrack>(demoTrack);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, updateVolume] = useState(70);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    // La fuente se administra desde el provider para poder cambiarla
    // e iniciar la reproducción directamente desde el clic del usuario.
    audio.src = currentTrackRef.current.src;
    audio.load();
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  function setVolume(value: number) {
    if (!Number.isFinite(value)) return;

    updateVolume(Math.max(0, Math.min(100, value)));
  }

  function getAudioGraph(audio: HTMLAudioElement): AudioGraph {
    if (audioGraphRef.current) {
      return audioGraphRef.current;
    }

    const context = new AudioContext();
    const source = context.createMediaElementSource(audio);
    const analyserNode = context.createAnalyser();

    analyserNode.fftSize = 2048;
    analyserNode.smoothingTimeConstant = 0.8;
    analyserNode.minDecibels = -90;
    analyserNode.maxDecibels = -10;

    source.connect(analyserNode);
    analyserNode.connect(context.destination);

    const graph = {
      context,
      source,
      analyser: analyserNode,
    };

    audioGraphRef.current = graph;
    setAnalyser(analyserNode);

    return graph;
  }

  async function playAudio() {
    const audio = audioRef.current;

    if (!audio) return;

    setIsPlayerOpen(true);
    setError(null);

    if (!audio.paused || isStartingRef.current) return;

    if (audio.ended) {
      audio.currentTime = 0;
      setCurrentTime(0);
    }

    // Permite reintentar si la carga anterior falló.
    if (audio.error) {
      audio.load();
    }

    const requestId = ++playRequestRef.current;

    isStartingRef.current = true;
    setIsLoading(true);

    try {
      const graph = getAudioGraph(audio);

      await Promise.all([graph.context.resume(), audio.play()]);
    } catch (playError) {
      // Una solicitud anterior no debe modificar el audio seleccionado.
      if (requestId !== playRequestRef.current) return;

      audio.pause();
      setIsLoading(false);
      setIsPlaying(false);

      if (
        playError instanceof DOMException &&
        playError.name === "AbortError"
      ) {
        return;
      }

      setError("No pudimos reproducir el audio. Intentá nuevamente.");
    } finally {
      if (requestId === playRequestRef.current) {
        isStartingRef.current = false;
      }
    }
  }

  function startListening() {
    void playAudio();
  }

  function pauseAudio() {
    playRequestRef.current += 1;
    isStartingRef.current = false;

    audioRef.current?.pause();

    setIsPlaying(false);
    setIsLoading(false);
  }

  function playTrack(track: AudioTrack) {
    const audio = audioRef.current;

    if (!audio) return;

    const selectedTrack = currentTrackRef.current;
    const isSameTrack =
      selectedTrack.id === track.id && selectedTrack.src === track.src;

    // Si ya está seleccionado, conserva la posición y reanuda.
    if (isSameTrack) {
      startListening();
      return;
    }

    pauseAudio();

    currentTrackRef.current = track;
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    setError(null);

    // Conservamos el mismo elemento de audio y el mismo analizador.
    audio.src = track.src;
    audio.load();

    void playAudio();
  }

  function stopListening() {
    pauseAudio();

    const audio = audioRef.current;

    if (audio && audio.readyState > 0) {
      audio.currentTime = 0;
    }

    setCurrentTime(0);
    setIsPlayerOpen(false);
    setError(null);
  }

  function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) return;

    if (!audio.paused || isStartingRef.current) {
      pauseAudio();
      return;
    }

    startListening();
  }

  function seek(seconds: number) {
    const audio = audioRef.current;

    if (
      !audio ||
      !Number.isFinite(seconds) ||
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    const nextTime = Math.max(0, Math.min(audio.duration, seconds));

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }

  return (
    <RadioContext.Provider
      value={{
        currentTrack,
        isPlayerOpen,
        isPlaying,
        isLoading,
        volume,
        error,
        currentTime,
        duration,
        analyser,
        playTrack,
        seek,
        startListening,
        stopListening,
        togglePlayback,
        setVolume,
      }}
    >
      <audio
        ref={audioRef}
        preload="metadata"
        playsInline
        onPlaying={(event) => {
          const audio = event.currentTarget;

          if (!audio.paused) {
            setIsPlaying(true);
            setIsLoading(false);
            setError(null);
          }

          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
        }}
        onWaiting={(event) => {
          if (!event.currentTarget.paused) {
            setIsLoading(true);
          }
        }}
        onPause={(event) => {
          // Ignora una pausa anterior si ya arrancó otro audio.
          if (event.currentTarget.paused) {
            setIsPlaying(false);

            if (!isStartingRef.current) {
              setIsLoading(false);
            }
          }
        }}
        onEnded={(event) => {
          if (!event.currentTarget.ended) return;

          isStartingRef.current = false;
          setIsPlaying(false);
          setIsLoading(false);
        }}
        onError={(event) => {
          if (!event.currentTarget.error) return;

          playRequestRef.current += 1;
          isStartingRef.current = false;

          setIsPlaying(false);
          setIsLoading(false);
          setError(
            "No pudimos cargar el audio. Revisá que el archivo esté disponible.",
          );
        }}
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;

          setDuration(Number.isFinite(value) ? value : 0);
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;

          setDuration(Number.isFinite(value) ? value : 0);
        }}
        onTimeUpdate={(event) => {
          setCurrentTime(event.currentTarget.currentTime);
        }}
        onSeeked={(event) => {
          setCurrentTime(event.currentTarget.currentTime);
        }}
      />

      {children}

      {error && (
        <div
          role="alert"
          className="border-t border-accent bg-background px-5 py-4 text-center text-sm text-foreground"
        >
          {error}
        </div>
      )}
    </RadioContext.Provider>
  );
}

export function useRadio() {
  const context = useContext(RadioContext);

  if (context === null) {
    throw new Error("useRadio debe usarse dentro de RadioProvider");
  }

  return context;
}
