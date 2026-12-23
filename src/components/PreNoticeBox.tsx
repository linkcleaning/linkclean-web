import React, { useState } from 'react';
import { ChevronDown, ClipboardCheck } from 'lucide-react';

/** 작업 전 꼭 알려드리는 것 (분쟁 방지 사전 고지) — 상담·달력 바로 위 */
const ITEMS = [
  { t: '오래된 변색은 완벽 제거가 어려울 수 있어요', d: '오래된 실리콘 곰팡이, 타일·줄눈 착색처럼 소재 속까지 밴 변색은 세척으로 많이 옅어지지만 100% 없어지지 않을 수 있습니다. 현장에서 미리 말씀드려요.' },
  { t: '작업 당일 수도·전기를 쓸 수 있어야 해요', d: '세척과 장비 사용에 물과 전기가 필요합니다. 입주 전이라면 관리사무소에 사용 가능 여부를 미리 확인해 주세요.' },
  { t: '작업 차량 주차 공간을 확인해 주세요', d: '장비를 싣고 가는 차량이 가까이 댈 수 있어야 작업이 빨라집니다. 주차가 어려우면 상담 때 알려 주세요.' },
  { t: '현장에 안 계셔도 사진으로 확인하고 결제해요', d: '비대면으로 진행하면 작업 전·후 사진 리포트를 보내 드리고, 확인하신 뒤 잔금을 결제하시면 됩니다.' },
];

export const PreNoticeBox: React.FC<{ bare?: boolean }> = ({ bare }) => {
  const [open, setOpen] = useState(false);
  return (
    <section className={bare ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full flex items-center gap-3 px-4 py-3.5 sm:px-6 sm:py-5 text-left cursor-pointer"
        >
          <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 text-emerald-700 grid place-items-center shrink-0"><ClipboardCheck className="w-5 h-5" /></span>
          <span className="flex-1 min-w-0">
            <span className="block text-base sm:text-2xl font-extrabold tracking-tight text-[#0A1D37]">상담 전에 꼭 알려 드리는 4가지</span>
            <span className="block text-[11px] sm:text-sm text-slate-500">작업 당일 서로 당황하지 않도록 미리 안내드려요</span>
          </span>
          <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-transform duration-200 ${open ? 'rotate-180 bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}><ChevronDown className="w-4 h-4" /></span>
        </button>
        {open && (
          <ol className="px-4 sm:px-6 pb-4 sm:pb-5 grid sm:grid-cols-2 gap-2 sm:gap-3">
            {ITEMS.map((it, i) => (
              <li key={it.t} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <p className="text-[13px] sm:text-sm font-black text-[#0A1D37]">{i + 1}. {it.t}</p>
                <p className="text-[12px] sm:text-[13px] text-slate-600 mt-1 leading-relaxed">{it.d}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};
