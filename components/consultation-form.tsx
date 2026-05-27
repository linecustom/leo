'use client'

import { useState } from 'react'
import { submitConsultation } from '@/app/actions/consultations'

export function ConsultationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ success: boolean; error?: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    const formData = new FormData(e.currentTarget)
    const response = await submitConsultation(formData)
    
    setResult(response)
    setIsSubmitting(false)

    if (response.success) {
      e.currentTarget.reset()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-3xl p-6 md:p-8 space-y-6">
      {result?.success && (
        <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 text-center">
          <p className="text-primary font-semibold">상담 신청이 완료되었습니다!</p>
          <p className="text-muted-foreground text-sm mt-1">확인 후 순차적으로 연락드리겠습니다.</p>
        </div>
      )}

      {result?.error && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-4 text-center">
          <p className="text-destructive font-semibold">{result.error}</p>
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">
          이름 <span className="text-primary">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="이름 입력"
          className="w-full bg-input border border-border rounded-2xl px-5 py-4 outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
        />
      </div>



      <div>
        <label htmlFor="businessDuration" className="block text-sm text-muted-foreground mb-2">
          사업 운영 기간
        </label>
        <input
          id="businessDuration"
          name="businessDuration"
          type="text"
          placeholder="예: 3년 / 폐업 상태 / 신규 예정 등"
          className="w-full bg-input border border-border rounded-2xl px-5 py-4 outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div>
        <label htmlFor="situation" className="block text-sm text-muted-foreground mb-2">
          현재 상황
        </label>
        <textarea
          id="situation"
          name="situation"
          rows={5}
          placeholder="현재 상황이나 궁금한 내용을 자유롭게 작성해주세요."
          className="w-full bg-input border border-border rounded-2xl px-5 py-4 outline-none focus:border-primary transition-colors resize-none text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:brightness-110 disabled:opacity-50 transition-all text-primary-foreground font-bold text-lg py-5 rounded-2xl"
      >
        {isSubmitting ? '신청 중...' : '무료 상담 신청하기'}
      </button>

      <p className="text-xs text-muted-foreground text-center">
        상담 신청 시 개인정보 수집 및 이용에 동의하게 됩니다.
      </p>
    </form>
  )
}
