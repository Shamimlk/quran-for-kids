import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Quran Learning Tables

export const surahs = mysqlTable("surahs", {
  id: int("id").autoincrement().primaryKey(),
  surahNumber: int("surahNumber").notNull().unique(),
  arabicName: varchar("arabicName", { length: 255 }).notNull(),
  englishName: varchar("englishName", { length: 255 }).notNull(),
  urduName: varchar("urduName", { length: 255 }),
  totalAyahs: int("totalAyahs").notNull(),
  revelation: varchar("revelation", { length: 50 }), // Meccan or Medinan
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Surah = typeof surahs.$inferSelect;
export type InsertSurah = typeof surahs.$inferInsert;

export const ayahs = mysqlTable("ayahs", {
  id: int("id").autoincrement().primaryKey(),
  surahId: int("surahId").notNull(),
  ayahNumber: int("ayahNumber").notNull(),
  arabicText: text("arabicText").notNull(),
  transliteration: text("transliteration"),
  englishTranslation: text("englishTranslation"),
  urduTranslation: text("urduTranslation"),
  audioUrl: varchar("audioUrl", { length: 500 }),
  sahihInternational: text("sahihInternational"),
  yusufAli: text("yusufAli"),
  pickthall: text("pickthall"),
  urduTafsir: text("urduTafsir"),
  tafsirSummary: text("tafsirSummary"),
  tafsirUrdu: text("tafsirUrdu"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Ayah = typeof ayahs.$inferSelect;
export type InsertAyah = typeof ayahs.$inferInsert;

export const wordMeanings = mysqlTable("wordMeanings", {
  id: int("id").autoincrement().primaryKey(),
  ayahId: int("ayahId").notNull(),
  wordNumber: int("wordNumber").notNull(),
  arabicWord: varchar("arabicWord", { length: 255 }).notNull(),
  transliteration: varchar("transliteration", { length: 255 }),
  englishMeaning: text("englishMeaning"),
  urduMeaning: text("urduMeaning"),
  audioUrl: varchar("audioUrl", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WordMeaning = typeof wordMeanings.$inferSelect;
export type InsertWordMeaning = typeof wordMeanings.$inferInsert;

export const userProgress = mysqlTable("userProgress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  surahId: int("surahId").notNull(),
  ayahId: int("ayahId"),
  level: int("level").default(1), // 1=word meaning, 2=comprehension, 3=reflection
  completed: boolean("completed").default(false),
  score: decimal("score", { precision: 5, scale: 2 }),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

export const userAnswers = mysqlTable("userAnswers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  ayahId: int("ayahId").notNull(),
  level: int("level").notNull(), // 1=word, 2=comprehension, 3=reflection
  answer: text("answer"),
  aiScore: decimal("aiScore", { precision: 5, scale: 2 }),
  aiFeedback: text("aiFeedback"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserAnswer = typeof userAnswers.$inferSelect;
export type InsertUserAnswer = typeof userAnswers.$inferInsert;

export const userGamification = mysqlTable("userGamification", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  totalPoints: int("totalPoints").default(0),
  currentLevel: int("currentLevel").default(1),
  currentStreak: int("currentStreak").default(0),
  longestStreak: int("longestStreak").default(0),
  lastActivityDate: timestamp("lastActivityDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserGamification = typeof userGamification.$inferSelect;
export type InsertUserGamification = typeof userGamification.$inferInsert;

export const badges = mysqlTable("badges", {
  id: int("id").autoincrement().primaryKey(),
  badgeKey: varchar("badgeKey", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  icon: varchar("icon", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Badge = typeof badges.$inferSelect;
export type InsertBadge = typeof badges.$inferInsert;

export const userBadges = mysqlTable("userBadges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  badgeId: int("badgeId").notNull(),
  earnedAt: timestamp("earnedAt").defaultNow().notNull(),
});

export type UserBadge = typeof userBadges.$inferSelect;
export type InsertUserBadge = typeof userBadges.$inferInsert;

export const contactSubmissions = mysqlTable("contactSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;
