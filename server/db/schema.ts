import {
  pgTable,
  integer,
  text,
  timestamp,
  boolean,
  uuid,
  numeric,
  uniqueIndex
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  walletAddress: text('wallet_address').primaryKey(),
  email: text('email').unique(),
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  isPro: boolean('is_pro').default(false).notNull(),
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id')
})

export const userFavourites = pgTable(
  'user_favorites',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.walletAddress, { onDelete: 'cascade' }),
    coinId: text('coin_id').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
  },
  (table) => {
    return {
      userCoinUnique: uniqueIndex('user_coin_unique').on(table.userId, table.coinId)
    }
  }
)

export const cryptoAlerts = pgTable('crypto_alerts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.walletAddress, { onDelete: 'cascade' }),
  coinId: text('coin_id').notNull(),
  targetPrice: numeric('target_price').notNull(),
  condition: text('condition', { enum: ['above', 'below'] }).notNull(),
  isTriggered: boolean('is_triggered').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
})

export const stripeEvents = pgTable('stripe_events', {
  id: uuid('id').defaultRandom().primaryKey(),
  stripeEventId: text('stripe_event_id').notNull().unique(), // Защита от дублей вебхуков
  eventType: text('event_type').notNull(),
  processed: boolean('processed').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
})

export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.walletAddress, { onDelete: 'cascade' }),
  amount: integer('amount').notNull(), // Храним в центах! $9.99 = 999
  currency: text('currency').default('usd').notNull(),
  status: text('status', { enum: ['success', 'pending', 'failed'] }).notNull(),
  stripeInvoiceId: text('stripe_invoice_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
})

export const userSessions = pgTable('user_sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.walletAddress, { onDelete: 'cascade' }),
  sessionToken: text('session_token').notNull().unique(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
})
