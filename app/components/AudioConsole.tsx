"use client";

import { useId } from "react";
import { useRadio } from "./RadioProvider";
import SignalMeter from "./SignalMeter";

type AudioConsoleProps = {
  isPlaying: boolean;
  volume: number;
  onTogglePlayback: () => void;
  onVolumeChange: (volume: number) => void;
};

const waveform = Array.from(
  { length: 120 },
  (_, index) => 8 + ((index * 37 + index * index * 13) % 65),
);

function formatTime(seconds: number) {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainingSeconds = total % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(remainingSeconds).padStart(2, "0");

  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export default function AudioConsole({
  isPlaying,
  volume,
  onTogglePlayback,
  onVolumeChange,
}: AudioConsoleProps) {
  const titleId = useId();
  const volumeId = useId();

  const { currentTrack, currentTime, duration, isLoading, seek } = useRadio();

  const canSeek = Number.isFinite(duration) && duration > 0;

  const position = canSeek ? Math.max(0, Math.min(currentTime, duration)) : 0;

  const status = isLoading
    ? isPlaying
      ? "Reconectando…"
      : "Cargando audio…"
    : isPlaying
      ? "Reproduciendo demo"
      : "En pausa";

  return (
    <section
      aria-labelledby={titleId}
      className="border-b border-border bg-background px-5 py-8 lg:px-8"
    >
      <div
        className="relative isolate mx-auto max-w-7xl border border-foreground/20 p-6 shadow-[inset_0_0_0_5px_#0008,0_0_0_3px_#090a0a,0_0_0_4px_#292d2c,0_16px_40px_#0009] sm:p-8"
        style={{
          backgroundColor: "#090909",
          backgroundImage:
            "linear-gradient(#0001, #0001), url('/images/metal-texture-rust.png')",
          backgroundSize: "auto, 640px 640px",
          backgroundBlendMode: "normal, luminosity",
        }}
      >
        {/* Tornillos decorativos. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 flex flex-col justify-between"
        >
          {[0, 1].map((row) => (
            <div key={row} className="flex justify-between">
              {[0, 1].map((column) => (
                <span
                  key={column}
                  className="flex size-3 items-center justify-center rounded-full border border-foreground/25 bg-black shadow-[inset_0_1px_2px_#ffffff40,0_1px_2px_#000]"
                >
                  <span className="h-px w-2 -rotate-45 bg-foreground/55" />
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_160px_180px]">
          {/* Reproducción y posición. */}
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
              Static Ritual / Consola de audio
            </p>

            <p className="mt-4 break-words text-sm text-muted">
              {currentTrack.artist}
            </p>

            <h2
              id={titleId}
              className="mt-2 break-words font-display text-2xl font-semibold sm:text-3xl"
            >
              {currentTrack.title}
            </h2>

            <div className="mt-5 flex items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onTogglePlayback}
                aria-label={
                  isLoading
                    ? "Cancelar carga y pausar audio"
                    : isPlaying
                      ? "Pausar demo"
                      : "Reproducir demo"
                }
                className="flex size-16 shrink-0 items-center justify-center rounded-full border border-accent bg-accent text-2xl text-black shadow-[inset_0_1px_0_#ffffff30,0_4px_12px_#0008] transition-colors hover:bg-accent-hover sm:size-20"
              >
                {isLoading ? (
                  <span
                    aria-hidden="true"
                    className="size-6 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
                  />
                ) : (
                  <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
                )}
              </button>

              <div className="min-w-0 flex-1">
                {/* Onda decorativa; no representa el archivo de audio. */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 80"
                  preserveAspectRatio="none"
                  className={`h-16 w-full transition-colors ${
                    isPlaying ? "text-accent" : "text-muted"
                  }`}
                >
                  {waveform.map((height, index) => (
                    <rect
                      key={index}
                      x={index * 5}
                      y={(80 - height) / 2}
                      width="2"
                      height={height}
                      rx="1"
                      fill="currentColor"
                    />
                  ))}
                </svg>

                <div className="mt-2 flex items-center justify-between gap-3 font-mono text-[10px] tabular-nums text-muted">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

                <input
                  type="range"
                  aria-label="Posición de reproducción"
                  aria-valuetext={`${formatTime(position)} de ${formatTime(duration)}`}
                  min={0}
                  max={canSeek ? duration : 1}
                  step={0.1}
                  value={position}
                  disabled={!canSeek}
                  onChange={(event) => seek(Number(event.target.value))}
                  className="h-11 w-full accent-accent disabled:opacity-40"
                />
              </div>
            </div>

            <p
              role="status"
              className="mt-4 font-mono text-[10px] uppercase leading-5 tracking-wider text-muted"
            >
              {status}
            </p>
          </div>

          {/* Volumen. */}
          <div className="border-t border-foreground/15 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <label
              htmlFor={volumeId}
              className="block font-mono text-[10px] uppercase tracking-widest text-muted"
            >
              Volumen · {volume}%
            </label>

            <div className="mt-4 flex items-center gap-5 lg:flex-col">
              <div
                aria-hidden="true"
                className="flex size-20 shrink-0 items-center justify-center rounded-full p-[3px]"
                style={{
                  background: `conic-gradient(
                    from 225deg,
                    var(--accent) 0deg ${volume * 2.7}deg,
                    var(--border) ${volume * 2.7}deg 270deg,
                    transparent 270deg 360deg
                  )`,
                }}
              >
                <div className="relative size-full rounded-full border border-foreground/20 bg-[radial-gradient(circle_at_35%_30%,#303333,#050606_70%)] shadow-[inset_0_1px_2px_#ffffff20,0_3px_8px_#000]">
                  <span
                    className="absolute inset-1"
                    style={{
                      transform: `rotate(${-135 + volume * 2.7}deg)`,
                    }}
                  >
                    <span className="absolute top-1 left-1/2 h-4 w-0.5 -translate-x-1/2 bg-foreground" />
                  </span>
                </div>
              </div>

              <input
                id={volumeId}
                type="range"
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={(event) => onVolumeChange(Number(event.target.value))}
                className="h-11 w-full min-w-0 accent-accent"
              />
            </div>
          </div>

          {/* Espectro real del audio. */}
          <SignalMeter />
        </div>
      </div>
    </section>
  );
}
