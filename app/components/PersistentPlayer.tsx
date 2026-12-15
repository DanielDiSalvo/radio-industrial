"use client";

import Image from "next/image";
import { useId } from "react";
import { useRadio } from "./RadioProvider";

function formatTime(seconds: number) {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainingSeconds = total % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(remainingSeconds).padStart(2, "0");

  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export default function PersistentPlayer() {
  const volumeId = useId();

  const {
    currentTrack,
    isPlayerOpen,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    togglePlayback,
    stopListening,
    setVolume,
    seek,
  } = useRadio();

  if (!isPlayerOpen) return null;

  const canSeek = Number.isFinite(duration) && duration > 0;

  const position = canSeek ? Math.max(0, Math.min(currentTime, duration)) : 0;

  const status = isLoading
    ? isPlaying
      ? "Reconectando…"
      : "Cargando audio…"
    : isPlaying
      ? "Reproduciendo"
      : "En pausa";

  return (
    <>
      {/* Misma altura que la barra, incluido el área segura. */}
      <div
        aria-hidden="true"
        className="h-[calc(8rem+1px+env(safe-area-inset-bottom))]"
      />

      <section
        aria-label="Reproductor de audio persistente"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-accent pb-[env(safe-area-inset-bottom)] shadow-[inset_0_1px_0_#ffffff10,0_-12px_40px_#000b]"
        style={{
          backgroundColor: "#090909",
          backgroundBlendMode: "normal, luminosity",
          backgroundImage:
            "linear-gradient(#0005, #0005), url('/images/metal-texture-rust.png')",
          backgroundSize: "auto, 640px 640px",
        }}
      >
        <div className="relative mx-auto flex h-32 max-w-7xl flex-col justify-center gap-2 px-4 sm:px-6 lg:px-8">
          {/* Tornillos fuera del área de los controles. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 inset-x-1 hidden flex-col justify-between lg:flex"
          >
            {[0, 1].map((row) => (
              <div key={row} className="flex justify-between">
                {[0, 1].map((column) => (
                  <span
                    key={column}
                    className="flex size-2.5 items-center justify-center rounded-full border border-foreground/25 bg-black shadow-[inset_0_1px_2px_#ffffff40]"
                  >
                    <span className="h-px w-1.5 -rotate-45 bg-foreground/50" />
                  </span>
                ))}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden border border-foreground/20 bg-black">
              {currentTrack.cover ? (
                <Image
                  src={currentTrack.cover}
                  alt={`Portada de ${currentTrack.title}, de ${currentTrack.artist}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="font-display text-xl text-accent"
                >
                  SR
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg font-semibold">
                {currentTrack.title}
              </p>

              <p className="truncate text-xs text-muted">
                {currentTrack.artist}
              </p>

              <p
                role="status"
                className="truncate font-mono text-[9px] uppercase tracking-wider text-accent"
              >
                {status}
              </p>
            </div>

            <div className="hidden w-32 shrink-0 md:block">
              <label
                htmlFor={volumeId}
                className="font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                Volumen · {volume}%
              </label>

              <input
                id={volumeId}
                type="range"
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                className="block h-8 w-full accent-accent"
              />
            </div>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isLoading
                  ? "Cancelar carga y pausar audio"
                  : isPlaying
                    ? "Pausar audio"
                    : "Reproducir audio"
              }
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-accent bg-accent text-lg text-white shadow-[inset_0_1px_0_#ffffff30,0_3px_8px_#0008] transition-colors hover:bg-accent-hover"
            >
              {isLoading ? (
                <span
                  aria-hidden="true"
                  className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                />
              ) : (
                <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
              )}
            </button>

            <button
              type="button"
              onClick={stopListening}
              aria-label="Cerrar reproductor y detener audio"
              className="flex size-11 shrink-0 items-center justify-center text-2xl text-muted transition-colors hover:text-foreground"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-center font-mono text-[10px] tabular-nums text-muted">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              aria-label="Posición del audio"
              aria-valuetext={`${formatTime(position)} de ${formatTime(duration)}`}
              min={0}
              max={canSeek ? duration : 1}
              step={0.1}
              value={position}
              disabled={!canSeek}
              onChange={(event) => seek(Number(event.target.value))}
              className="h-11 min-w-0 flex-1 accent-accent disabled:opacity-40"
            />

            <span className="w-12 shrink-0 text-center font-mono text-[10px] tabular-nums text-muted">
              {formatTime(duration)}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
