import { pgTable, text, timestamp, serial } from 'drizzle-orm/pg-core'

// Consultations table for landing page form submissions
export const consultations = pgTable('consultations', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  businessDuration: text('business_duration'),
  situation: text('situation'),
  status: text('status').notNull().default('pending'),
  notes: text('notes'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Consultation = typeof consultations.$inferSelect
export type NewConsultation = typeof consultations.$inferInsert
