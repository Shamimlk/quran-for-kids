import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowLeft, Volume2, CheckCircle, AlertCircle } from "lucide-react";
import { getLoginUrl } from "@/const";

const TRIAL_AYAHS = [
  {
    id: 1,
    surahName: "Al-Fatihah",
    ayahNumber: 1,
    arabicText: "الحمد لله رب العالمين",
    transliteration: "Al-hamdu lillaahi rabbi al-'aalameen",
    englishTranslation: "All praise is due to Allah, the Lord of all worlds",
    urduTranslation: "تمام تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے",
    wordMeanings: [
      { word: "الحمد", meaning: "Praise/Gratitude", urdu: "تعریف" },
      { word: "لله", meaning: "To Allah", urdu: "اللہ کے لیے" },
      { word: "رب", meaning: "Lord/Sustainer", urdu: "رب" },
      { word: "العالمين", meaning: "All worlds/universes", urdu: "تمام جہانوں" },
    ],
  },
  {
    id: 2,
    surahName: "Al-Fatihah",
    ayahNumber: 2,
    arabicText: "الرحمن الرحيم",
    transliteration: "Ar-Rahman ar-Rahim",
    englishTranslation: "The Most Gracious, the Most Merciful",
    urduTranslation: "بہت مہربان، بہت رحم والا",
    wordMeanings: [
      { word: "الرحمن", meaning: "The Most Gracious", urdu: "بہت مہربان" },
      { word: "الرحيم", meaning: "The Most Merciful", urdu: "بہت رحم والا" },
    ],
  },
];

type LearningLevel = "word" | "comprehension" | "reflection" | null;

