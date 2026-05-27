'use server'

import { db } from '@/lib/db'
import { consultations } from '@/lib/db/schema'
import { desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function submitConsultation(formData: FormData) {
  const name = formData.get('name') as string
  const businessDuration = formData.get('businessDuration') as string
  const situation = formData.get('situation') as string

  if (!name) {
    return { success: false, error: '이름은 필수입니다.' }
  }

  try {
    await db.insert(consultations).values({
      name,
      businessDuration,
      situation,
      status: 'pending',
    })

    revalidatePath('/admin')
    return { success: true }
  } catch (error) {
    console.error('Failed to submit consultation:', error)
    return { success: false, error: '상담 신청 중 오류가 발생했습니다.' }
  }
}

export async function getConsultations() {
  return db.select().from(consultations).orderBy(desc(consultations.createdAt))
}

export async function updateConsultationStatus(id: number, status: string) {
  await db
    .update(consultations)
    .set({ status, updatedAt: new Date() })
    .where(eq(consultations.id, id))
  revalidatePath('/admin')
}

export async function updateConsultationNotes(id: number, notes: string) {
  await db
    .update(consultations)
    .set({ notes, updatedAt: new Date() })
    .where(eq(consultations.id, id))
  revalidatePath('/admin')
}
