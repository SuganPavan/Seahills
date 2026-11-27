import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface RoomCategoryItem {
  id: string;
  name: string;
  size: string;
  guests?: string;
  price?: string;
  description?: string;
  image: string;
  images?: string[];
}

interface StayCollectionShowcaseProps {
  havelockRooms: RoomCategoryItem[];
  portBlairRooms: RoomCategoryItem[];
  specialImage?: string;
}

export default function StayCollectionShowcase({
  havelockRooms,
  portBlairRooms,
}: StayCollectionShowcaseProps) {
  const [activeIsland, setActiveIsland] = useState<'portblair' | 'havelock'>('portblair');
  const [hlIdx, setHlIdx] = useState(0);
  const [hlPhotoIdx, setHlPhotoIdx] = useState(0);
  const [pbIdx, setPbIdx] = useState(0);
  const [pbPhotoIdx, setPbPhotoIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isHavelock = activeIsland === 'havelock';
  const currentRooms = isHavelock ? havelockRooms : portBlairRooms;
  const activeRoomIdx = isHavelock ? hlIdx : pbIdx;
  const activePhotoIdx = isHavelock ? hlPhotoIdx : pbPhotoIdx;

  const activeRoom = currentRooms[activeRoomIdx] || currentRooms[0];
  const activePhotos =
    activeRoom.images && activeRoom.images.length > 0 ? activeRoom.images : [activeRoom.image];
  const currentPhotoUrl = activePhotos[activePhotoIdx % activePhotos.length];

  // Auto-advance room photos and categories for both Port Blair & Havelock
  useEffect(() => {
    if (isPaused || currentRooms.length === 0) return;
    const timer = window.setInterval(() => {
      if (isHavelock) {
        const room = havelockRooms[hlIdx] || havelockRooms[0];
        const photos = room.images && room.images.length > 0 ? room.images : [room.image];
        if (photos.length > 1 && hlPhotoIdx + 1 < photos.length) {
          setHlPhotoIdx((p) => p + 1);
        } else {
          setHlPhotoIdx(0);
          setHlIdx((i) => (i + 1) % havelockRooms.length);
        }
      } else {
        const room = portBlairRooms[pbIdx] || portBlairRooms[0];
        const photos = room.images && room.images.length > 0 ? room.images : [room.image];
        if (photos.length > 1 && pbPhotoIdx + 1 < photos.length) {
          setPbPhotoIdx((p) => p + 1);
        } else {
          setPbPhotoIdx(0);
          setPbIdx((i) => (i + 1) % portBlairRooms.length);
        }
      }
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, isHavelock, hlIdx, hlPhotoIdx, pbIdx, pbPhotoIdx, havelockRooms, portBlairRooms, currentRooms.length]);

  const selectRoom = (idx: number) => {
    if (isHavelock) {
      setHlIdx(idx);
      setHlPhotoIdx(0);
    } else {
      setPbIdx(idx);
      setPbPhotoIdx(0);
    }
  };

  const stepPhotoOrRoom = (delta: number) => {
    if (activePhotos.length > 1) {
      const nextPhoto = (activePhotoIdx + delta + activePhotos.length) % activePhotos.length;
      if (isHavelock) setHlPhotoIdx(nextPhoto);
      else setPbPhotoIdx(nextPhoto);
    } else {
      const next = (activeRoomIdx + delta + currentRooms.length) % currentRooms.length;
      selectRoom(next);
    }
  };

  const bookingHref = isHavelock
    ? 'https://letsbook.me/booking/seahillsresorthavelock'
    : 'https://letsbook.me/booking/seahillshotelportblair?checkin=2026-11-15&checkout=2026-11-16&adults=2&children=0';

  return (
    <div className="space-y-6">
      {/* =====================================================================
          1. CENTERED TOGGLE SWITCHER: [ Port Blair | Havelock Island ]
          ===================================================================== */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Select Hotel Destination"
          className="inline-flex items-center p-1 rounded-full bg-[#FFFFFF] border border-[#C4BAA8] shadow-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isHavelock}
            onClick={() => setActiveIsland('portblair')}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              !isHavelock
                ? 'bg-[#1E261E] text-[#FFFFFF] shadow-sm'
                : 'text-[#1E261E] hover:text-[#354839]'
            }`}
          >
            <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                clipRule="evenodd"
              />
            </svg>
            <span>Port Blair</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={isHavelock}
            onClick={() => setActiveIsland('havelock')}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              isHavelock
                ? 'bg-[#1E261E] text-[#FFFFFF] shadow-sm'
                : 'text-[#1E261E] hover:text-[#354839]'
            }`}
          >
            <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                clipRule="evenodd"
              />
            </svg>
            <span>Havelock Island</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          2. SINGLE FULL-WIDTH SHOWCASE CARD
          ===================================================================== */}
      <motion.article
        key={activeIsland}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full rounded-[26px] overflow-hidden border border-[#C4BAA8] bg-[#FFFFFF] shadow-[0_20px_50px_rgba(23,43,66,0.10)] flex flex-col"
      >
        {/* Top Split: Left Editorial Panel + Right 100% Unobstructed Room Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: High-Contrast Editorial Content */}
          <div className="lg:col-span-4 flex flex-col justify-between px-6 sm:px-7 lg:px-8 py-7 sm:py-8 bg-[#E7E1D6] border-b lg:border-b-0 lg:border-r border-[#C4BAA8]">
            <div>
              {/* Top Kicker + Luxury Room Index */}
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="inline-flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-[#354839]" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-[11px] uppercase tracking-[0.26em] text-[#354839] font-bold">
                    SEA HILLS COLLECTION
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#333B32] bg-[#D6CFC2] border border-[#C4BAA8] px-2.5 py-0.5 rounded-full">
                  {String(activeRoomIdx + 1).padStart(2, '0')} / {String(currentRooms.length).padStart(2, '0')}
                </span>
              </div>

              {/* Large Serif Property Title */}
              <h3 className="font-cormorant text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#1E261E] leading-[1.06]">
                {isHavelock ? 'Havelock Resort' : 'Port Blair Hotel'}
              </h3>

              {/* Italic Location Subtitle */}
              <p className="font-cormorant italic text-lg sm:text-xl text-[#354839] mt-1">
                {isHavelock
                  ? 'Swaraj Dweep – Andaman Islands'
                  : 'Sri Vijaya Puram – Andaman Islands'}
              </p>

              {/* Animated Active Room Name, Size & Description */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 pt-4 border-t border-[#C4BAA8] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base sm:text-lg font-cormorant font-bold text-[#1E261E] tracking-wide">
                      {activeRoom.name}
                    </span>
                    <span className="text-[#354839]">•</span>
                    <span className="text-xs font-mono font-semibold text-[#333B32] bg-[#FFFFFF] border border-[#C4BAA8] px-2 py-0.5 rounded-md">
                      {activeRoom.size}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#333B32] font-normal leading-relaxed">
                    {activeRoom.description ||
                      (isHavelock
                        ? 'A serene retreat surrounded by nature, perfect for a peaceful getaway.'
                        : 'Boutique coastal comfort in the heart of Port Blair, minutes from the airport and jetty.')}
                  </p>

                  {activeRoom.price && (
                    <div className="pt-1 flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#6D756A] font-semibold">
                        Tariff
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#D6CFC2] border border-[#C4BAA8] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#1E261E]">
                        {activeRoom.price}
                      </span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Luxury CTA Row */}
            <div className="mt-6 pt-4 border-t border-[#C4BAA8] flex flex-wrap items-center justify-between gap-3">
              <motion.a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1E261E] hover:bg-[#354839] text-[#FFFFFF] px-6 py-2.5 text-xs sm:text-[13px] font-semibold tracking-wide shadow-sm transition-colors no-underline"
              >
                <span>Explore &amp; Book</span>
                <span>→</span>
              </motion.a>

              <span className="text-[11px] font-medium text-[#354839] tracking-wide">
                ★ Best Direct Rate
              </span>
            </div>
          </div>

          {/* Right Column: 100% Unobstructed Bright Room Photograph with Ken Burns Motion */}
          <div className="lg:col-span-8 relative min-h-[290px] sm:min-h-[390px] lg:min-h-[470px] bg-[#D6CFC2] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeRoom.id}-${activePhotoIdx}`}
                src={currentPhotoUrl}
                alt={`${isHavelock ? 'Sea Hills Havelock Resort' : 'Sea Hills Port Blair Hotel'} — ${activeRoom.name}`}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{ filter: 'brightness(1.08) contrast(1.03) saturate(1.05)' }}
              />
            </AnimatePresence>

            {/* Subtle Luxury Hairline Inset Frame */}
            <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-[#FFFFFF]/35 z-10" />

            {/* Top-Right Photo View Switcher (when room has multiple photos) */}
            {activePhotos.length > 1 && (
              <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#E7E1D6]/95 backdrop-blur-md border border-[#C4BAA8] p-1 shadow-sm">
                {activePhotos.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => (isHavelock ? setHlPhotoIdx(idx) : setPbPhotoIdx(idx))}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      idx === activePhotoIdx % activePhotos.length
                        ? 'bg-[#1E261E] text-[#FFFFFF] font-bold'
                        : 'text-[#1E261E] hover:bg-[#D6CFC2]'
                    }`}
                  >
                    Photo {idx + 1}
                  </button>
                ))}
              </div>
            )}

            {/* Bottom-Right Subtle Prev / Next Controls */}
            <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => stepPhotoOrRoom(-1)}
                aria-label="Previous room photo"
                className="w-9 h-9 rounded-full bg-[#E7E1D6]/95 hover:bg-[#1E261E] text-[#1E261E] hover:text-[#FFFFFF] border border-[#C4BAA8] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => stepPhotoOrRoom(1)}
                aria-label="Next room photo"
                className="w-9 h-9 rounded-full bg-[#E7E1D6]/95 hover:bg-[#1E261E] text-[#1E261E] hover:text-[#FFFFFF] border border-[#C4BAA8] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>

            {/* Auto-Advance Progress Bar */}
            {!isPaused && (
              <motion.div
                key={`progress-${activeIsland}-${activeRoom.id}-${activePhotoIdx}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 3.6, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#354839] z-20"
              />
            )}
          </div>
        </div>

        {/* ===================================================================
            BOTTOM ROOM SELECTOR CARDS (Clear Thumbnail + Full Room Name + Size)
            =================================================================== */}
        <div className="relative z-10 bg-[#FFFFFF] border-t border-[#C4BAA8] px-4 sm:px-7 py-5 space-y-3.5">
          {/* Selector Header + View All Rooms CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#354839]"></span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#1E261E] font-semibold">
                {isHavelock ? 'Select Havelock Room (2 Categories)' : 'Select Port Blair Room or Suite (5 Categories)'}
              </span>
            </div>

            <motion.a
              href="/rooms"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#1E261E] hover:bg-[#354839] text-[#FFFFFF] px-5 py-2 text-xs font-semibold tracking-wide transition-colors no-underline whitespace-nowrap"
            >
              <span>View All Rooms</span>
              <span>→</span>
            </motion.a>
          </div>

          {/* Spacious Room Selector Grid (Full Names Visible, Zero Truncation Cramping) */}
          <div
            className={`grid gap-3 ${
              isHavelock
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
            }`}
          >
            {currentRooms.map((room, idx) => {
              const active = idx === activeRoomIdx;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => selectRoom(idx)}
                  className={`relative group flex sm:flex-col items-center sm:items-stretch gap-3 sm:gap-2.5 text-left p-2.5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1E261E] text-[#FFFFFF] border-[#354839] shadow-md'
                      : 'bg-[#E7E1D6] text-[#1E261E] border-[#C4BAA8] hover:border-[#354839] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <div className="relative w-24 h-16 sm:w-full sm:h-24 rounded-xl overflow-hidden flex-shrink-0 border border-[#C4BAA8]/40 bg-[#141A14]">
                    <img
                      src={room.image || room.images?.[0]}
                      alt={room.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      style={{ filter: 'brightness(1.05) contrast(1.03)' }}
                    />
                    <span
                      className={`hidden sm:inline-block absolute top-1.5 right-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${
                        active
                          ? 'bg-[#354839] text-[#FFFFFF]'
                          : 'bg-[#1E261E]/85 text-[#FFFFFF]'
                      }`}
                    >
                      {room.size}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col justify-between gap-1 px-0.5">
                    <p
                      className={`text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${
                        active ? 'text-[#FFFFFF]' : 'text-[#1E261E]'
                      }`}
                    >
                      {room.name}
                    </p>
                    <p
                      className={`text-[11px] font-medium ${
                        active ? 'text-[#D6CFC2]' : 'text-[#6D756A]'
                      }`}
                    >
                      <span className="sm:hidden">{room.size} · </span>
                      {room.price ? room.price.split('·')[0].trim() : room.guests.split('·')[0].trim()}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.article>

      {/* =====================================================================
          3. BOTTOM 3-PILLAR TRUST BAR
          ===================================================================== */}
      <div className="max-w-4xl mx-auto pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 items-center sm:divide-x sm:divide-[#C4BAA8] text-center">
        <div className="flex items-center justify-center gap-3 px-4">
          <svg
            className="w-6 h-6 text-[#354839] flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21V11m0 0c-2.5-4-7-4.5-8-2 2.5 0 5.5 1 8 2zm0 0c2.5-4 7-4.5 8-2-2.5 0-5.5 1-8 2zm0 0c-1.5-4.5-5-7-7-6 2 1.5 4.5 3.5 7 6zm0 0c1.5-4.5 5-7 7-6-2 1.5-4.5 3.5-7 6z"
            />
          </svg>
          <span className="text-xs sm:text-sm font-medium text-[#1E261E] tracking-wide">
            {isHavelock ? 'Prime Location in Havelock' : 'Prime Location in Port Blair'}
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 px-4">
          <svg
            className="w-6 h-6 text-[#354839] flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12l4 6-10 12L2 9l4-6z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2 9h20M12 21L8 9l4-6 4 6-4 12z" />
          </svg>
          <span className="text-xs sm:text-sm font-medium text-[#1E261E] tracking-wide">
            Premium Comfort
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 px-4">
          <svg
            className="w-6 h-6 text-[#354839] flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16c2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2M3 20c2.5 0 3.5-2 6-2s3.5 2 6 2 3.5-2 6-2M14 7a3 3 0 116 0"
            />
          </svg>
          <span className="text-xs sm:text-sm font-medium text-[#1E261E] tracking-wide">
            Unforgettable Experience
          </span>
        </div>
      </div>
    </div>
  );
}
