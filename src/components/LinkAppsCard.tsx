import React from 'react';

/**
 * 링크클린이 만든 무료 생활앱 (매거진 카드 옆)
 * 주소는 linkcleaning.github.io/a/… '한 번에 설치' 주소 — 아이폰은 App Store, 갤럭시는 Google Play로 알아서 이동해요.
 * 새 앱을 출시하면 apps 저장소 _src/smart-links/build.py 에 넣고 여기 한 줄 추가.
 */
type App = { name: string; desc: string; url: string; icon?: string; emoji?: string; bg: string; stores: string };

const APPS: App[] = [
  {
    name: '장실',
    desc: '급할 때 가장 가까운 공중화장실',
    url: 'https://linkcleaning.github.io/a/jangsil/',
    icon: 'https://linkcleaning.github.io/bbaegi/img/icon.png',
    bg: 'bg-[#1f3a5f]',
    stores: 'App Store · Google Play',
  },
  {
    name: '기억지도',
    desc: '전국 장례식장·화장시설 안내',
    url: 'https://linkcleaning.github.io/a/memorial/',
    emoji: '🕊️',
    bg: 'bg-[#2f3b45]',
    stores: 'App Store · Google Play',
  },
  {
    name: '사주뽑기',
    desc: '로또 추첨기처럼 뽑는 오늘의 운세',
    url: 'https://linkcleaning.github.io/a/saju/',
    emoji: '🔮',
    bg: 'bg-[#3b2559]',
    stores: 'App Store · 웹',
  },
];

export const LinkAppsCard: React.FC = () => (
  <div className="h-full rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm p-3 sm:p-4 flex flex-col">
    <div className="flex items-baseline justify-between gap-2 mb-2">
      <div>
        <p className="text-[10px] sm:text-xs font-black text-[#38BDF8] tracking-wider">LINKCLEAN APPS</p>
        <p className="text-sm sm:text-base font-black text-[#0A1D37]">📱 링크클린이 만든 무료 앱</p>
      </div>
      <span className="shrink-0 text-[10px] sm:text-[11px] font-bold text-slate-500">아이폰 · 갤럭시 모두</span>
    </div>
    <ul className="flex-1 grid gap-1.5 sm:gap-2">
      {APPS.map((a) => (
        <li key={a.name}>
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all px-2 py-1.5"
          >
            <span className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-[10px] ${a.bg} overflow-hidden grid place-items-center shadow-sm`}>
              {a.icon ? (
                <img src={a.icon} alt="" loading="lazy" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl sm:text-2xl leading-none">{a.emoji}</span>
              )}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-xs sm:text-sm font-black text-[#0A1D37] leading-tight">{a.name}</span>
              <span className="block text-[10px] sm:text-xs text-slate-500 leading-tight truncate">{a.desc}</span>
              <span className="block text-[9px] sm:text-[10px] text-slate-400 leading-tight">{a.stores}</span>
            </span>
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#0A1D37] text-white text-[10px] sm:text-xs font-black">무료 받기</span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);
