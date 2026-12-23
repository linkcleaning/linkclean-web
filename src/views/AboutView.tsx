import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Calendar, ShieldCheck, Award, Users, FileCheck, ChevronRight } from 'lucide-react';
import { PressMentionCard } from '../components/PressMentionCard';
import { SERVICE_DETAILS } from '../data/initialData';
import { LinkAppsCard } from '../components/LinkAppsCard';
import { OwnerEquipmentSection } from '../components/OwnerEquipmentSection';

export const AboutView: React.FC = () => {
  const { goToReservationWithService, goToServiceDetail } = useApp();
  const press = SERVICE_DETAILS['memorial']?.press;

  return (
    <div className="py-10 sm:py-16 space-y-10 sm:space-y-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Brand Hero Bento Header */}
      <div className="bg-[#0A1D37] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#38BDF8]/15 text-[#38BDF8] border border-[#38BDF8]/30">
            <Sparkles className="w-3.5 h-3.5" />
            ABOUT LINKCLEAN
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            청소는 꼼꼼하게,<br className="sm:hidden" />
            견적은 정확하게.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            링크클린은 공간의 상태를 직접 확인하고 고객에게 꼭 필요한 맞춤 청소 솔루션을 정직하게 제안합니다.
          </p>
        </div>
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-white/10 border border-white/20 p-2 flex items-center justify-center shrink-0 backdrop-blur-xs shadow-inner">
          <img
            src="/logo.png?v=2"
            alt="링크클린 공식 마스코트"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Brand Story & Philosophy - Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-sm flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-2 text-[#38BDF8] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            링크클린의 설립 철학
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1D37] leading-snug">
            “왜 청소업체를 부를 때마다<br />
            불안하고 추가금을 걱정해야 할까요?”
          </h2>
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              많은 고객님들이 전화나 사진 몇 장만으로 대략적인 견적을 받고 안심했다가, 시공 당일 현장에서 온갖 이유로 수십만 원의 추가금을 요구받는 불편한 경험을 겪습니다.
            </p>
            <p>
              링크클린은 이러한 불합리한 관행을 끊어내기 위해 시작되었습니다. 우리는 <strong className="text-[#0A1D37]">사전 방문 실측</strong>을 통해 공간의 창호 상태, 오염 강도, 자재 특성을 전문가가 눈으로 확인하고, 약속된 견적서 그대로 정직하게 시공합니다.
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-[#0A1D37] font-bold text-xs sm:text-sm">
              고객님이 문을 열고 들어섰을 때 느끼는 깨끗함과 안도감, 그것이 링크클린이 일하는 기준입니다.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl p-3 border border-slate-100 shadow-sm overflow-hidden flex">
          <div className="rounded-2xl overflow-hidden w-full bg-white flex items-center justify-center">
            <img
              src="/images/about/waste_poster.jpg"
              alt="제주 청소업체 링크클린 — 폐기물 청소, 신속하고 깔끔하게 청소합니다 (064-763-4545)"
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* 자격·인증 */}
      <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-100 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-extrabold text-[#38BDF8] uppercase tracking-wider">CERTIFIED</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1D37] tracking-tight leading-snug">
            청소관리사 1급<br />자격을 갖춘 대표가 직접 책임집니다
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            링크클린 대표는 한국능력개발진흥원 <strong className="text-[#0A1D37]">청소관리사 1급</strong> 자격을 취득했습니다.
            공간과 자재에 맞는 약품·장비 선택부터 마무리 검수까지, 배운 기준 그대로 현장에서 지킵니다.
          </p>
          <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5">
            <li className="flex gap-2"><Award className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" /><span>자격명: 청소관리사 (Cleaning Management) 1급</span></li>
            <li className="flex gap-2"><FileCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" /><span>자격번호: 2023-CM1-0009S · 취득일 2023.03.22</span></li>
            <li className="flex gap-2"><ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" /><span>발급기관: 한국능력개발진흥원 (등록번호 2017-005649)</span></li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <a href="/images/about/certificate.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:shadow-md transition-shadow">
            <img
              src="/images/about/certificate.jpg"
              alt="링크클린 대표 청소관리사 1급 자격증 및 자격증 카드"
              className="w-full h-auto"
              loading="lazy"
            />
          </a>
          <p className="text-[11px] text-slate-400 mt-1.5 text-center">사진을 누르면 크게 볼 수 있습니다</p>
        </div>
      </div>

      {/* 언론 보도 */}
      {press && (
        <div className="space-y-4">
          <div>
            <span className="text-xs font-extrabold text-[#38BDF8] uppercase tracking-wider">PRESS</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1D37] tracking-tight mt-1">
              언론 보도
            </h3>
          </div>
          <PressMentionCard press={press} />
          <button
            onClick={() => goToServiceDetail('memorial')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0A1D37] cursor-pointer"
          >
            유품정리·특수청소 서비스 안내 보기
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Core Service Principles - Bento 4 Grid */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-extrabold text-[#38BDF8] uppercase tracking-wider">OUR VALUES</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1D37] tracking-tight mt-1">
            링크클린의 4대 서비스 원칙
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            고객과의 신뢰를 지키기 위해 타협하지 않는 링크클린의 약속입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: FileCheck,
              title: '100% 실측 정찰제',
              desc: '공간의 오염도와 작업 범위를 사전 실측하여 현장 추가금 없이 확정 견적을 제공합니다.'
            },
            {
              icon: ShieldCheck,
              title: '인체 무해 친환경 약품',
              desc: '독한 화학 락스 대신 생분해성 친환경 세제와 140℃ 고온 스팀 살균 장비를 기본 사용합니다.'
            },
            {
              icon: Users,
              title: '교육 수료 마스터 시공',
              desc: '본사 정기 교육을 수료한 마스터가 시공합니다. 현장마다 같은 기준과 순서로 꼼꼼하게 작업합니다.'
            },
            {
              icon: Award,
              title: '사후 A/S 무상 보증',
              desc: '시공 후 미비한 부분이 있을 경우 무상 재시공을 책임지는 사후 보증제를 실시합니다.'
            }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-sm hover:border-[#38BDF8]/40 transition-all flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#38BDF8] flex items-center justify-center mb-5 border border-blue-100">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-[#0A1D37] mb-2">{item.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 대표 직접 시공 · 보유 장비 (대표님 12/23 리뉴얼) */}
      <OwnerEquipmentSection />

      {/* 링크클린이 만든 무료 생활앱 (홈에서 옮김 — 대표님 12/23) */}
      <LinkAppsCard />

      {/* Final Action CTA - Bento Card */}
      <div className="bg-[#0A1D37] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm relative overflow-hidden">
        <div className="max-w-xl mx-auto space-y-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            직접 확인하고 약속하는 링크클린의 청소,<br />
            지금 무료 상담을 신청해 보세요.
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm">
            청소 종류와 평수만 남겨 주시면 전화로 먼저 상담드리고, 필요할 때만 무료로 방문해 정확히 견적을 드립니다.
          </p>
        </div>
        <div>
          <button
            onClick={() => goToReservationWithService('move-in')}
            className="px-8 py-3.5 rounded-full bg-[#38BDF8] hover:bg-[#0EA5E9] text-white font-extrabold text-sm shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer"
            id="about-reserve-btn"
          >
            <Calendar className="w-4 h-4" />
            무료 상담 신청하기
          </button>
        </div>
      </div>
    </div>
  );
};
