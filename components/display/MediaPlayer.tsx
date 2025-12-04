"use client";

import React, { useEffect, useState } from "react";

interface MediaPlayerProps {
  mediaId: string | number;
  title: string;
  type?: "movie" | "tv";
  season?: number;
  episode?: number;
  className?: string;

}
interface TmdbVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

const MediaPlayer = ({
  mediaId,
  title,
  type = "movie",
  season,
  episode,
  className = "",
}: MediaPlayerProps) => {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrailer = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/${type}/${mediaId}/videos?api_key=${process.env.API_KEY}&language=en-US`
        );

        const data = await res.json();

        const trailer = data.results?.find(
          (v: TmdbVideo) => v.type === "Trailer" && v.site === "YouTube"
        );

        if (trailer) setTrailerKey(trailer.key);
      } catch (err) {
        console.error("Trailer fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrailer();
  }, [mediaId, type]);

  // Eğer fragman varsa YouTube embed
  const embedUrl = trailerKey
    ? `https://www.youtube.com/embed/${trailerKey}`
    : null;

  return (
    <div className={`glass-container p-4 lg:p-6 ${className}`}>
      <div className="relative">

        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl lg:text-2xl font-bold text-white mb-2">
            Watch Trailer – {title}
            {type === "tv" && season && episode && (
              <span className="text-primary ml-2 text-lg">
                S{season}E{episode}
              </span>
            )}
          </h2>
          <div className="w-full h-px bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
        </div>

        {/* Video Container */}
        <div className="relative">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black/50">

            {/* Loading trailer */}
            {loading && (
              <div className="flex items-center justify-center h-full text-gray-300">
                Loading trailer...
              </div>
            )}

            {/* TRAILER NOT FOUND */}
            {!loading && !embedUrl && (
              <div className="flex items-center justify-center h-full text-gray-400 p-4 text-center">
                TRAILER NOT FOUND.
              </div>
            )}

            {/* Fragman bulunduysa */}
            {!loading && embedUrl && (
              <iframe
                src={embedUrl}
                title={`${title} - Trailer`}
                className="absolute inset-0 w-full h-full border-0 rounded-xl"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-primary/10 via-blue-500/10 to-primary/10 rounded-2xl blur-xl opacity-50 -z-10" />
        </div>

        {/* Footer */}
        <div className="mt-4 text-center">
          <p className="text-gray-400 text-sm">
            TMDB Trailer • Playing on YouTube.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MediaPlayer;
