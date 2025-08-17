"use client"

import { useState, useRef } from "react";

export default function YoutubeBackground({ videoId }: { videoId: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (iframeRef.current) {
      (iframeRef.current as HTMLIFrameElement).contentWindow?.postMessage(
        JSON.stringify({
          event: "command",
          func: muted ? "unMute" : "mute",
          args: [],
        }),
        "*"
      );
      setMuted(!muted);
    }
  };

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden">
      <iframe
        ref={iframeRef}
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&showinfo=0&rel=0&enablejsapi=1`}
        title="YouTube background video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
      ></iframe>


      <button
        onClick={toggleMute}
        className="absolute top-3 left-3 font-medium bg-white text-black text-sm px-3 py-1 rounded-md  z-10 uppercase"
      >
        {muted ? "Sound On" : "Mute"}
      </button>

      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 bg-white text-black text-sm px-3 py-1 rounded-md  z-10 uppercase"
      >
        Check on YouTube
      </a>
    </div>
  );
}
