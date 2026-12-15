"use client";

import Header from "./components/Header";
import AudioConsole from "./components/AudioConsole";
import FeaturedEpisodes from "./components/FeaturedEpisodes";
import LatestArticles from "./components/LatestArticles";
import HeroPlayer from "./components/HeroPlayer";
import { useRadio } from "./components/RadioProvider";

const genres = [
  "Industrial",
  "EBM",
  "Dark electro",
  "Electro-industrial",
  "Martial industrial",
  "Power electronics",
  "Noise",
  "Experimental",
  "Underground",
];

export default function Home() {
  const {
    isPlayerOpen,
    isPlaying,
    volume,
    setVolume,
    startListening,
    stopListening,
    togglePlayback,
  } = useRadio();

  return (
    <main className="min-h-screen">
      <Header onListen={startListening} />

      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden border-b border-border bg-background"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[url('/images/hero-industrial.png')] bg-cover bg-center brightness-[0.9] contrast-110" />
          <div className="absolute inset-0 bg-black/25 lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.25)_45%,rgba(0,0,0,0.05)_100%)]" />
        </div>

        <div className="mx-auto grid min-h-140 max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.30fr)] lg:px-8 lg:py-20">
          <div className="min-w-0">
            <p className="mb-8 max-w-md font-mono text-[10px] uppercase leading-6 tracking-[0.2em] text-foreground/70">
              Buenos Aires / Radio online / Desde el underground
            </p>

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.5rem,5.2vw,5rem)] font-bold uppercase leading-[1.12] tracking-tight"
            >
              <span className="block">
                El
                <span className="inline-block bg-accent px-2 text-black sm:px-3">
                  sonido
                </span>
              </span>

              <span className="block">del</span>

              <span className="block">
                underground
                <span className="text-accent">.</span>
              </span>
            </h1>

            <p className="mt-6 font-mono text-xs uppercase leading-6 tracking-[0.12em] text-foreground">
              Industrial / EBM / Dark electro
            </p>

            <p className="mt-5 max-w-md text-sm leading-7 text-foreground/75">
              Una señal independiente.
              <br />
              Música, historias y cultura de la escena oscura.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={isPlayerOpen ? stopListening : startListening}
                className="industrial-button min-h-14 px-6 font-mono text-xs font-semibold uppercase tracking-widest sm:px-7 sm:text-sm"
              >
                <span aria-hidden="true" className="mr-3">
                  {isPlayerOpen ? "■" : "▶"}
                </span>

                {isPlayerOpen ? "Detener demo" : "Reproducir demo"}
              </button>

              <p className="border-l border-border pl-5 font-mono text-[10px] uppercase leading-6 tracking-widest text-foreground/65">
                Más que música.
                <br />
                Una comunidad.
              </p>
            </div>
          </div>

          <HeroPlayer />
        </div>
      </section>

      <AudioConsole
        isPlaying={isPlaying}
        volume={volume}
        onTogglePlayback={togglePlayback}
        onVolumeChange={setVolume}
      />

      <section
        aria-label="Estilos musicales de la radio"
        className="border-b border-border"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:gap-6 lg:px-8">
          <p className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">
            En la señal:
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-3 font-mono text-[10px] uppercase tracking-wider text-muted">
            {genres.map((genre) => (
              <li key={genre}>{genre}</li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedEpisodes />
      <LatestArticles />
    </main>
  );
}
