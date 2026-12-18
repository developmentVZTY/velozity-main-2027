"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { reducedMotion, useInView } from "@/lib/hooks";
import { clip, minutes, thumb, VIDEO_TYPES, VIDEOS, type Video } from "./data";
import { Filters } from "./Filters";
import { openViewer } from "./Viewer";

const options = [
  { key: "all", name: "All AI videos", count: VIDEOS.length },
  ...Object.entries(VIDEO_TYPES).map(([key, name]) => ({ key, name, count: VIDEOS.filter((v) => v.type === key).length })),
];

function VideoCard({ video, onOpen }: { video: Video; onOpen: () => void }) {
  const card = useRef<HTMLButtonElement>(null), player = useRef<HTMLVideoElement>(null);
  const inView = useInView(card, 0.35);
  const [playing, setPlaying] = useState(false);

  // Previews load and play only while they are on screen.
  useEffect(() => {
    const v = player.current!;
    if (!inView || reducedMotion()) { v.pause(); return; }
    if (!v.src) v.src = clip(video);
    v.play().catch(() => {});
  }, [inView, video]);

  return (
    <button ref={card} type="button" onClick={onOpen} aria-label={`Play ${video.title}, ${VIDEO_TYPES[video.type]} for ${video.brand}`} className="group block w-full text-left">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-night md:rounded-[20px]">
        <img src={thumb(video)} alt="" width={video.w} height={video.h} loading="lazy" className="absolute inset-0 size-full object-cover" />
        <video ref={player} muted loop playsInline preload="none" onPlaying={() => setPlaying(true)} aria-hidden="true" className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`} />
        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-brand">{VIDEO_TYPES[video.type]}</span>
        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-night/70 px-3 py-1 text-[12px] font-medium text-white transition-colors group-hover:bg-brand"><Play size={11} fill="currentColor" />{minutes(video.dur)}</span>
      </span>
      <span className="mt-3 block text-[15px] leading-[1.4] font-semibold md:text-[17px]">{video.title}</span>
      <span className="mt-1 block text-[13px] text-slate md:text-[14px]">{video.brand} · {video.cat}</span>
    </button>
  );
}

export function VideoGallery() {
  const [type, setType] = useState("all");
  const list = type === "all" ? VIDEOS : VIDEOS.filter((v) => v.type === type);
  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 md:mt-10">
        <Filters label="Filter videos by type" options={options} value={type} onChange={setType} />
        <p className="text-[14px] text-slate">Tap any video to watch with sound</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 md:mt-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {list.map((v) => <VideoCard key={v.id} video={v} onOpen={() => openViewer(list, v)} />)}
      </div>
    </>
  );
}
