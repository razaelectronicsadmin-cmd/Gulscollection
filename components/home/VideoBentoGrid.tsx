'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Video Data Mapping (All 720x1280 portrait 9:16 videos)
const videos = [
  {
    id: 'vid-1',
    src: '/videos/guls-vid-1.mp4',
    title: 'Gen Z',
    subtitle: 'Edition Three • Unisex',
    tagline: 'Bold, spicy and extreme.',
    featured: false,
  },
  {
    id: 'vid-2',
    src: '/videos/guls-vid-2.mp4',
    title: 'Javeria Gul',
    subtitle: 'Edition Two • Pour Elle',
    tagline: 'Floral, graceful and luxurious.',
    featured: false,
  },
  {
    id: 'vid-3',
    src: '/videos/guls-vid-3.mp4',
    title: 'BAOW',
    subtitle: 'Edition One • Masculine Energy',
    tagline: 'Sweet, fruity and charismatic.',
    featured: true,
  },
  {
    id: 'vid-4',
    src: '/videos/guls-vid-4.mp4',
    title: 'Hassan Gul',
    subtitle: 'Edition One • Masculine Energy',
    tagline: 'Powerful, sensual and refined.',
    featured: false,
  },
  {
    id: 'vid-5',
    src: '/videos/guls-vid-5.mp4',
    title: 'Syfar',
    subtitle: 'Edition Four • Arabesques',
    tagline: 'Deep, smoky oud masterpiece.',
    featured: false,
  },
];

export default function VideoBentoGrid() {
  const [selectedVideo, setSelectedVideo] = useState<(typeof videos)[0] | null>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedVideo]);

  return (
    <section className="w-full py-10 md:py-16 px-4 sm:px-6 md:px-14 bg-[#F7F7F5] flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8 md:mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#C9A66B] mb-2">
            Wear Your Era
          </span>
          <h2 className="text-2xl md:text-4xl font-serif text-[#183629] font-bold uppercase tracking-wide">
            Decades By Gul&apos;s
          </h2>
        </div>

        {/* 9:16 Portrait Video Showcase: Horizontal Snap on Mobile, 5-Col Editorial Grid on Desktop */}
        <div
          className={cn(
            'flex md:grid md:grid-cols-5 items-center gap-3 md:gap-4',
            'overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0',
            '-mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0',
            '[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'
          )}
        >
          {videos.map((video) => (
            <motion.div
              key={video.id}
              layoutId={`video-container-${video.id}`}
              onClick={() => setSelectedVideo(video)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className={cn(
                'relative group overflow-hidden rounded-xl cursor-pointer bg-black shrink-0 snap-center',
                'w-[68vw] sm:w-[44vw] md:w-full aspect-[9/16]',
                video.featured
                  ? 'md:scale-[1.05] md:z-10 ring-1 ring-[#C9A66B]/60 shadow-[0_20px_50px_-12px_rgba(24,54,41,0.45)]'
                  : 'ring-1 ring-[#C9A66B]/20 shadow-md'
              )}
            >
              {/* Auto-playing muted portrait video */}
              <video
                src={video.src}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
              />

              {/* Dark Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#183629]/95 via-[#183629]/15 to-transparent pointer-events-none" />

              {/* Center Hover Play Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-[#F3E9D7]/20 backdrop-blur-md flex items-center justify-center border border-[#C9A66B]/60 shadow-lg">
                  <Play className="w-5 h-5 text-[#F3E9D7] ml-0.5 fill-[#F3E9D7]/30" />
                </div>
              </div>

              {/* Top Expand Icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/15">
                  <Maximize2 className="w-3.5 h-3.5 text-[#F3E9D7]" />
                </div>
              </div>

              {/* Bottom Text Content */}
              <motion.div
                layoutId={`video-text-${video.id}`}
                className="absolute bottom-0 left-0 right-0 p-4"
              >
                <p className="text-[9px] md:text-[10px] text-[#C9A66B] uppercase tracking-[0.18em] font-bold mb-1 line-clamp-1">
                  {video.subtitle}
                </p>
                <h3 className="text-base md:text-lg font-serif text-[#F3E9D7] font-semibold tracking-wide leading-tight">
                  {video.title}
                </h3>
                <p className="text-[11px] text-[#F3E9D7]/75 font-sans mt-1 line-clamp-1 hidden sm:block">
                  {video.tagline}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expand Modal (Portrait 9:16 Glassmorphism) */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 bg-[#0c1410]/85 backdrop-blur-xl cursor-pointer"
              onClick={() => setSelectedVideo(null)}
            />

            {/* Modal Content locked to 9:16 portrait */}
            <motion.div
              layoutId={`video-container-${selectedVideo.id}`}
              className="relative h-[82vh] sm:h-[86vh] max-h-[850px] aspect-[9/16] max-w-[92vw] bg-black rounded-2xl overflow-hidden shadow-2xl border border-[#C9A66B]/30 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-[#F3E9D7] hover:bg-[#C9A66B] hover:text-[#183629] transition-colors cursor-pointer border border-white/15"
              >
                <X size={20} />
              </button>

              {/* Active Video with Controls & Sound */}
              <video
                src={selectedVideo.src}
                autoPlay
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
              />

              {/* Persistent Text Overlay (above native controls area) */}
              <motion.div
                layoutId={`video-text-${selectedVideo.id}`}
                className="absolute top-0 left-0 right-0 p-5 pr-16 bg-gradient-to-b from-black/80 via-black/35 to-transparent pointer-events-none"
              >
                <p className="text-[10px] sm:text-xs text-[#C9A66B] uppercase tracking-[0.2em] font-bold mb-0.5">
                  {selectedVideo.subtitle}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif text-[#F3E9D7] font-semibold tracking-wide">
                  {selectedVideo.title}
                </h3>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}