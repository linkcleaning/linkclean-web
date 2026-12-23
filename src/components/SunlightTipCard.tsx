import React, { useState } from 'react';
import { ChevronDown, PhoneCall, Calendar, ExternalLink } from 'lucide-react';

/**
 * 이사 전 꿀팁 — 채광·일조량 1분 확인법 (대표님 12/24 요청)
 * 베이크아웃 카드와 같은 모양, 누르면 바로 아래로 펼쳐짐.
 */
export const SunlightTipCard: React.FC<{ onConsult: () => void }> = ({ onConsult }) => {
  const [open, setOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 [word-break:keep-all]">
      <div className="rounded-2xl sm:rounded-3xl border border-sky-300 bg-gradient-to-r from-sky-50 via-white to-amber-50 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full text-left p-4 sm:p-6 flex items-center gap-3 sm:gap-5 cursor-pointer hover:bg-white/40 transition-colors"
        >
          <span className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-amber-100 flex items-center justify-center text-xl sm:text-2xl">☀️</span>
          <span className="flex-1 min-w-0">
            <span className="block text-[10px] sm:text-xs font-black text-sky-700 tracking-wider">이사 전 꿀팁</span>
            <span className="block text-sm sm:text-lg font-black text-[#0A1D37] leading-snug">
              남향인데 왜 어두울까요?<br className="sm:hidden" /> 이사 전 채광 미리 확인하기
            </span>
            <span className="block text-[11px] sm:text-sm text-slate-500 leading-snug">
              낮에만 보고 계약했다가 겨울에 어두워지는 집을 피하는 1분 체크법
            </span>
          </span>
          <span className="shrink-0 px-3 py-2 rounded-xl bg-sky-500 text-white text-xs sm:text-sm font-black inline-flex items-center gap-1 whitespace-nowrap">
            {open ? (
              <>접기 <ChevronDown className="w-4 h-4 rotate-180" /></>
            ) : (
              <>
                <span className="hidden sm:inline">1분 확인 방법 보기 →</span>
                <span className="sm:hidden">1분 확인 →</span>
              </>
            )}
          </span>
        </button>

        {open && (
          <div className="border-t border-sky-200 bg-white px-4 sm:px-8 py-5 sm:py-7 space-y-4">
            <h3 className="text-base sm:text-xl font-black text-[#0A1D37] leading-snug">
              이사 가기 전, 1분 만에 우리 집 햇빛·그림자 확인하는 법
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              집을 보러 갈 때 낮 12시에만 보고 밝다고 생각했지만, 막상 이사해 보면 주변 건물에 가려 하루 종일 어둡고 겨울철 결로·곰팡이로 고생하는 경우가 많습니다.
              <br />
              계약 전에 아래 3단계로 시간대별 채광을 미리 확인해 보세요.
            </p>

            <ol className="space-y-2.5">
              <li className="flex gap-3 rounded-2xl bg-sky-50 border border-sky-100 p-3 sm:p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-sky-500 text-white text-sm font-black flex items-center justify-center">1</span>
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  지도 기반 일조량·그림자 확인 도구(예:{' '}
                  <a
                    href="https://shademap.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sky-700 underline underline-offset-2 inline-flex items-center gap-0.5"
                  >
                    쉐이드 맵<ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  )에서 이사 갈 건물 위치를 찾습니다.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-sky-50 border border-sky-100 p-3 sm:p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-sky-500 text-white text-sm font-black flex items-center justify-center">2</span>
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  시간대를 <b className="text-[#0A1D37]">오전 9시 → 낮 12시 → 오후 3시 → 오후 5시</b>로 돌려보며 햇빛이 머무는 시간을 확인합니다.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-amber-50 border border-amber-200 p-3 sm:p-4">
                <span className="w-7 h-7 shrink-0 rounded-full bg-amber-400 text-[#0A1D37] text-sm font-black flex items-center justify-center">3</span>
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  특히 <b className="text-[#0A1D37]">해가 가장 낮은 겨울철(12월~1월)</b> 기준으로도 앞 건물 그림자에 가려지지 않는지 체크합니다.
                </span>
              </li>
            </ol>

            <div className="rounded-2xl bg-[#0A1D37] text-white p-4 sm:p-5 space-y-3">
              <p className="text-sm sm:text-base leading-relaxed">
                이사·입주 일정이 잡히셨다면 링크클린에서 꼼꼼한 입주청소와 결로·곰팡이 케어까지 함께 상담받아 보세요.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:064-763-4545"
                  className="py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1"
                >
                  <PhoneCall className="w-4 h-4 text-[#38BDF8]" /> 전화 064-763-4545
                </a>
                <button
                  type="button"
                  onClick={onConsult}
                  className="py-2.5 rounded-xl bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#0A1D37] font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" /> 무료 상담
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
