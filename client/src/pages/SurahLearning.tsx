import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Volume2, CheckCircle, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

type LearningLevel = "word" | "comprehension" | "reflection" | null;

export default function SurahLearning() {
  const { surahId } = useParams<{ surahId: string }>();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  const [currentAyahIdx, setCurrentAyahIdx] = useState(0);
  const [currentLevel, setCurrentLevel] = useState<LearningLevel>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ score: number; feedback: string } | null>(null);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const surahsQuery = trpc.quran.getAllSurahs.useQuery();
  const submitAnswerMutation = trpc.quran.submitAnswer.useMutation();

  const surah = surahsQuery.data?.find((s) => s.id === parseInt(surahId || "0"));

  // Mock Ayahs data - in production, fetch from backend
  const mockAyahs = [
    {
      id: 1,
      surahId: parseInt(surahId || "1"),
      ayahNumber: 1,
      arabicText: "الحمد لله رب العالمين",
      transliteration: "Al-hamdu lillaahi rabbi al-'aalameen",
      englishTranslation: "All praise is due to Allah, the Lord of all worlds",
      urduTranslation: "تمام تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے",
      audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
      wordMeanings: [
        {
          word: "الحمد",
          meaning: "Praise/Gratitude",
          urdu: "تعریف",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
        {
          word: "لله",
          meaning: "To Allah",
          urdu: "اللہ کے لیے",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
        {
          word: "رب",
          meaning: "Lord/Sustainer",
          urdu: "رب",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
        {
          word: "العالمين",
          meaning: "All worlds/universes",
          urdu: "تمام جہانوں",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
      ],
    },
    {
      id: 2,
      surahId: parseInt(surahId || "1"),
      ayahNumber: 2,
      arabicText: "الرحمن الرحيم",
      transliteration: "Ar-Rahman ar-Rahim",
      englishTranslation: "The Most Gracious, the Most Merciful",
      urduTranslation: "بہت مہربان، بہت رحم والا",
      audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
      wordMeanings: [
        {
          word: "الرحمن",
          meaning: "The Most Gracious",
          urdu: "بہت مہربان",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
        {
          word: "الرحيم",
          meaning: "The Most Merciful",
          urdu: "بہت رحم والا",
          audioUrl: "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3",
        },
      ],
    },
  ];

  const currentAyah = mockAyahs[currentAyahIdx];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <Card className="card-kid text-center p-8 max-w-md">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Sign In Required</h2>
          <p className="text-gray-700 mb-6">Please sign in to access full Surah learning content.</p>
          <a href={getLoginUrl()}>
            <Button className="btn-primary w-full">Sign In to Continue</Button>
          </a>
        </Card>
      </div>
    );
  }

  const playAudio = (audioUrl: string, label: string) => {
    if (!audioUrl) {
      toast.error("Audio not available");
      return;
    }

    setPlayingAudio(audioUrl);
    const audio = new Audio(audioUrl);
    audio.play().catch(() => {
      toast.error("Could not play audio");
      setPlayingAudio(null);
    });

    audio.onended = () => {
      setPlayingAudio(null);
    };
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;

    try {
      const result = await submitAnswerMutation.mutateAsync({
        ayahId: currentAyah.id,
        level: currentLevel === "word" ? 1 : currentLevel === "comprehension" ? 2 : 3,
        answer: userAnswer,
      });

      setFeedback(result);
    } catch (error) {
      toast.error("Failed to submit answer. Please try again.");
    }
  };

  const handleNextAyah = () => {
    if (currentAyahIdx < mockAyahs.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentLevel(null);
      setUserAnswer("");
      setFeedback(null);
    } else {
      toast.success("Great job! You've completed this Surah section!");
      navigate("/dashboard");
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
          <Link href="/dashboard">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{surah?.englishName}</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-gray-900">
                Ayah {currentAyahIdx + 1} of {mockAyahs.length}
              </span>
              <span className="text-sm text-gray-600">
                {currentLevel ? "Learning in progress..." : "Choose a learning level"}
              </span>
            </div>
            <div className="progress-bar-kid">
              <div
                className="progress-bar-fill"
                style={{ width: `${((currentAyahIdx + 1) / mockAyahs.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Ayah Display */}
          <Card className="card-kid mb-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {surah?.englishName} - Ayah {currentAyah.ayahNumber}
              </h2>
            </div>

            {/* Arabic Text with Audio */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-6 text-center">
              <p className="arabic text-4xl font-bold text-gray-900 mb-4">{currentAyah.arabicText}</p>
              <p className="text-gray-700 text-lg mb-4">{currentAyah.transliteration}</p>
              <button
                onClick={() => playAudio(currentAyah.audioUrl, "Ayah")}
                disabled={playingAudio === currentAyah.audioUrl}
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold disabled:opacity-50"
              >
                <Volume2 className="w-5 h-5" />
                {playingAudio === currentAyah.audioUrl ? "Playing..." : "Listen to Ayah"}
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
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="arabic text-2xl font-bold text-gray-900">{wm.word}</p>
                          <p className="text-gray-700 font-bold mb-1">{wm.meaning}</p>
                          <p className="text-gray-600 text-sm">{wm.urdu}</p>
                        </div>
                        <button
                          onClick={() => playAudio(wm.audioUrl, `Word: ${wm.word}`)}
                          disabled={playingAudio === wm.audioUrl}
                          className="text-blue-600 hover:text-blue-700 disabled:opacity-50"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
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
                      <Button onClick={handleNextAyah} className="btn-primary">
                        {currentAyahIdx < mockAyahs.length - 1 ? "Next Ayah" : "Complete Section"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
