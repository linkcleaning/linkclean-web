import React from 'react';
import { SERVICE_MENU } from '../data/serviceMenu';

/** 메뉴판식 '서비스별 작업 범위' 표 — 휴대폰은 카드, PC는 표 */
export const ServiceMenuTable: React.FC<{ onOpen?: (serviceId: string) => void }> = ({ onOpen }) => {
  const price = (p: string) => p.trim() || '상담 후 안내';
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-100 flex flex-wrap items-end justify-between gap-1">
        <h3 className="text-base sm:text-xl font-black text-[#0A1D37]">서비스별 작업 범위 한눈에 보기</h3>
        <p className="text-[11px] sm:text-xs text-slate-500">작업 범위는 현장 상황에 따라 상담 때 확정돼요</p>
      </div>

      {/* PC: 표 */}
      <table className="hidden md:table w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 text-xs">
          <tr>
            <th scope="col" className="text-left font-bold px-5 py-2.5 w-[22%]">서비스</th>
            <th scope="col" className="text-left font-bold px-3 py-2.5">기본 포함 범위</th>
            <th scope="col" className="text-left font-bold px-3 py-2.5 w-[24%]">추가 옵션</th>
            <th scope="col" className="text-left font-bold px-5 py-2.5 w-[13%]">기준 금액</th>
          </tr>
        </thead>
        <tbody>
          {SERVICE_MENU.map((r) => (
            <tr key={r.group} className="border-t border-slate-100 align-top">
              <th scope="row" className="text-left px-5 py-3.5">
                <button type="button" onClick={() => onOpen?.(r.serviceId)} className="font-black text-[#0A1D37] hover:text-[#0EA5E9] cursor-pointer text-left">
                  {r.group}
                </button>
                <span className="block text-[11px] font-medium text-slate-400 mt-0.5">{r.services}</span>
              </th>
              <td className="px-3 py-3.5 text-slate-700">
                <ul className="space-y-0.5">{r.base.map((b) => <li key={b}>· {b}</li>)}</ul>
              </td>
              <td className="px-3 py-3.5">
                <div className="flex flex-wrap gap-1">
                  {r.options.map((o) => (
                    <span key={o} className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">+ {o}</span>
                  ))}
                </div>
              </td>
              <td className="px-5 py-3.5 font-bold text-slate-500">{price(r.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 휴대폰: 카드 */}
      <ul className="md:hidden divide-y divide-slate-100">
        {SERVICE_MENU.map((r) => (
          <li key={r.group} className="px-4 py-3">
            <div className="flex items-baseline justify-between gap-2">
              <button type="button" onClick={() => onOpen?.(r.serviceId)} className="font-black text-[#0A1D37] text-[15px] text-left cursor-pointer">
                {r.group}
              </button>
              <span className="shrink-0 text-[11px] font-bold text-slate-500">{price(r.price)}</span>
            </div>
            <p className="text-[11px] text-slate-400">{r.services}</p>
            <p className="mt-1.5 text-[12.5px] text-slate-700 leading-relaxed">{r.base.join(' · ')}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {r.options.map((o) => (
                <span key={o} className="text-[10.5px] font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">+ {o}</span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
