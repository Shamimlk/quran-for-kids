CREATE TABLE `ayahs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surahId` int NOT NULL,
	`ayahNumber` int NOT NULL,
	`arabicText` text NOT NULL,
	`transliteration` text,
	`englishTranslation` text,
	`urduTranslation` text,
	`audioUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ayahs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `badges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`badgeKey` varchar(100) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`icon` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `badges_id` PRIMARY KEY(`id`),
	CONSTRAINT `badges_badgeKey_unique` UNIQUE(`badgeKey`)
);
--> statement-breakpoint
CREATE TABLE `contactSubmissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`message` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contactSubmissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `surahs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`surahNumber` int NOT NULL,
	`arabicName` varchar(255) NOT NULL,
	`englishName` varchar(255) NOT NULL,
	`urduName` varchar(255),
	`totalAyahs` int NOT NULL,
	`revelation` varchar(50),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `surahs_id` PRIMARY KEY(`id`),
	CONSTRAINT `surahs_surahNumber_unique` UNIQUE(`surahNumber`)
);
--> statement-breakpoint
CREATE TABLE `userAnswers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`ayahId` int NOT NULL,
	`level` int NOT NULL,
	`answer` text,
	`aiScore` decimal(5,2),
	`aiFeedback` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userAnswers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userBadges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`badgeId` int NOT NULL,
	`earnedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userBadges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userGamification` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalPoints` int DEFAULT 0,
	`currentLevel` int DEFAULT 1,
	`currentStreak` int DEFAULT 0,
	`longestStreak` int DEFAULT 0,
	`lastActivityDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userGamification_id` PRIMARY KEY(`id`),
	CONSTRAINT `userGamification_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `userProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`surahId` int NOT NULL,
	`ayahId` int,
	`level` int DEFAULT 1,
	`completed` boolean DEFAULT false,
	`score` decimal(5,2),
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userProgress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `wordMeanings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ayahId` int NOT NULL,
	`wordNumber` int NOT NULL,
	`arabicWord` varchar(255) NOT NULL,
	`transliteration` varchar(255),
	`englishMeaning` text,
	`urduMeaning` text,
	`audioUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `wordMeanings_id` PRIMARY KEY(`id`)
);
