"use client";

import Image from "next/image";
import { useState } from "react";
import Header from "../components/Header";
import AudioConsole from "../components/AudioConsole";
import {
  demoTrack,
  useRadio,
  type AudioTrack,
} from "../components/RadioProvider";

type TracklistItem = {
  artist: string;
  title: string;
  album: string;
};

type Episode = {
  id: string;
  title: string;
  genres: string[];
  description: string;
  duration: string | null;
  audio: AudioTrack | null;
  tracklist: TracklistItem[];
};

const episodes: Episode[] = [
  {
    id: "demo-reproduccion",
    title: "Demo de reproducción",
    genres: ["Electro-industrial", "EBM"],
    description:
      "Probá el reproductor con Murder, de Suicide Commando. Esta demo contiene una canción, no un set completo.",
    duration: null,
    audio: demoTrack,
    tracklist: [
      {
        artist: "Suicide Commando",
        title: "Murder",
        album: "Stored Images",
      },
    ],
  },
  {
    id: "pulso-ebm",
    title: "Pulso EBM",
    genres: ["EBM"],
    description:
      "Episodio de prueba. Por ahora utiliza el mismo audio de Murder; después lo reemplazaremos por el set.",
    duration: null,
    audio: {
      ...demoTrack,
      id: "pulso-ebm-demo",
    },
    tracklist: [
      {
        artist: "Suicide Commando",
        title: "Murder",
        album: "Stored Images",
      },
    ],
  },
  {
    id: "maquinas-y-ruido",
    title: "Máquinas y ruido",
    genres: ["Industrial", "Noise"],
    description:
      "Exploraciones sonoras entre el industrial, el noise y sus raíces.",
    duration: "1:12:08",
    audio: null,
    tracklist: [],
  },
  {
    id: "archivo-oscuro",
    title: "Archivo oscuro",
    genres: ["Dark electro", "Electro-industrial"],
    description:
      "Joyas, rarezas y material de la escena. Pasado y presente del underground.",
    duration: "1:04:17",
    audio: null,
    tracklist: [],
  },
  {
    id: "frecuencias-rotas",
    title: "Frecuencias rotas",
    genres: ["Power electronics", "Noise"],
    description:
      "Distorsión, tensión y experimentación. Un recorrido por los sonidos extremos.",
    duration: "1:03:56",
    audio: null,
    tracklist: [],
  },
  {
    id: "ecos-de-la-fabrica",
    title: "Ecos de la fábrica",
    genres: ["Martial industrial", "Industrial"],
    description:
      "Percusión, atmósferas y memoria industrial. La máquina como inspiración.",
    duration: "1:18:33",
    audio: null,
    tracklist: [],
  },
  {
    id: "senales-nocturnas",
    title: "Señales nocturnas",
    genres: ["Experimental", "Underground"],
    description:
      "Paisajes sonoros, ritmos hipnóticos y descubrimientos para la noche.",
    duration: "59:11",
    audio: null,
    tracklist: [],
  },
];

