import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Quran Learning Routes
  quran: router({
    // Get all Surahs
    getAllSurahs: publicProcedure.query(async () => {
      return await db.getAllSurahs();
    }),

    // Get specific Surah with all Ayahs
    getSurah: publicProcedure
      .input(z.object({ surahId: z.number() }))
      .query(async ({ input }) => {
        const surah = await db.getSurahById(input.surahId);
        const ayahs = await db.getAyahsBySurah(input.surahId);
        return { surah, ayahs };
      }),

    // Get Ayahs for a Surah
    getSurahAyahs: publicProcedure
      .input(z.object({ surahId: z.number() }))
      .query(async ({ input }) => {
        return await db.getAyahsBySurah(input.surahId);
      }),

    // Get Ayah with word meanings
    getAyahWithMeanings: publicProcedure
      .input(z.object({ ayahId: z.number() }))
      .query(async ({ input }) => {
        const ayah = await db.getAyahById(input.ayahId);
        const wordMeanings = await db.getWordMeaningsByAyah(input.ayahId);
        return { ayah, wordMeanings };
      }),

    // Submit answer and get AI feedback
    submitAnswer: publicProcedure
      .input(z.object({
        ayahId: z.number(),
        level: z.number(), // 1=word, 2=comprehension, 3=reflection
        answer: z.string(),
      }))
      .mutation(async ({ input }) => {
        const ayah = await db.getAyahById(input.ayahId);
        if (!ayah) throw new Error("Ayah not found");

        // Use AI to evaluate the answer
        const prompt = input.level === 1
          ? `Evaluate if the student correctly understands the meaning of the Arabic word. Student's answer: "${input.answer}". Provide a score 0-10 and brief feedback.`
          : input.level === 2
            ? `Evaluate if the student understood the Ayah meaning. Ayah: "${ayah.englishTranslation}". Student's answer: "${input.answer}". Provide a score 0-10 and feedback.`
            : `Evaluate the student's reflection on the Ayah meaning. Ayah: "${ayah.englishTranslation}". Student's reflection: "${input.answer}". Provide a score 0-10 and constructive feedback.`;

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are an Islamic education expert evaluating student responses. Respond with JSON: {score: number, feedback: string}",
            },
            { role: "user", content: prompt },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "evaluation",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  score: { type: "number", description: "Score 0-10" },
                  feedback: { type: "string", description: "Feedback for student" },
                },
                required: ["score", "feedback"],
                additionalProperties: false,
              },
            },
          },
        });

        let evaluation = { score: 7, feedback: "Good effort!" };
        try {
          const content = response.choices[0]?.message.content;
          if (content && typeof content === 'string') {
            evaluation = JSON.parse(content);
          }
        } catch (e) {
          console.error("Failed to parse AI response", e);
        }

        return {
          score: evaluation.score,
          feedback: evaluation.feedback,
          maxScore: 10,
        };
      }),

    // Get user progress for a Surah
    getUserProgress: protectedProcedure
      .input(z.object({ surahId: z.number() }))
      .query(async ({ input, ctx }) => {
        return await db.getUserProgress(ctx.user.id, input.surahId);
      }),

    // Get user gamification stats
    getGamificationStats: protectedProcedure.query(async ({ ctx }) => {
      const stats = await db.getUserGamification(ctx.user.id);
      const badges = await db.getUserBadges(ctx.user.id);
      return { stats, badges };
    }),

    // Update user points and check for badge unlocks
    addPoints: protectedProcedure
      .input(z.object({
        points: z.number(),
        surahId: z.number(),
        ayahId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        const stats = await db.getUserGamification(ctx.user.id);
        const newPoints = (stats?.totalPoints || 0) + input.points;
        const newLevel = Math.floor(newPoints / 100) + 1;

        await db.createOrUpdateUserGamification(ctx.user.id, {
          totalPoints: newPoints,
          currentLevel: newLevel,
          lastActivityDate: new Date(),
        });

        // Check for badge unlocks
        if (newPoints >= 50) {
          await db.awardBadgeToUser(ctx.user.id, "word_master");
        }
        if (newPoints >= 150) {
          await db.awardBadgeToUser(ctx.user.id, "ayah_thinker");
        }
        if (newPoints >= 300) {
          await db.awardBadgeToUser(ctx.user.id, "reflection_writer");
        }

        return { newPoints, newLevel };
      }),
  }),

  // Contact Form
  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(2),
        email: z.string().email(),
        message: z.string().min(10),
      }))
      .mutation(async ({ input }) => {
        await db.saveContactSubmission(input.name, input.email, input.message);
        
        // Notify owner
        await notifyOwner({
          title: "New Contact Form Submission",
          content: `From: ${input.name} (${input.email})\n\nMessage: ${input.message}`,
        });

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
