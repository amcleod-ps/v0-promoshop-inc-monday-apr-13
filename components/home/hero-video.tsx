"use client"

import { useEffect, useRef } from "react"

interface HeroVideoProps {
  src: string
  poster: string
  label: string
}

// Homepage hero video (replaces the image slideshow). Silent, autoplaying,
// endlessly looping background-style video with no controls. On desktop it
// fills the whole right half of the hero section, edge to edge (the video
// itself uncropped and centred over a blurred copy); on mobile it runs
// full-width below the text.
//
// Reduced-motion visitors get the poster frame instead of playback.
export function HeroVideo({ src, poster, label }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const bgRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const videos = [videoRef.current, bgRef.current].filter((v): v is HTMLVideoElement => !!v)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.forEach((v) => v.pause())
      return
    }
    // Some browsers skip the autoplay attribute after hydration; nudge it.
    videos.forEach((v) => v.play().catch(() => {}))
  }, [])

  return (
    <div className="relative -mx-6 aspect-video overflow-hidden bg-black lg:mx-0 lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
      {/* Desktop: the panel is usually taller than 16:9, so the full video is
          shown centred (no zoom, no cropping) over a blurred, darkened copy
          of itself that fills the rest of the panel. */}
      <video
        ref={bgRef}
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-70 blur-2xl brightness-75 lg:block"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
      />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover lg:object-contain"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label={label}
      />
    </div>
  )
}
