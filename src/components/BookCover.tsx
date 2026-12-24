import { BookOpen, ArrowRight } from 'lucide-react';
import { BOOK_ASSETS } from '../data/assets';

interface BookCoverProps {
  isOpening: boolean;
  onOpen: () => void;
  progressPercent: number;
  completedCount: number;
  totalArticles: number;
}

export function BookCover({
  isOpening,
  onOpen,
  progressPercent,
  completedCount,
  totalArticles,
}: BookCoverProps) {
  return (
    <div className="h-[100dvh] w-full desk-backdrop flex flex-col items-center justify-center px-6 py-6 overflow-hidden relative">
      {/* Quiet top editorial line */}
      <div className="absolute top-6 left-0 right-0 flex items-center justify-center pointer-events-none">
        <p className="text-[11px] tracking-[0.26em] uppercase text-[var(--text-muted)] font-sans">
          Özel Baskı · 7 Bölüm · {totalArticles} Makale
        </p>
      </div>

      {/* 3D Hardcover Book Stage */}
      <div className="book-stage flex flex-col items-center justify-center w-full max-w-[980px] mx-auto my-auto">
        <div
          className={`book-3d ${isOpening ? 'is-opening' : 'is-idle'} h-[min(62vh,550px)] aspect-[3/4.2] max-w-[82vw] cursor-pointer select-none`}
          onClick={onOpen}
          role="button"
          tabIndex={0}
          aria-label="Günlük Makale kitabını aç"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
        >
          {/* Back cover */}
          <div className="book-cover-back" />

          {/* Spine */}
          <div className="book-spine flex flex-col items-center justify-between py-10">
            <span className="w-4 h-px bg-[#B69A68]/70" />
            <span
              className="text-[11px] tracking-[0.28em] uppercase font-display text-[#E6D6B8] whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              GÜNLÜK MAKALE
            </span>
            <span className="w-4 h-px bg-[#B69A68]/70" />
          </div>

          {/* Right side paper page edges */}
          <div className="book-page-edges" />

          {/* First inner visible pages when front cover opens */}
          <div className="book-under-pages flex flex-col items-center justify-center p-8 text-center">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#806A58] mb-4">
              İçindekiler
            </p>
            <h2 className="font-display text-2xl text-[#382B25] mb-3">
              Keşfetmeye hazır mısın?
            </h2>
            <div className="w-12 h-px bg-[#B69A68] my-3" />
            <p className="font-editorial italic text-base text-[#5C4B3F] max-w-[220px]">
              “Her gün yeni bir bilgi, her gün yeni bir keşif.”
            </p>
          </div>

          {/* Front Ivory Hardcover */}
          <div className="book-cover-front w-full h-full rounded-r-[6px] rounded-l-[2px] overflow-hidden shadow-[0_28px_64px_-16px_rgba(38,26,18,0.42)]">
            <div className="relative w-full h-full bg-[#FBF8F1] text-[#1E1713] flex flex-col items-center justify-between p-7 sm:p-9">
              {/* Subtle laid cotton texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(108,86,66,0.08) 1px, transparent 0), linear-gradient(125deg, rgba(255,255,255,0.5) 0%, transparent 45%, rgba(107,26,38,0.05) 100%)',
                  backgroundSize: '18px 18px, 100% 100%',
                }}
              />

              {/* Delicate charcoal & warm bronze double border frame */}
              <div className="absolute inset-4 border border-[#2D241C]/26 pointer-events-none" />
              <div className="absolute inset-[21px] border border-[#8C7656]/32 pointer-events-none" />

              {/* Left hinge crease shadow */}
              <div
                className="absolute top-0 bottom-0 left-0 w-7 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(42,34,26,0.14) 0%, rgba(42,34,26,0.04) 38%, transparent 100%)',
                }}
              />

              {/* Top Title Zone */}
              <div className="relative z-10 text-center mt-2">
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#6F645A] mb-3 font-sans">
                  Cilt I · Resimli Ansiklopedi
                </p>
                <h1 className="font-display text-[clamp(1.7rem,3.4vw,2.25rem)] leading-[1.06] font-bold tracking-[0.06em] text-[#1F1B18]">
                  GÜNLÜK
                  <br />
                  MAKALE
                </h1>
                <p className="font-editorial italic text-[17px] text-[#3F3630] mt-2">
                  Türkçe Resimli Makale Kitabı
                </p>
              </div>

              {/* Center Gold Botanical & Astronomical Engraving */}
              <div className="relative z-10 w-[56%] aspect-square my-auto flex items-center justify-center overflow-hidden">
                <img
                  src={BOOK_ASSETS.coverEmblem}
                  alt="Zeytin dalı ve gökyüzü pusulası illüstrasyonu"
                  referrerPolicy="no-referrer"
                  className="w-[148%] h-[148%] max-w-none object-cover mix-blend-multiply opacity-88"
                />
              </div>

              {/* Bottom Author & Slogan Zone */}
              <div className="relative z-10 text-center mb-1">
                <div className="w-12 h-px bg-[#8C7656]/75 mx-auto mb-3" />
                <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-[#2B231E]">
                  Dilnoza Sabirova
                </p>
                <p className="font-editorial italic text-[13.5px] text-[#6F645A] mt-1.5 leading-snug">
                  “Her gün yeni bir bilgi, her gün yeni bir keşif.”
                </p>
              </div>
            </div>

            {/* Inner Front Cover Surface */}
            <div className="book-cover-inside border-r border-[#8C7656]/25 flex items-center justify-center p-10">
              <div className="border border-[#8C7656]/30 w-full h-full flex flex-col items-center justify-center text-center p-6">
                <p className="font-editorial italic text-sm text-[#6F645A]">
                  Doğa, bilim, tarih ve kültür üzerine merakla okuyan tüm okurlara armağandır.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA Below Book */}
        <div
          className={`mt-10 flex flex-col items-center gap-3 transition-opacity duration-300 ${
            isOpening ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={onOpen}
            className="group inline-flex items-center gap-3 px-8 py-3.5 bg-[#26201C] dark:bg-[#EAE2D6] text-[#FAF7F1] dark:text-[#1F1B18] text-xs font-medium tracking-[0.22em] uppercase transition-all duration-200 hover:bg-[#3A312B] dark:hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#26201C] cursor-pointer whitespace-nowrap shrink-0 shadow-[0_14px_28px_-10px_rgba(32,24,18,0.34)]"
          >
            <BookOpen className="w-4 h-4" />
            <span>Kitabı Aç</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          {completedCount > 0 && (
            <p className="text-xs text-[var(--text-muted)] tabular-nums">
              Kitabın %{progressPercent}’i tamamlandı · {completedCount}/{totalArticles} makale
            </p>
          )}
        </div>
      </div>

      {/* Quiet footer credit */}
      <div className="mt-6 text-center">
        <p className="text-[11px] text-[var(--text-muted)]">
          Yazar: Dilnoza Sabirova · Çevrimdışı Dijital Baskı
        </p>
      </div>
    </div>
  );
}
