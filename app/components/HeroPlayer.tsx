"use client";

import Image from "next/image";
import { useId } from "react";
import { useRadio } from "./RadioProvider";

export default function HeroPlayer() {
  const titleId = useId();

  const {
    currentTrack,
    isPlayerOpen,
    isPlaying,
    isLoading,
    stopListening,
    togglePlayback,
  } = useRadio();

  if (!isPlayerOpen) return null;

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
      className="w-full min-w-0 shadow-[0_18px_45px_#000b]"
      style={{
        borderStyle: "solid",
        borderColor: "transparent",
        borderWidth: "clamp(24px, 3vw, 40px)",
        borderImageSource: "url('/images/rack-frame.png')",
        borderImageSlice: "120 140",
        borderImageWidth: 1,
        borderImageRepeat: "stretch",
        backgroundColor: "#090909",
        backgroundBlendMode: "normal, luminosity",
        backgroundImage:
          "linear-gradient(#0001, #0001), url('/images/metal-texture-rust.png')",
        backgroundSize: "auto, 640px 640px",
        backgroundClip: "padding-box",
      }}
    >
      <div className="px-3 py-2 sm:px-4 sm:py-3">
        <div className="flex items-center justify-between gap-3 border-b border-foreground/20 pb-3">
          <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent"
            />
            Demo
          </span>

          <button
            type="button"
            onClick={stopListening}
            aria-label="Cerrar reproductor y detener audio"
            className="flex min-h-11 min-w-11 items-center justify-center gap-3 font-mono text-[9px] uppercase text-muted transition-colors hover:text-foreground"
          >
            <span className="hidden sm:inline">Cerrar y detener</span>

            <span aria-hidden="true" className="text-2xl">
              ×
            </span>
          </button>
        </div>

        <h2
          id={titleId}
          className="border-b border-foreground/20 py-5 font-display text-2xl font-bold uppercase leading-tight sm:text-3xl"
        >
          Sesión industrial
        </h2>

        <div className="flex items-center gap-4 py-6 sm:gap-5">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden border border-foreground/20 bg-black sm:size-24">
            {currentTrack.cover ? (
              <Image
                src={currentTrack.cover}
                alt={`Portada de ${currentTrack.title}, de ${currentTrack.artist}`}
                fill
                sizes="(max-width: 639px) 80px, 96px"
                className="object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="font-display text-3xl text-accent"
              >
                SR
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase leading-5 tracking-wider text-muted">
              {isPlaying && !isLoading ? "Ahora suena" : "Tema seleccionado"}
            </p>

            <h3 className="mt-2 break-words font-display text-xl font-semibold leading-tight sm:text-2xl">
              {currentTrack.artist}
            </h3>

            <p className="mt-2 break-words text-sm text-foreground/75">
              {currentTrack.title}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-foreground/25 pt-4">
          <p
            role="status"
            className="font-mono text-[9px] uppercase leading-5 tracking-wider text-muted sm:text-[10px]"
          >
            {status}
          </p>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={
              isLoading
                ? "Cancelar carga y pausar audio"
                : isPlaying
                  ? "Pausar demo"
                  : "Reanudar demo"
            }
            className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-accent text-xl text-accent transition-colors hover:bg-accent hover:text-white"
          >
            {isLoading ? (
              <span
                aria-hidden="true"
                className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
              />
            ) : (
              <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
