import { pgTable, text, timestamp, integer, boolean, jsonb, varchar, uuid, index } from 'drizzle-orm/pg-core';

// Users table
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  displayName: varchar('display_name', { length: 100 }),
  bio: text('bio'),
  profilePicture: text('profile_picture'),
  gender: varchar('gender', { length: 10 }).notNull(), // 'male' or 'female'
  isPrivate: boolean('is_private').default(false),
  isFirstUser: boolean('is_first_user').default(false),
  hasDiamondStar: boolean('has_diamond_star').default(false),
  hasPlatinumStar: boolean('has_platinum_star').default(false),
  platinumStarRequestedAt: timestamp('platinum_star_requested_at'),
  lastActiveAt: timestamp('last_active_at').defaultNow(),
  followerCount: integer('follower_count').default(0),
  followingCount: integer('following_count').default(0),
  customThemeColor: varchar('custom_theme_color', { length: 7 }), // RGB hex color
  subscriptionTier: varchar('subscription_tier', { length: 20 }), // 'free', '1month', '3month', '6month', '1year'
  subscriptionExpiresAt: timestamp('subscription_expires_at'),
  coinBalance: integer('coin_balance').default(0),
  withdrawableBalance: integer('withdrawable_balance').default(0),
  rankingTier: varchar('ranking_tier', { length: 20 }).default('bronze'), // 'bronze', 'silver', 'gold'
  rankingPoints: integer('ranking_points').default(0),
  banCount: integer('ban_count').default(0),
  isBanned: boolean('is_banned').default(false),
  bannedUntil: timestamp('banned_until'),
  bannedIPs: jsonb('banned_ips').$type<string[]>().default([]),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  usernameIdx: index('username_idx').on(table.username),
  emailIdx: index('email_idx').on(table.email),
}));

// Follows table
export const follows = pgTable('follows', {
  id: uuid('id').defaultRandom().primaryKey(),
  followerId: uuid('follower_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  followingId: uuid('following_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  followerIdx: index('follower_idx').on(table.followerId),
  followingIdx: index('following_idx').on(table.followingId),
}));

// Posts table
export const posts = pgTable('posts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text('content'),
  mediaUrl: text('media_url'),
  mediaType: varchar('media_type', { length: 20 }), // 'image', 'video', 'anime_clip'
  animeClipData: jsonb('anime_clip_data').$type<{
    animeId: string;
    episodeId: string;
    startTime: number;
    endTime: number;
    title: string;
  }>(),
  likeCount: integer('like_count').default(0),
  commentCount: integer('comment_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  userIdx: index('post_user_idx').on(table.userId),
  createdAtIdx: index('post_created_at_idx').on(table.createdAt),
}));

// Comments table
export const comments = pgTable('comments', {
  id: uuid('id').defaultRandom().primaryKey(),
  postId: uuid('post_id').notNull().references(() => posts.id, { onDelete: 'cascade' }),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  postIdx: index('comment_post_idx').on(table.postId),
}));

// Likes table
export const likes = pgTable('likes', {
  id: uuid('id').defaultRandom().primaryKey(),
  postId: uuid('post_id').notNull().references(() => posts.id, { onDelete: 'cascade' }),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  postUserIdx: index('like_post_user_idx').on(table.postId, table.userId),
}));

// Messages table
export const messages = pgTable('messages', {
  id: uuid('id').defaultRandom().primaryKey(),
  senderId: uuid('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  receiverId: uuid('receiver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  senderIdx: index('message_sender_idx').on(table.senderId),
  receiverIdx: index('message_receiver_idx').on(table.receiverId),
}));

// Live Streams table
export const liveStreams = pgTable('live_streams', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  thumbnailUrl: text('thumbnail_url'),
  streamUrl: text('stream_url'),
  isLive: boolean('is_live').default(true),
  viewerCount: integer('viewer_count').default(0),
  totalEarnings: integer('total_earnings').default(0),
  startedAt: timestamp('started_at').defaultNow(),
  endedAt: timestamp('ended_at'),
}, (table) => ({
  userIdx: index('stream_user_idx').on(table.userId),
  isLiveIdx: index('stream_is_live_idx').on(table.isLive),
}));

// Star Gifts table
export const starGifts = pgTable('star_gifts', {
  id: uuid('id').defaultRandom().primaryKey(),
  streamId: uuid('stream_id').notNull().references(() => liveStreams.id, { onDelete: 'cascade' }),
  senderId: uuid('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  receiverId: uuid('receiver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  starType: varchar('star_type', { length: 20 }).notNull(), // 'pink', 'bronze', 'silver', 'gold', 'platinum', 'diamond'
  coinValue: integer('coin_value').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  streamIdx: index('gift_stream_idx').on(table.streamId),
  receiverIdx: index('gift_receiver_idx').on(table.receiverId),
}));

// Reports table
export const reports = pgTable('reports', {
  id: uuid('id').defaultRandom().primaryKey(),
  reporterId: uuid('reporter_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  reportedUserId: uuid('reported_user_id').references(() => users.id, { onDelete: 'cascade' }),
  reportedPostId: uuid('reported_post_id').references(() => posts.id, { onDelete: 'cascade' }),
  reason: text('reason').notNull(),
  status: varchar('status', { length: 20 }).default('pending'), // 'pending', 'approved', 'rejected'
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  reportedUserIdx: index('report_user_idx').on(table.reportedUserId),
  createdAtIdx: index('report_created_at_idx').on(table.createdAt),
}));

// Daily Tasks table
export const dailyTasks = pgTable('daily_tasks', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  difficulty: varchar('difficulty', { length: 20 }).notNull(), // 'easy', 'medium', 'hard'
  trophyReward: integer('trophy_reward').notNull(),
  isHidden: boolean('is_hidden').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

// User Task Progress table
export const userTaskProgress = pgTable('user_task_progress', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  taskId: uuid('task_id').notNull().references(() => dailyTasks.id, { onDelete: 'cascade' }),
  isCompleted: boolean('is_completed').default(false),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  userTaskIdx: index('user_task_idx').on(table.userId, table.taskId),
}));

// Platinum Star Requests table
export const platinumStarRequests = pgTable('platinum_star_requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  selfieUrl: text('selfie_url').notNull(),
  status: varchar('status', { length: 20 }).default('pending'), // 'pending', 'approved', 'rejected'
  reviewedBy: uuid('reviewed_by').references(() => users.id),
  reviewedAt: timestamp('reviewed_at'),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  userIdx: index('platinum_request_user_idx').on(table.userId),
  statusIdx: index('platinum_request_status_idx').on(table.status),
}));

// Transactions table
export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 50 }).notNull(), // 'subscription', 'star_gift', 'donation', 'withdrawal'
  amount: integer('amount').notNull(),
  currency: varchar('currency', { length: 10 }).default('USD'),
  status: varchar('status', { length: 20 }).default('completed'), // 'pending', 'completed', 'failed'
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  userIdx: index('transaction_user_idx').on(table.userId),
  typeIdx: index('transaction_type_idx').on(table.type),
}));