const filters = [
  "Todos",
  ...new Set(episodes.flatMap((episode) => episode.genres)),
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function ArchivePage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");

  const {
    currentTrack,
    isPlayerOpen,
    isPlaying,
    isLoading,
    volume,
    playTrack,
    startListening,
    togglePlayback,
    setVolume,
  } = useRadio();

  const query = normalize(search);

  const filteredEpisodes = episodes.filter((episode) => {
    const matchesGenre =
      selectedGenre === "Todos" || episode.genres.includes(selectedGenre);

    const searchableText = normalize(
      [
        episode.title,
        episode.description,
        ...episode.genres,
        ...episode.tracklist.flatMap((track) => [
          track.artist,
          track.title,
          track.album,
        ]),
      ].join(" "),
    );

    return matchesGenre && searchableText.includes(query);
  });

  function clearFilters() {
    setSearch("");
    setSelectedGenre("Todos");
  }

  return (
    <>
      <Header activePath="/archivo" onListen={startListening} />

      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[url('/images/hero-industrial.png')] bg-cover bg-center"
          >
            <div className="absolute inset-0 bg-black/75" />
          </div>

          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Buenos Aires / Radio online / Archivo sonoro
            </p>

            <h1 className="mt-5 font-display text-5xl font-bold uppercase sm:text-7xl lg:text-8xl">
              Archivo sonoro
              <span className="text-accent">.</span>
            </h1>

            <p className="mt-5 font-mono text-xs uppercase leading-6 tracking-widest">
              Volvé a explorar nuestras emisiones.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-wider text-muted">
            Beta · Una demo disponible · Resto del catálogo de ejemplo
          </p>

          <div className="max-w-xl">
            <label
              htmlFor="episode-search"
              className="mb-3 block font-mono text-xs uppercase tracking-wider"
            >
              Buscar episodio
            </label>

            <input
              id="episode-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Episodio, artista, tema, álbum o estilo…"
              className="min-h-12 w-full border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted"
            />
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted">
              Filtrar por estilo
            </legend>

            <div className="flex flex-wrap gap-2">
              {filters.map((genre) => {
                const isSelected = selectedGenre === genre;

                return (
                  <button
                    key={genre}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedGenre(genre)}
                    className={`min-h-11 border px-4 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      isSelected
                        ? "border-accent bg-accent text-white"
                        : "border-border bg-surface text-muted hover:border-accent hover:text-foreground"
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <p
            role="status"
            className="my-6 font-mono text-[10px] uppercase tracking-wider text-muted"
          >
            {filteredEpisodes.length === 1
              ? "1 episodio encontrado"
              : `${filteredEpisodes.length} episodios encontrados`}
          </p>

          {filteredEpisodes.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredEpisodes.map((episode) => {
                const audio = episode.audio;

                const isSelected =
                  isPlayerOpen &&
                  audio !== null &&
                  currentTrack.id === audio.id &&
                  currentTrack.src === audio.src;

                const isActive = isSelected && isPlaying;
                const isBusy = isSelected && isLoading;

                const number = String(
                  episodes
                    .filter((item) => item.id !== "demo-reproduccion")
                    .findIndex((item) => item.id === episode.id) + 1,
                ).padStart(2, "0");

                const buttonText = isBusy
                  ? "Cancelar carga"
                  : isActive
                    ? "Pausar"
                    : isSelected
                      ? "Reproducir"
                      : "Escuchar demo";

                return (
                  <article
                    key={episode.id}
                    id={episode.id}
                    className={`min-w-0 scroll-mt-6 border bg-surface/40 p-5 transition-colors target:border-accent ${
                      isSelected
                        ? "border-accent"
                        : "border-border hover:border-muted"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-mono text-[10px] uppercase leading-5 tracking-wider text-accent">
                        {episode.genres.join(" / ")}
                      </p>

                      <span className="shrink-0 font-mono text-[10px] text-muted">
                        {audio ? "DEMO" : `EP. ${number}`}
                      </span>
                    </div>

                    <div className="relative mt-5 flex h-36 items-end overflow-hidden border border-border bg-[linear-gradient(135deg,#373b3b,#090a0a_70%)] p-4">
                      {audio?.cover ? (
                        <Image
                          src={audio.cover}
                          alt={`Portada de ${audio.title}, de ${audio.artist}`}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="font-display text-6xl font-bold text-white/30"
                        >
                          {audio ? "RI" : number}
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 right-0 w-3 bg-accent"
                      />
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-semibold">
                      {episode.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {episode.description}
                    </p>

                    {audio ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            togglePlayback();
                          } else {
                            playTrack(audio);
                          }
                        }}
                        aria-label={`${buttonText}: ${episode.title}`}
                        className="mt-5 flex min-h-12 w-full items-center justify-center gap-3 bg-accent px-4 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:bg-accent-hover"
                      >
                        {isBusy ? (
                          <span
                            aria-hidden="true"
                            className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                          />
                        ) : (
                          <span aria-hidden="true">{isActive ? "Ⅱ" : "▶"}</span>
                        )}

                        {buttonText}
                      </button>
                    ) : (
                      <p className="mt-5 border border-border px-4 py-4 text-center font-mono text-[10px] uppercase tracking-wider text-muted">
                        Próximamente
                      </p>
                    )}

                    <details className="mt-5 border-t border-border pt-4">
                      <summary className="min-h-11 cursor-pointer font-mono text-[10px] uppercase leading-6 tracking-wider hover:text-accent">
                        Ficha y tracklist
                      </summary>

                      <dl className="space-y-3 pb-4 text-xs">
                        <div>
                          <dt className="text-muted">Duración</dt>
                          <dd className="mt-1 font-mono">
                            {episode.duration
                              ? `${episode.duration} · De ejemplo`
                              : "Disponible en el reproductor al cargar"}
                          </dd>
                        </div>

                        <div>
                          <dt className="text-muted">Disponibilidad</dt>
                          <dd className="mt-1">
                            {audio
                              ? "Demo disponible para escuchar."
                              : "Audio pendiente de publicación."}
                          </dd>
                        </div>
                      </dl>

                      <h3 className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        Tracklist
                      </h3>

                      {episode.tracklist.length > 0 ? (
                        <ol className="mt-3 space-y-4">
                          {episode.tracklist.map((track, index) => (
                            <li
                              key={`${track.artist}-${track.title}-${index}`}
                              className="flex gap-3 border-t border-border pt-3"
                            >
                              <span className="font-mono text-xs text-accent">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <div className="min-w-0">
                                <p className="text-sm font-medium">
                                  {track.artist} — {track.title}
                                </p>
                                <p className="mt-1 text-xs text-muted">
                                  Álbum: {track.album}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p className="mt-3 text-xs leading-6 text-muted">
                          El tracklist se publicará junto con el audio.
                        </p>
                      )}
                    </details>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border border-border bg-surface/40 px-5 py-14 text-center">
              <h2 className="font-display text-3xl font-semibold">
                No encontramos episodios
              </h2>

              <p className="mt-3 text-sm text-muted">
                Probá otro término o cambiá el estilo seleccionado.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 min-h-12 border border-accent px-6 font-mono text-xs uppercase text-accent hover:bg-accent hover:text-white"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>

        <AudioConsole
          isPlaying={isPlaying}
          volume={volume}
          onTogglePlayback={togglePlayback}
          onVolumeChange={setVolume}
        />
      </main>
    </>
  );
}
