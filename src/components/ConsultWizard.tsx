import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceType, PropertyType, Reservation } from '../types';
import { checkSonEopNeunNal } from '../utils/lunarCalendar';
import { TEAMS_PER_DAY, getScheduledTeams, PHONE_BOOKING_UNTIL, PHONE_NUMBER } from '../data/bookingProcess';
import { CheckCircle2, ChevronLeft, ChevronRight, Home, Phone, Check, AlertCircle } from 'lucide-react';

/**
 * 무료 상담·견적 신청 (2026-11-26 대표님 지시로 '청소 예약'에서 변경)
 * - 홈페이지에서는 날짜를 잡지 않는다. 달력은 여유/적음/마감만 보여 준다.
 * - 금액은 전화 상담(필요하면 무료 방문 견적) 뒤에 안내 → 금액 합의 + 계약금 입금 때 날짜 확정.
 * - 신청이 들어오면 notifyReservation 으로 대표님 휴대폰에 문자가 간다(기존과 같음).
 */

const SERVICES: { id: ServiceType | 'unknown'; name: string }[] = [
  { id: 'move-in', name: '입주·이사 청소' },
  { id: 'residential', name: '거주 청소' },
  { id: 'commercial', name: '상가·사무실' },
  { id: 'construction', name: '준공 청소' },
  { id: 'exterior', name: '외벽·고층 유리' },
  { id: 'special', name: '특수·유품 정리' },
  { id: 'partial', name: '부분 청소' },
  { id: 'unknown', name: '잘 모르겠어요' },
];

const PROPERTIES: { id: PropertyType; name: string }[] = [
  { id: '아파트', name: '아파트' },
  { id: '빌라', name: '빌라' },
  { id: '원룸/오피스텔', name: '원룸·오피스텔' },
  { id: '주택', name: '주택·타운하우스' },
  { id: '상가', name: '상가·사무실' },
  { id: '기타', name: '기타' },
];

const DATE_UNDECIDED = '날짜 미정';
const pad = (n: number) => String(n).padStart(2, '0');

