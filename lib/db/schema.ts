import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const jobs = pgTable('jobs', {
  id: text('id').primaryKey(),
  company: text('companyName').notNull(),
  role: text('role').notNull(),
  location: text('location').notNull(),
  details: text('details').notNull(),
  applyUrl: text('apply_url'),
  createdAt: timestamp('createdAt').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  userId: text('createdBy').notNull(),
})
