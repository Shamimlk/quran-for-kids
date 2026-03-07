import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, surahs, ayahs, wordMeanings, userProgress, userAnswers, userGamification, badges, userBadges, contactSubmissions } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Quran Learning Queries

export async function getAllSurahs() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(surahs);
}

export async function getSurahById(surahId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(surahs).where(eq(surahs.id, surahId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAyahsBySurah(surahId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(ayahs).where(eq(ayahs.surahId, surahId)).orderBy(asc(ayahs.ayahNumber));
}

export async function getAyahById(ayahId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(ayahs).where(eq(ayahs.id, ayahId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getWordMeaningsByAyah(ayahId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(wordMeanings).where(eq(wordMeanings.ayahId, ayahId));
}

export async function getUserProgress(userId: number, surahId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(userProgress).where(
    and(eq(userProgress.userId, userId), eq(userProgress.surahId, surahId))
  );
}

export async function getUserGamification(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(userGamification).where(eq(userGamification.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createOrUpdateUserGamification(userId: number, data: Partial<typeof userGamification.$inferInsert>) {
  const db = await getDb();
  if (!db) return;
  
  const existing = await getUserGamification(userId);
  if (existing) {
    await db.update(userGamification).set(data).where(eq(userGamification.userId, userId));
  } else {
    await db.insert(userGamification).values({ userId, ...data });
  }
}

export async function getUserBadges(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    badge: badges,
    earnedAt: userBadges.earnedAt,
  }).from(userBadges)
    .innerJoin(badges, eq(userBadges.badgeId, badges.id))
    .where(eq(userBadges.userId, userId));
  return result;
}

export async function awardBadgeToUser(userId: number, badgeKey: string) {
  const db = await getDb();
  if (!db) return;
  
  const badge = await db.select().from(badges).where(eq(badges.badgeKey, badgeKey)).limit(1);
  if (badge.length === 0) return;
  
  const existing = await db.select().from(userBadges).where(
    and(eq(userBadges.userId, userId), eq(userBadges.badgeId, badge[0].id))
  ).limit(1);
  
  if (existing.length === 0) {
    await db.insert(userBadges).values({ userId, badgeId: badge[0].id });
  }
}

export async function saveUserAnswer(userId: number, ayahId: number, level: number, answer: string, aiScore: number, aiFeedback: string) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(userAnswers).values({
    userId,
    ayahId,
    level,
    answer,
    aiScore: aiScore.toString() as any,
    aiFeedback,
  });
}

export async function saveContactSubmission(name: string, email: string, message: string) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(contactSubmissions).values({
    name,
    email,
    message,
  });
}

export async function getContactSubmissions() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
}
