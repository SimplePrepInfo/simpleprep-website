'use client';

import { useEffect, useRef } from 'react';

export function HeroFilm({ language }: { language: 'de' | 'en' }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = () => {
      video.autoplay = !motion.matches;
      if (motion.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Native controls allow manual playback when the browser blocks autoplay.
        });
      }
    };
    applyPreference();
    motion.addEventListener('change', applyPreference);
    return () => motion.removeEventListener('change', applyPreference);
  }, [language]);

  const src = '/media/simple-prep-' + language;
  const label = language === 'de'
    ? 'Simple Prep in 30 Sekunden. Dashboard, Vorräte, Mindesthaltbarkeitsdatum, Einkaufsliste und Vorratsplan.'
    : 'Simple Prep in 30 seconds. Coverage, inventory, best-before dates, shopping and supply planning. Recorded in German with English titles.';

  return (
    <video
      ref={videoRef}
      className="hero-film"
      width={720}
      height={1280}
      autoPlay
      muted
      playsInline
      loop
      controls
      preload="auto"
      poster={src + '.jpg'}
      aria-label={label}
      src={src + '.mp4'}
    >
      <a href={src + '.mp4'}>{language === 'de' ? 'Video öffnen' : 'Watch the video'}</a>
    </video>
  );
}
