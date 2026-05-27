'use client'

import { useState } from 'react'
import { updateConsultationStatus, updateConsultationNotes } from '@/app/actions/consultations'
import type { Consultation } from '@/lib/db/schema'

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: '대기중', color: 'bg-primary/20 text-primary' },
  in_progress: { label: '진행중', color: 'bg-blue-500/20 text-blue-400' },
  completed: { label: '완료', color: 'bg-green-500/20 text-green-400' },
  cancelled: { label: '취소', color: 'bg-red-500/20 text-red-400' },
}

export function AdminConsultationTable({ consultations }: { consultations: Consultation[] }) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [notes, setNotes] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const selectedConsultation = consultations.find((c) => c.id === selectedId)

  async function handleStatusChange(id: number, status: string) {
    setIsUpdating(true)
    await updateConsultationStatus(id, status)
    setIsUpdating(false)
  }

  async function handleNotesUpdate() {
    if (selectedId === null) return
    setIsUpdating(true)
    await updateConsultationNotes(selectedId, notes)
    setIsUpdating(false)
  }

  function openDetail(consultation: Consultation) {
    setSelectedId(consultation.id)
    setNotes(consultation.notes || '')
  }

  function formatDate(date: Date) {
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date))
  }

  return (
    <div className="flex gap-6">
      {/* Table */}
      <div className="flex-1 bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">이름</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">연락처</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">운영 기간</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">상태</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">신청일</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground">관리</th>
              </tr>
            </thead>
            <tbody>
              {consultations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    아직 상담 신청이 없습니다.
                  </td>
                </tr>
              ) : (
                consultations.map((consultation) => (
                  <tr
                    key={consultation.id}
                    className={`border-b border-border hover:bg-muted/20 transition-colors ${
                      selectedId === consultation.id ? 'bg-muted/30' : ''
                    }`}
                  >
                    <td className="px-6 py-4 font-medium text-foreground">{consultation.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{consultation.phone}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {consultation.businessDuration || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={consultation.status}
                        onChange={(e) => handleStatusChange(consultation.id, e.target.value)}
                        disabled={isUpdating}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          statusLabels[consultation.status]?.color || statusLabels.pending.color
                        } bg-transparent border-0 cursor-pointer`}
                      >
                        <option value="pending">대기중</option>
                        <option value="in_progress">진행중</option>
                        <option value="completed">완료</option>
                        <option value="cancelled">취소</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {formatDate(consultation.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openDetail(consultation)}
                        className="text-sm text-primary hover:underline"
                      >
                        상세보기
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedConsultation && (
        <div className="w-96 bg-card border border-border rounded-2xl p-6 h-fit sticky top-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-foreground">상세 정보</h3>
            <button
              onClick={() => setSelectedId(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              닫기
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">이름</p>
              <p className="font-medium text-foreground">{selectedConsultation.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">연락처</p>
              <p className="font-medium text-foreground">{selectedConsultation.phone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">사업 운영 기간</p>
              <p className="font-medium text-foreground">
                {selectedConsultation.businessDuration || '-'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">현재 상황</p>
              <p className="text-foreground leading-relaxed">
                {selectedConsultation.situation || '-'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">신청일</p>
              <p className="text-foreground">{formatDate(selectedConsultation.createdAt)}</p>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">메모</p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="상담 내용이나 메모를 입력하세요..."
                rows={4}
                className="w-full bg-input border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground resize-none focus:border-primary outline-none transition-colors"
              />
              <button
                onClick={handleNotesUpdate}
                disabled={isUpdating}
                className="mt-3 w-full bg-primary text-primary-foreground font-medium py-2 rounded-xl hover:brightness-110 transition-all disabled:opacity-50"
              >
                {isUpdating ? '저장 중...' : '메모 저장'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
