import { getConsultations } from '@/app/actions/consultations'
import { AdminConsultationTable } from '@/components/admin-consultation-table'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const consultations = await getConsultations()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">소상공인 구조대</h1>
            <p className="text-sm text-muted-foreground">관리자 대시보드</p>
          </div>
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            랜딩페이지 보기
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">상담 신청 목록</h2>
          <p className="text-muted-foreground">
            총 {consultations.length}건의 상담 신청이 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-muted-foreground text-sm mb-1">전체</p>
            <p className="text-3xl font-bold text-foreground">{consultations.length}</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-muted-foreground text-sm mb-1">대기중</p>
            <p className="text-3xl font-bold text-primary">
              {consultations.filter((c) => c.status === 'pending').length}
            </p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-muted-foreground text-sm mb-1">진행중</p>
            <p className="text-3xl font-bold text-blue-500">
              {consultations.filter((c) => c.status === 'in_progress').length}
            </p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-muted-foreground text-sm mb-1">완료</p>
            <p className="text-3xl font-bold text-green-500">
              {consultations.filter((c) => c.status === 'completed').length}
            </p>
          </div>
        </div>

        <AdminConsultationTable consultations={consultations} />
      </main>
    </div>
  )
}