export default function Trial() {
  const [currentAyahIdx, setCurrentAyahIdx] = useState(0);
  const [currentLevel, setCurrentLevel] = useState<LearningLevel>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ score: number; feedback: string } | null>(null);
  const [completedAyahs, setCompletedAyahs] = useState<number[]>([]);

  const submitAnswerMutation = trpc.quran.submitAnswer.useMutation();

  const currentAyah = TRIAL_AYAHS[currentAyahIdx];

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;

    const result = await submitAnswerMutation.mutateAsync({
      ayahId: currentAyah.id,
      level: currentLevel === "word" ? 1 : currentLevel === "comprehension" ? 2 : 3,
      answer: userAnswer,
    });

    setFeedback(result);
  };

  const handleNextAyah = () => {
    if (currentAyahIdx < TRIAL_AYAHS.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentLevel(null);
      setUserAnswer("");
      setFeedback(null);
    } else {
      setCompletedAyahs([...completedAyahs, currentAyah.id]);
    }
  };

  const handleStartLevel = (level: LearningLevel) => {
    setCurrentLevel(level);
    setUserAnswer("");
    setFeedback(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Free Trial</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="container py-8">
        {completedAyahs.length === TRIAL_AYAHS.length ? (
          // Completion Screen
          <div className="max-w-2xl mx-auto">
            <Card className="card-kid text-center p-12">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Great Job!</h2>
              <p className="text-xl text-gray-700 mb-8">
                You've completed the trial and learned 2 Ayahs from Surah Al-Fatihah!
              </p>
              <div className="bg-blue-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-bold text-lg mb-4 text-gray-900">What you learned:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✓ Word meanings and Arabic pronunciation</li>
                  <li>✓ Understanding Ayah translations</li>
                  <li>✓ Reflecting on Islamic meanings</li>
                  <li>✓ AI-powered feedback on your answers</li>
                </ul>
              </div>
              <p className="text-lg text-gray-700 mb-8">
                Ready to learn more? Create an account to access all Surahs and track your progress!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={getLoginUrl()}>
                  <Button className="btn-primary text-lg py-6 px-8 w-full sm:w-auto">
                    Create Free Account
                  </Button>
                </a>
                <Link href="/">
                  <Button variant="outline" className="text-lg py-6 px-8 w-full sm:w-auto">
                    Back to Home
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        ) : (
          // Learning Screen
          <div className="max-w-4xl mx-auto">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-gray-900">
                  Ayah {currentAyahIdx + 1} of {TRIAL_AYAHS.length}
                </span>
                <span className="text-sm text-gray-600">
                  {currentLevel ? "Learning in progress..." : "Choose a learning level"}
                </span>
              </div>
              <div className="progress-bar-kid">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${((currentAyahIdx + 1) / TRIAL_AYAHS.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Ayah Display */}
            <Card className="card-kid mb-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {currentAyah.surahName} - Ayah {currentAyah.ayahNumber}
                </h2>
              </div>

              {/* Arabic Text */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-6 text-center">
                <p className="arabic text-4xl font-bold text-gray-900 mb-4">
                  {currentAyah.arabicText}
                </p>
                <p className="text-gray-700 text-lg mb-2">{currentAyah.transliteration}</p>
                <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold">
                  <Volume2 className="w-5 h-5" />
                  Listen to Pronunciation
                </button>
              </div>

              {/* Translations */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-bold text-gray-900 mb-2">English</h3>
                  <p className="text-gray-700">{currentAyah.englishTranslation}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="font-bold text-gray-900 mb-2">Urdu</h3>
                  <p className="text-gray-700 text-right">{currentAyah.urduTranslation}</p>
                </div>
              </div>
            </Card>

            {/* Learning Levels */}
            {!currentLevel ? (
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <button
                  onClick={() => handleStartLevel("word")}
                  className="card-kid text-center hover:scale-105 transition-transform"
                >
                  <div className="text-4xl mb-3">📚</div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Level 1: Words</h3>
                  <p className="text-sm text-gray-700">Learn word meanings</p>
                </button>
                <button
                  onClick={() => handleStartLevel("comprehension")}
                  className="card-kid text-center hover:scale-105 transition-transform"
                >
                  <div className="text-4xl mb-3">🤔</div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Level 2: Understanding</h3>
                  <p className="text-sm text-gray-700">Answer questions</p>
                </button>
                <button
                  onClick={() => handleStartLevel("reflection")}
                  className="card-kid text-center hover:scale-105 transition-transform"
                >
                  <div className="text-4xl mb-3">✍️</div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Level 3: Reflection</h3>
                  <p className="text-sm text-gray-700">Write your thoughts</p>
                </button>
              </div>
            ) : (
              // Answer Section
              <Card className="card-kid mb-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">
                  {currentLevel === "word"
                    ? "What do these words mean?"
                    : currentLevel === "comprehension"
                      ? "What is the main message?"
                      : "Write your reflection"}
                </h3>

                {currentLevel === "word" && (
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {currentAyah.wordMeanings.map((wm, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4">
                        <p className="arabic text-2xl font-bold text-gray-900 mb-2">{wm.word}</p>
                        <p className="text-gray-700 font-bold mb-1">{wm.meaning}</p>
                        <p className="text-gray-600 text-sm">{wm.urdu}</p>
                      </div>
                    ))}
                  </div>
                )}

                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder={
                    currentLevel === "word"
                      ? "Type the meanings you learned..."
                      : currentLevel === "comprehension"
                        ? "What is the main message of this Ayah?"
                        : "Write 2-3 sentences about what this Ayah teaches you..."
                  }
                  className="w-full p-4 border-2 border-gray-300 rounded-lg mb-4 focus:border-blue-500 focus:outline-none min-h-32"
                />

                <div className="flex gap-4">
                  <Button
                    onClick={handleSubmitAnswer}
                    disabled={submitAnswerMutation.isPending || !userAnswer.trim()}
                    className="btn-success flex-1"
                  >
                    {submitAnswerMutation.isPending ? "Evaluating..." : "Submit Answer"}
                  </Button>
                  <Button
                    onClick={() => {
                      setCurrentLevel(null);
                      setUserAnswer("");
                      setFeedback(null);
                    }}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>

                {/* Feedback */}
                {feedback && (
                  <div className="mt-6 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-lg text-gray-900">AI Feedback</h4>
                          <span className="bg-blue-500 text-white px-4 py-1 rounded-full font-bold">
                            {feedback.score}/10
                          </span>
                        </div>
                        <p className="text-gray-700 mb-4">{feedback.feedback}</p>
                        <Button
                          onClick={handleNextAyah}
                          className="btn-primary"
                        >
                          {currentAyahIdx < TRIAL_AYAHS.length - 1 ? "Next Ayah" : "Complete Trial"}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
