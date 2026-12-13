import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, PhoneCall, X } from 'lucide-react';
import { WEEKLY_POSTERS, weeklyPosterIndex } from '../data/weeklyPosters';

/**
 * 이번 주 링크클린 포스터 — 매주 월요일 자동으로 바뀝니다.
 * 포스터 12장을 작게 옆으로 나란히(이번 주 것 맨 앞) 보여 주고, 누르면 크게 보며 좌우로 넘겨요.
 * 새 포스터를 넣으면 public/posters/thumb/ 에 작은 그림(270x360)도 같이 넣어 주세요(없으면 원본을 씀).
 */
/** 작은 그림(public/posters/thumb/) — 없으면 원본으로 */
const thumb = (src: string) => src.replace('/posters/', '/posters/thumb/');

export const WeeklyPosterCard: React.FC = () => {
  const week = weeklyPosterIndex();
  const poster = WEEKLY_POSTERS[week];
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(week);
  const n = WEEKLY_POSTERS.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl sm:rounded-3xl border-2 border-[#0A1D37] bg-[#FFD400] shadow-[5px_5px_0_#0A1D37] p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5">
        <div className="lg:w-56 shrink-0 min-w-0">
          <span className="block text-[10px] sm:text-xs font-black text-rose-600 tracking-wider">THIS WEEK · 이번 주 링크클린</span>
          <span className="block text-base sm:text-xl font-black text-[#0A1D37] leading-snug">{poster.title}</span>
          <span className="block text-[11px] sm:text-sm text-[#0A1D37]/70">포스터를 누르면 크게 보여요 · 옆으로 밀어 보세요</span>
        </div>
        <div className="relative flex-1 min-w-0">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto snap-x pb-1 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {Array.from({ length: n }, (_, k) => (week + k) % n).map((idx, k) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setI(idx);
                  setOpen(true);
                }}
                aria-label={`${WEEKLY_POSTERS[idx].title} 포스터 크게 보기`}
                className={`relative snap-start shrink-0 rounded-lg overflow-hidden border-2 border-[#0A1D37] bg-white hover:-translate-y-0.5 transition-transform cursor-pointer ${
                  k === 0 ? 'w-[84px] h-[112px] sm:w-[105px] sm:h-[140px] ring-4 ring-rose-500/80' : 'w-[72px] h-[96px] sm:w-[90px] sm:h-[120px]'
                }`}
              >
                <img
                  src={thumb(WEEKLY_POSTERS[idx].src)}
                  onError={(e) => {
                    const t = e.currentTarget;
                    if (t.src.indexOf('/thumb/') > -1) t.src = WEEKLY_POSTERS[idx].src;
                  }}
                  alt={WEEKLY_POSTERS[idx].alt}
                  loading={k < 4 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
                {k === 0 && (
                  <span className="absolute top-0 left-0 px-1.5 py-0.5 rounded-br-md bg-rose-500 text-white text-[10px] font-black">이번 주</span>
                )}
              </button>
            ))}
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 bottom-1 w-8 bg-gradient-to-l from-[#FFD400] to-transparent" />
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1D37]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-label="링크클린 포스터 크게 보기"
        >
          <div className="relative w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="닫기"
              className="absolute -top-11 right-0 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={WEEKLY_POSTERS[i].src}
              alt={WEEKLY_POSTERS[i].alt}
              className="w-full max-h-[78vh] object-contain rounded-xl shadow-2xl bg-white"
            />
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="이전 포스터"
              className="absolute left-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="다음 포스터"
              className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/45 text-white flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-white/70 text-xs font-bold tabular-nums">
                {i + 1} / {n} {i === week && <span className="ml-1 px-1.5 py-0.5 rounded bg-rose-500 text-white">이번 주</span>}
              </span>
              <a
                href="tel:064-763-4545"
                className="ml-auto flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFD400] text-[#0A1D37] text-sm font-black"
              >
                <PhoneCall className="w-4 h-4" /> 064-763-4545 전화하기
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