export const ConsultWizard: React.FC = () => {
  const { createReservation, currentUser, setCurrentView, preselectedReservationService, timeSlotConfigs } = useApp();

  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceType | 'unknown'>(preselectedReservationService || 'move-in');
  const [property, setProperty] = useState<PropertyType>('아파트');
  const [area, setArea] = useState('');
  const [date, setDate] = useState<string>(() => {
    try {
      const pre = sessionStorage.getItem('linkclean_preselected_date');
      if (pre) {
        sessionStorage.removeItem('linkclean_preselected_date');
        return pre;
      }
    } catch {
      // ignore
    }
    return '';
  });
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [callTime, setCallTime] = useState<'오전' | '오후' | '아무때나'>('아무때나');
  const [memo, setMemo] = useState('');
  const [agree, setAgree] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Reservation | null>(null);

  const today = useMemo(() => new Date(), []);
  // 이번 달이 열흘도 안 남았으면 다음 달부터 보여 준다
  const startMonth = useMemo(() => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return new Date(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, 1);
    const daysLeft = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() - today.getDate();
    return new Date(today.getFullYear(), today.getMonth() + (daysLeft < 10 ? 1 : 0), 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [calY, setCalY] = useState(startMonth.getFullYear());
  const [calM, setCalM] = useState(startMonth.getMonth());
  const formRef = React.useRef<HTMLDivElement>(null);
  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  // 날짜별 남은 팀 (상담 신청은 날짜를 막지 않으므로 이 기기에서 넣은 신청은 빼지 않는다)
  const left = (ds: string, son: boolean) => {
    const c = timeSlotConfigs[ds];
    if (c?.isHoliday || c?.isClosed) return 0;
    return Math.max(0, TEAMS_PER_DAY - getScheduledTeams(ds, son));
  };

  const days = useMemo(() => {
    const first = new Date(calY, calM, 1).getDay();
    const n = new Date(calY, calM + 1, 0).getDate();
    const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const out: { ds: string; d: number; blank?: boolean; past?: boolean; holiday?: boolean; son?: boolean; left: number }[] = [];
    for (let i = 0; i < first; i++) out.push({ ds: `b${i}`, d: 0, blank: true, left: 0 });
    for (let d = 1; d <= n; d++) {
      const ds = `${calY}-${pad(calM + 1)}-${pad(d)}`;
      const past = new Date(calY, calM, d) <= t0;
      const holiday = !!timeSlotConfigs[ds]?.isHoliday;
      const son = checkSonEopNeunNal(calY, calM + 1, d).isSonEopNeunNal;
      out.push({ ds, d, past, holiday, son, left: past || holiday ? 0 : left(ds, son) });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calY, calM, today, timeSlotConfigs]);

  const prevMonth = () => (calM === 0 ? (setCalY(calY - 1), setCalM(11)) : setCalM(calM - 1));
  const nextMonth = () => (calM === 11 ? (setCalY(calY + 1), setCalM(0)) : setCalM(calM + 1));
  const isThisMonth = calY === today.getFullYear() && calM === today.getMonth();

  const serviceName = SERVICES.find((s) => s.id === service)?.name || '';
  const phoneOk = phone.replace(/[^0-9]/g, '').length >= 9;

  const submit = async () => {
    if (!phoneOk || !agree) return;
    setSending(true);
    setError(null);
    try {
      const result = await createReservation({
        user_id: currentUser ? currentUser.id : 'guest',
        customer_name: name.trim() || '고객(이름 미입력)',
        phone,
        email: '',
        service_type: service === 'unknown' ? 'partial' : service,
        visit_date: date || DATE_UNDECIDED,
        visit_time: `통화 ${callTime}`,
        address: '',
        address_detail: '',
        property_type: property,
        area: area.trim(),
        customer_message: [
          '[무료 상담 신청]',
          service === 'unknown' ? '청소 종류: 잘 모르겠어요(상담 때 결정)' : '',
          `통화 편한 시간: ${callTime}`,
          memo.trim(),
        ]
          .filter(Boolean)
          .join(' / '),
        cleaning_date_hint: !date || date === DATE_UNDECIDED ? '미정(상담 때 결정)' : `${date} 희망`,
        refund_agreed: false,
        uploaded_images: [],
      });
      if (result.success && result.reservation) {
        setDone(result.reservation);
        const w = window as any;
        if (w.wcs) {
          if (!w.wcs_add) w.wcs_add = {};
          w.wcs_add['wa'] = 's_274563371b48';
          w.wcs.trans({ type: 'schedule' });
        }
        window.scrollTo({ top: 0 });
      } else {
        setError(result.error || '신청 중 문제가 생겼어요. 잠시 후 다시 눌러 주세요.');
      }
    } catch {
      setError('인터넷 연결이 불안정해요. 잠시 후 다시 눌러 주세요. 급하시면 064-763-4545로 전화 주세요.');
    } finally {
      setSending(false);
    }
  };

  const chip = (on: boolean) =>
    `px-3 py-3 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
      on ? 'border-[#38BDF8] bg-sky-50 text-sky-700 ring-2 ring-[#38BDF8]/30' : 'border-slate-200 bg-white text-[#0A1D37] hover:border-[#38BDF8]/60'
    }`;
  const nextBtn =
    'flex-1 sm:flex-none whitespace-nowrap px-10 py-4 rounded-2xl bg-[#0A1D37] hover:bg-[#13305a] disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-base transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed';
  const backBtn = 'shrink-0 whitespace-nowrap px-5 py-4 rounded-2xl border border-slate-200 text-slate-600 font-bold text-sm cursor-pointer hover:bg-slate-50 flex items-center gap-1';

  // ───────── 신청 완료 ─────────
  if (done) {
    return (
      <div className="max-w-xl mx-auto py-10 px-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-7 sm:p-10">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-sky-50 text-[#0EA5E9] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0A1D37]">상담 신청이 접수됐어요</h2>
            <p className="text-sm text-slate-500 mt-2">
              <b className="text-[#0A1D37]">아직 예약이 아니에요.</b> 금액이 맞을 때만 날짜가 확정돼요.
            </p>
          </div>

          <ol className="mt-7 ml-2 border-l-[3px] border-[#38BDF8] pl-5 space-y-4">
            {[
              ['① 전화 상담', `${callTime === '아무때나' ? '' : callTime + '에 '}링크클린이 먼저 연락드려요.`],
              ['② 방문 견적 (필요할 때만)', '무료로 직접 보고 정확한 금액을 알려 드려요.'],
              ['③ 금액이 맞으면 날짜 확정', '계약금 입금 → 예약 완료. 안 맞으면 그대로 끝, 부담 없어요.'],
            ].map(([t, d]) => (
              <li key={t} className="relative">
                <span className="absolute -left-[29px] top-1 w-3.5 h-3.5 rounded-full bg-[#38BDF8] border-2 border-white" />
                <b className="block text-[#0A1D37] text-[15px]">{t}</b>
                <span className="text-sm text-slate-500">{d}</span>
              </li>
            ))}
          </ol>

          <div className="mt-7 rounded-2xl bg-slate-50 border border-slate-100 p-4 text-sm space-y-1.5">
            <div className="flex justify-between"><span className="text-slate-500">청소 종류</span><b className="text-[#0A1D37]">{serviceName}</b></div>
            <div className="flex justify-between"><span className="text-slate-500">공간</span><b className="text-[#0A1D37]">{property}{area.trim() ? ` · ${area.trim()}` : ''}</b></div>
            <div className="flex justify-between"><span className="text-slate-500">희망 날짜</span><b className="text-[#0A1D37]">{date && date !== DATE_UNDECIDED ? date : '상담 때 결정'}</b></div>
            <div className="flex justify-between"><span className="text-slate-500">연락처</span><b className="text-[#0A1D37]">{done.phone}</b></div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#0A1D37] text-white text-center p-4">
            <span className="text-sm">기다리기 어려우시면</span>
            <a href="tel:064-763-4545" className="block text-[#38BDF8] text-xl font-extrabold mt-0.5">064-763-4545</a>
          </div>
          <button onClick={() => setCurrentView('home')} className="mt-4 w-full py-3.5 rounded-2xl border border-slate-200 text-[#0A1D37] font-bold text-sm cursor-pointer hover:bg-slate-50">
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-10 px-4">
      <button
        type="button"
        onClick={() => setCurrentView('home')}
        className="mb-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0A1D37] py-1.5 px-3 rounded-full border border-slate-200 bg-white cursor-pointer"
        id="wizard-back-home-btn"
      >
        <ChevronLeft className="w-4 h-4" />
        <Home className="w-3.5 h-3.5 text-[#38BDF8]" />
        홈으로
      </button>

      {/* 머리 */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0A1D37] to-[#123a66] text-white p-6 sm:p-8 mb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold">무료 상담·견적 받기</h1>
        <p className="text-sky-100/90 text-sm mt-1.5 leading-relaxed">
          집 상태를 듣고(필요하면 직접 보고) 정확한 금액을 알려 드려요.
          <br />
          상담만 받으셔도 비용은 없어요.
        </p>
        <div className="grid grid-cols-3 gap-2 mt-5 text-center text-[12px] leading-snug">
          {[
            ['1', '상담 신청', '1분'],
            ['2', '전화 상담', '·방문 견적'],
            ['3', '금액 합의 후', '날짜 확정'],
          ].map(([n, a, b]) => (
            <div key={n} className="rounded-xl bg-white/10 py-2.5">
              <b className="block text-[#38BDF8] text-base">{n}</b>
              {a}
              <br />
              {b}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 mb-5 flex items-center justify-between gap-3">
        <p className="text-[13px] text-[#0A1D37] leading-relaxed">
          <b className="text-sky-700">왜 바로 가격이 안 나오나요?</b>
          <br />
          같은 평수라도 집 상태·구조에 따라 작업 시간이 달라서, 직접 듣고 정확하게 안내해 드려요.
        </p>
        <a href="tel:064-763-4545" className="shrink-0 px-3 py-2 rounded-xl bg-white border border-sky-200 text-sky-800 text-xs font-bold flex items-center gap-1">
          <Phone className="w-3.5 h-3.5" />
          전화
        </a>
      </div>

      {/* 진행 막대 */}
      <div ref={formRef} className="scroll-mt-24" />
      <div className="flex gap-1.5 mb-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className={`flex-1 h-1.5 rounded-full ${step >= n ? 'bg-[#38BDF8]' : 'bg-slate-200'}`} />
        ))}
      </div>
      <p className="text-right text-xs font-bold text-slate-400 mb-3">{step}/3</p>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 sm:p-8">
        {/* 1. 청소 종류 · 평수 */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-extrabold text-[#0A1D37]">어떤 청소가 필요하세요?</h2>
            <p className="text-sm text-slate-500 mt-1 mb-4">골라 주시면 상담 때 더 빠르게 안내해 드려요.</p>
            <div className="grid grid-cols-2 gap-2">
              {SERVICES.map((s) => (
                <button key={s.id} type="button" onClick={() => setService(s.id)} className={chip(service === s.id)}>
                  {s.name}
                </button>
              ))}
            </div>

            <p className="text-sm font-bold text-[#0A1D37] mt-6 mb-2">구조</p>
            <div className="grid grid-cols-3 gap-2">
              {PROPERTIES.map((p) => (
                <button key={p.id} type="button" onClick={() => setProperty(p.id)} className={chip(property === p.id) + ' !text-[13px] !px-1'}>
                  {p.name}
                </button>
              ))}
            </div>

            <p className="text-sm font-bold text-[#0A1D37] mt-6 mb-2">평수 (대략이면 돼요)</p>
            <input
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="예: 34평"
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-base focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20"
              id="consult-area-input"
            />

            <div className="mt-7 flex justify-end">
              <button type="button" onClick={() => go(2)} className={nextBtn} id="consult-step1-next">
                다음 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 2. 희망 날짜 (보기만) */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-extrabold text-[#0A1D37]">언제쯤 청소를 원하세요?</h2>
            <p className="text-sm text-slate-500 mt-1 mb-4">대략이면 돼요. 날짜는 상담 뒤에 확정돼요.</p>
            {new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10) <= PHONE_BOOKING_UNTIL && (
              <a href={`tel:${PHONE_NUMBER}`} className="mb-4 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 [word-break:keep-all]">
                <span className="text-xl" aria-hidden="true">📞</span>
                <span className="flex-1 text-[13px] sm:text-sm text-slate-700 leading-snug">
                  <b className="text-[#0A1D37]">1~2월은 일정이 거의 찼어요.</b> 남은 날은 하루 1팀뿐이라, 전화로 바로 날짜를 잡아 드려요.
                </span>
                <span className="shrink-0 rounded-xl bg-[#0A1D37] text-white text-xs font-black px-3 py-2 whitespace-nowrap">{PHONE_NUMBER}</span>
              </a>
            )}

            <div className="rounded-3xl bg-slate-50/70 border border-slate-100 p-3 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <button type="button" onClick={prevMonth} disabled={isThisMonth} className="p-2 rounded-full hover:bg-slate-200 disabled:opacity-30 cursor-pointer" aria-label="이전 달">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <b className="text-[#0A1D37]">
                  {calY}년 {calM + 1}월
                </b>
                <button type="button" onClick={nextMonth} className="p-2 rounded-full hover:bg-slate-200 cursor-pointer" aria-label="다음 달">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 mb-1.5">
                {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
                  <span key={d} className={i === 0 ? 'text-red-500' : i === 6 ? 'text-blue-600' : ''}>
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {days.map((x) => {
                  if (x.blank) return <span key={x.ds} />;
                  const off = x.past || x.holiday || x.left <= 0;
                  const sel = date === x.ds;
                  const tag = x.past ? '' : x.holiday ? '휴무' : x.left <= 0 ? '마감' : x.left === 1 ? '적음' : '여유';
                  return (
                    <button
                      key={x.ds}
                      type="button"
                      disabled={off}
                      onClick={() => setDate(x.ds)}
                      className={`relative h-12 sm:h-14 rounded-xl flex flex-col items-center justify-center text-sm font-semibold ${
                        x.past
                          ? 'text-slate-300 cursor-not-allowed'
                          : off
                          ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                          : sel
                          ? 'bg-[#38BDF8] text-[#0A1D37] font-extrabold'
                          : 'bg-white border border-slate-200 text-[#0A1D37] hover:border-[#38BDF8] cursor-pointer'
                      }`}
                    >
                      {x.son && !x.past && <span className="absolute top-0.5 right-0.5 text-[8px] font-black px-0.5 rounded-sm bg-amber-400 text-slate-900 leading-none">손</span>}
                      <span className="leading-none">{x.d}</span>
                      {tag && (
                        <span
                          className={`mt-1 text-[10px] font-bold leading-none ${
                            sel ? 'text-[#0A1D37]' : off ? 'text-slate-400' : x.left === 1 ? 'text-amber-500' : 'text-sky-500'
                          }`}
                        >
                          {sel ? '희망' : tag}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-3 text-[11.5px] text-slate-500 mt-3">
                <span><b className="text-sky-500">●</b> 여유</span>
                <span><b className="text-amber-500">●</b> 자리 적음</span>
                <span><b className="text-slate-300">●</b> 마감</span>
                <span><b className="text-[9px] px-0.5 rounded-sm bg-amber-400 text-slate-900">손</b> 손없는 날</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className={`rounded-2xl px-3 py-3 text-sm text-center font-bold ${date && date !== DATE_UNDECIDED ? 'bg-sky-50 border border-[#38BDF8] text-sky-700' : 'bg-slate-50 border border-slate-200 text-slate-400'}`}>
                {date && date !== DATE_UNDECIDED ? `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일 희망` : '달력에서 골라 주세요'}
              </div>
              <button type="button" onClick={() => setDate(DATE_UNDECIDED)} className={chip(date === DATE_UNDECIDED)}>
                날짜 미정
              </button>
            </div>

            <div className="mt-7 flex justify-between gap-2">
              <button type="button" onClick={() => go(1)} className={backBtn}>
                <ChevronLeft className="w-4 h-4" />
                이전
              </button>
              <button type="button" disabled={!date} onClick={() => go(3)} className={nextBtn} id="consult-step2-next">
                다음 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 3. 연락처 */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-extrabold text-[#0A1D37]">어디로 연락드릴까요?</h2>
            <p className="text-sm text-slate-500 mt-1 mb-4">남겨 주신 번호로 링크클린이 먼저 전화드려요.</p>

            <label className="block text-sm font-bold text-[#0A1D37] mb-1.5" htmlFor="consult-name">성함</label>
            <input
              id="consult-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-base focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20"
            />
            <label className="block text-sm font-bold text-[#0A1D37] mt-4 mb-1.5" htmlFor="consult-phone">
              연락처 <span className="text-red-500">*</span>
            </label>
            <input
              id="consult-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="010-0000-0000"
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-base focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20"
            />

            <p className="text-sm font-bold text-[#0A1D37] mt-4 mb-1.5">통화 편한 시간</p>
            <div className="grid grid-cols-3 gap-2">
              {(['오전', '오후', '아무때나'] as const).map((t) => (
                <button key={t} type="button" onClick={() => setCallTime(t)} className={chip(callTime === t)}>
                  {t}
                </button>
              ))}
            </div>

            <label className="block text-sm font-bold text-[#0A1D37] mt-4 mb-1.5" htmlFor="consult-memo">
              하고 싶은 말 <span className="text-slate-400 font-medium">(선택)</span>
            </label>
            <textarea
              id="consult-memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              rows={2}
              placeholder="예: 베란다 곰팡이가 심해요"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-base focus:outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/20"
            />

            <label className="flex items-start gap-2 mt-4 text-[13px] text-slate-600 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#38BDF8]" />
              <span>
                <b className="text-[#0A1D37]">[필수]</b> 상담 안내를 위한 개인정보(이름·연락처) 수집과 전화·문자 연락에 동의합니다.
              </span>
            </label>

            {error && (
              <div className="mt-4 rounded-2xl bg-red-50 border border-red-200 p-3 text-sm text-red-700 flex gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <div className="mt-7 flex justify-between gap-2">
              <button type="button" onClick={() => go(2)} className={backBtn}>
                <ChevronLeft className="w-4 h-4" />
                이전
              </button>
              <button
                type="button"
                disabled={!phoneOk || !agree || sending}
                onClick={submit}
                className={nextBtn.replace('bg-[#0A1D37] hover:bg-[#13305a]', 'bg-[#38BDF8] hover:bg-[#0EA5E9]').replace('text-white', 'text-[#0A1D37]')}
                id="wizard-final-submit-btn"
              >
                {sending ? '보내는 중…' : (<><Check className="w-4 h-4" /> 상담 신청 완료</>)}
              </button>
            </div>
            {!phoneOk && <p className="text-xs text-slate-400 mt-2 text-right">연락처를 넣으면 버튼이 눌려요</p>}
          </div>
        )}
      </div>
    </div>
  );
};
