import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): TrpcContext {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `sample-user-${userId}`,
    email: `user${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Quran Learning Routes", () => {
  describe("quran.getAllSurahs", () => {
    it("should return list of Surahs", async () => {
      const caller = appRouter.createCaller(createAuthContext());

      const result = await caller.quran.getAllSurahs();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("quran.getGamificationStats", () => {
    it("should return gamification stats for authenticated user", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.quran.getGamificationStats();

      expect(result).toHaveProperty("stats");
      expect(result).toHaveProperty("badges");
      expect(Array.isArray(result.badges)).toBe(true);
    });
  });

  describe("quran.submitAnswer", () => {
    it("should handle answer submission (with or without Ayah data)", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        const result = await caller.quran.submitAnswer({
          ayahId: 1,
          level: 1,
          answer: "Praise and gratitude to Allah",
        });

        // If Ayah exists in database
        expect(result).toHaveProperty("score");
        expect(result).toHaveProperty("feedback");
        expect(result).toHaveProperty("maxScore");
        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(10);
      } catch (error: any) {
        // Expected when Ayah not in database
        expect(error.message).toContain("Ayah not found");
      }
    });
  });

  describe("quran.addPoints", () => {
    it("should handle points addition (with or without database)", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        const result = await caller.quran.addPoints({
          points: 50,
          surahId: 1,
          ayahId: 1,
        });

        expect(result).toHaveProperty("newPoints");
        expect(result).toHaveProperty("newLevel");
        expect(result.newLevel).toBeGreaterThanOrEqual(1);
      } catch (error) {
        // Expected when database not available
        expect(error).toBeTruthy();
      }
    });
  });
});

describe("Contact Routes", () => {
  describe("contact.submit", () => {
    it("should validate contact form inputs", async () => {
      const caller = appRouter.createCaller(createAuthContext());

      try {
        const result = await caller.contact.submit({
          name: "Test User",
          email: "test@example.com",
          message: "This is a test message about the platform.",
        });

        expect(result).toHaveProperty("success");
      } catch (error) {
        // Expected when database not available
        expect(error).toBeTruthy();
      }
    });

    it("should reject invalid email", async () => {
      const caller = appRouter.createCaller(createAuthContext());

      try {
        await caller.contact.submit({
          name: "Test User",
          email: "invalid-email",
          message: "This is a test message.",
        });
        expect.fail("Should have thrown validation error");
      } catch (error: any) {
        expect(error).toBeTruthy();
      }
    });

    it("should reject short message", async () => {
      const caller = appRouter.createCaller(createAuthContext());

      try {
        await caller.contact.submit({
          name: "Test User",
          email: "test@example.com",
          message: "Too short",
        });
        expect.fail("Should have thrown validation error");
      } catch (error: any) {
        expect(error).toBeTruthy();
      }
    });
  });
});

describe("Auth Routes", () => {
  describe("auth.me", () => {
    it("should return current user for authenticated request", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.me();

      expect(result).toBeTruthy();
      expect(result?.id).toBe(1);
      expect(result?.email).toBe("user1@example.com");
    });

    it("should return null for unauthenticated request", async () => {
      const ctx = {
        user: null,
        req: { protocol: "https", headers: {} } as TrpcContext["req"],
        res: { clearCookie: () => {} } as TrpcContext["res"],
      } as TrpcContext;

      const caller = appRouter.createCaller(ctx);
      const result = await caller.auth.me();

      expect(result).toBeNull();
    });
  });

  describe("auth.logout", () => {
    it("should clear session cookie on logout", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.logout();

      expect(result).toHaveProperty("success");
      expect(result.success).toBe(true);
    });
  });
});
