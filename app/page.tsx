import { ShieldCheck, FileText, Headphones, TrendingUp } from 'lucide-react'
import { ConsultationForm } from '@/components/consultation-form'

const services = [
  {
    icon: ShieldCheck,
    title: '정책자금 진단',
    description: '현재 상황에 맞는 정부 지원 정책을 분석하고 최적의 자금 솔루션을 제안합니다.',
  },
  {
    icon: FileText,
    title: '서류 대행',
    description: '복잡한 신청 서류 작성부터 준비 과정까지 전문가가 동행합니다.',
  },
  {
    icon: Headphones,
    title: '1:1 맞춤 상담',
    description: '업종과 상황에 맞는 개인별 맞춤 컨설팅으로 성공률을 높입니다.',
  },
  {
    icon: TrendingUp,
    title: '사후 관리',
    description: '자금 확보 이후에도 안정적인 사업 운영을 위한 지속적인 지원을 제공합니다.',
  },
]

const steps = [
  { number: '01', title: '상담 신청', description: '간단한 정보 입력 후 무료 상담 신청' },
  { number: '02', title: '상황 분석', description: '전문 컨설턴트의 맞춤형 상황 분석' },
  { number: '03', title: '자금 매칭', description: '최적의 정책자금 및 지원사업 매칭' },
  { number: '04', title: '신청 안내', description: '서류 작성 및 신청 방법 안내' },
  { number: '05', title: '자금 확보', description: '승인 및 자금 수령 완료' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Background gradient effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
            <span className="text-primary text-sm font-medium">정부 정책자금 전문 컨설팅</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-balance">
            <span className="text-foreground">소상공인을 위한</span>
            <br />
            <span className="text-primary">구조대가 왔습니다</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            어려운 정책자금, 복잡한 서류 작업
            <br className="hidden md:block" />
            이제 전문가에게 맡기고 사업에만 집중하세요
          </p>
          
          <a
            href="#apply"
            className="inline-block bg-primary hover:brightness-110 transition-all text-primary-foreground font-bold text-lg px-10 py-5 rounded-2xl shadow-lg shadow-primary/20"
          >
            무료 상담 신청
          </a>

          <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-12 text-muted-foreground">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">2,500+</p>
              <p className="text-sm mt-1">누적 상담 건수</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">92%</p>
              <p className="text-sm mt-1">승인율</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">10년+</p>
              <p className="text-sm mt-1">업력</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Highlight Section */}
      <section className="py-16 md:py-24 px-6 bg-primary relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05),transparent_50%)]" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-block mb-8 px-6 py-3 bg-background/10 backdrop-blur-sm border border-background/20 rounded-full">
            <span className="text-background font-bold text-lg">특별 안내</span>
          </div>
          
          <div className="space-y-6 mb-10">
            <p className="text-2xl md:text-4xl font-black text-background leading-tight">
              성공보수 <span className="line-through opacity-70">없습니다</span>
            </p>
            <p className="text-2xl md:text-4xl font-black text-background leading-tight">
              수백 수천만원의 수수료 <span className="line-through opacity-70">없습니다</span>
            </p>
          </div>
          
          <div className="bg-background/10 backdrop-blur-sm border-2 border-background/30 rounded-3xl p-8 md:p-12 mb-10">
            <p className="text-lg md:text-xl text-background/80 mb-4 font-medium">50분 한정</p>
            <p className="text-4xl md:text-6xl font-black text-background mb-2">
              건당 <span className="text-background underline decoration-4 underline-offset-8">50만원</span>만
            </p>
            <p className="text-2xl md:text-3xl font-bold text-background mt-4">받겠습니다</p>
          </div>
          
          <p className="text-xl md:text-2xl text-background/90 font-medium leading-relaxed text-pretty">
            너도 나도 힘든 이 시기,
            <br />
            <span className="font-black text-background">대표님의 구조대가 되겠습니다.</span>
          </p>
        </div>
      </section>

      {/* Empathy Section */}
      <section className="py-20 md:py-32 px-6 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-8 text-balance">
            혹시 이런 고민 있으신가요?
          </h2>
          
          <div className="space-y-4 text-left max-w-2xl mx-auto">
            {[
              '정책자금이 있다는 건 알지만, 어디서부터 시작해야 할지 모르겠어요',
              '서류가 너무 복잡해서 신청을 포기했어요',
              '대출은 부담스럽고, 정부 지원을 받고 싶은데 방법을 모르겠어요',
              '사업이 어려운데 도움받을 곳이 없어요',
              '기관별 대출받는 순서와 조합이 있다는데 어려워요',
            ].map((text, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-background/50 rounded-2xl border border-border"
              >
                <span className="text-primary text-2xl">?</span>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-primary/5 border border-primary/20 rounded-3xl">
            <p className="text-xl md:text-2xl font-bold text-foreground mb-2">
              걱정하지 마세요.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              소상공인 구조대가 처음부터 끝까지 함께합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-balance">
              전문가가 도와드립니다
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              10년 이상의 경험을 바탕으로 소상공인 여러분의 성공적인 자금 확보를 지원합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-card border border-border rounded-3xl hover:border-primary/50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 px-6 bg-card">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-balance">
              간단한 5단계 진행 절차
            </h2>
            <p className="text-muted-foreground text-lg">
              복잡한 과정은 저희가, ���표님은 간단한 지시만 따라주세요
            </p>
          </div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
            
            <div className="grid md:grid-cols-5 gap-6 md:gap-4">
              {steps.map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className="relative z-10 w-16 h-16 mx-auto mb-4 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">{step.number}</span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="apply" className="py-20 md:py-32 px-6 scroll-mt-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-balance">
              무료 상담 신청
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              신청 내용을 남겨주시면
              <br className="md:hidden" />
              확인 후 순차적으로 연락드립니다.
            </p>
          </div>

          <ConsultationForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl font-bold text-foreground mb-2">소상공인 구조대</p>
          <p className="text-muted-foreground mb-6">소상공인 · 자영업자 정책자금 컨설팅</p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <span>이메일: sosang119@naver.com</span>
          </div>
          
          <p className="text-xs text-muted-foreground mt-8">
            Copyright 2024. 소상공인 구조대. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
