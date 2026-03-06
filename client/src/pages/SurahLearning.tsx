import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Volume2, CheckCircle, SkipForward, ChevronRight } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

type LearningStage = "flashcards" | "questions" | "understanding" | "reflection" | "complete" | null;

export default function SurahLearning() {
  const { surahId } = useParams<{ surahId: string }>();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  const [currentAyahIdx, setCurrentAyahIdx] = useState(0);
  const [currentStage, setCurrentStage] = useState<LearningStage>("flashcards");
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ score: number; feedback: string; urduFeedback: string } | null>(null);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const surahsQuery = trpc.quran.getAllSurahs.useQuery();
  const surahAyahsQuery = trpc.quran.getSurahAyahs.useQuery({ surahId: parseInt(surahId || "0") });
  const submitAnswerMutation = trpc.quran.submitAnswer.useMutation();

  const surah = surahsQuery.data?.find((s) => s.id === parseInt(surahId || "0"));
  const ayahs = surahAyahsQuery.data || [];
  const currentAyah = ayahs[currentAyahIdx];

  // Mock word meanings for flashcards
  const wordMeanings = [
    {
      word: "الحمد",
      meaning: "Praise/Gratitude",
      urdu: "تعریف/شکریہ",
      explanation: "Expressing thanks and appreciation to Allah",
    },
    {
      word: "لله",
      meaning: "To Allah",
      urdu: "اللہ کے لیے",
      explanation: "Directed towards Allah, the Creator",
    },
    {
      word: "رب",
      meaning: "Lord/Sustainer",
      urdu: "رب/پالنہار",
      explanation: "The one who provides and protects all creation",
    },
    {
      word: "العالمين",
      meaning: "All worlds/universes",
      urdu: "تمام جہانیں",
      explanation: "Everything that exists - visible and invisible",
    },
  ];

  // Mock comprehension questions
  const comprehensionQuestions = [
    {
      question: "What does 'Al-hamdu' mean?",
      options: ["Praise/Gratitude", "Prayer", "Fasting", "Pilgrimage"],
      correct: 0,
    },
    {
      question: "Who is the Lord of all worlds?",
      options: ["Humans", "Angels", "Allah", "Nature"],
      correct: 2,
    },
    {
      question: "What is the main message of this Ayah?",
      options: [
        "We should thank Allah for everything",
        "We should pray five times",
        "We should fast during Ramadan",
        "We should travel to Mecca",
      ],
      correct: 0,
    },
  ];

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

  if (!currentAyah) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <Card className="card-kid text-center p-8 max-w-md">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Loading Content</h2>
          <p className="text-gray-700 mb-6">Preparing your learning material...</p>
          <Link href="/dashboard">
            <Button className="btn-secondary w-full">Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const playAudio = (audioUrl: string) => {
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

  const handleFlashcardNext = () => {
    if (currentWordIdx < wordMeanings.length - 1) {
      setCurrentWordIdx(currentWordIdx + 1);
      setIsFlipped(false);
    } else {
      // Move to questions stage
      setCurrentStage("questions");
      setCurrentWordIdx(0);
      setCurrentQuestionIdx(0);
      setIsFlipped(false);
    }
  };

  const handleQuestionSubmit = (selectedIdx: number) => {
    const question = comprehensionQuestions[currentQuestionIdx];
    const isCorrect = selectedIdx === question.correct;
    const score = isCorrect ? 10 : 5;

    setFeedback({
      score,
      feedback: isCorrect
        ? "Excellent! You got it right!"
        : `Good try! The correct answer is: ${question.options[question.correct]}`,
      urduFeedback: isCorrect ? "بہترین! آپ نے صحیح جواب دیا!" : "کوشش جاری رکھیں!",
    });
  };

  const handleQuestionNext = () => {
    if (currentQuestionIdx < comprehensionQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setFeedback(null);
    } else {
      // Move to understanding stage
      setCurrentStage("understanding");
      setFeedback(null);
    }
  };

  const handleUnderstandingNext = () => {
    setCurrentStage("reflection");
  };

  const handleReflectionSubmit = async () => {
    if (!userAnswer.trim()) return;

    try {
      const result = await submitAnswerMutation.mutateAsync({
        ayahId: currentAyah.id,
        level: 3,
        answer: userAnswer,
      });

      setFeedback({
        ...result,
        urduFeedback: "آپ کی سوچ بہترین ہے!",
      });
    } catch (error) {
      toast.error("Failed to submit reflection. Please try again.");
    }
  };

  const handleSkipReflection = () => {
    if (currentAyahIdx < ayahs.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentStage("flashcards");
      setCurrentWordIdx(0);
      setCurrentQuestionIdx(0);
      setUserAnswer("");
      setFeedback(null);
      setIsFlipped(false);
    } else {
      toast.success("🎉 Excellent! You've completed all Ayahs!");
      navigate("/dashboard");
    }
  };

  const handleNextAyah = () => {
    if (currentAyahIdx < ayahs.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentStage("flashcards");
      setCurrentWordIdx(0);
      setCurrentQuestionIdx(0);
      setUserAnswer("");
      setFeedback(null);
      setIsFlipped(false);
    } else {
      toast.success("🎉 Perfect! You've completed this Surah section!");
      navigate("/dashboard");
    }
  };

  const stageLabels = {
    flashcards: "📚 Learn Word Meanings",
    questions: "🤔 Comprehension Questions",
    understanding: "💡 Understanding",
    reflection: "✍️ Reflection (Optional)",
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
                Ayah {currentAyahIdx + 1} of {ayahs.length}
              </span>
              <span className="text-sm text-gray-600">
                {stageLabels[currentStage as keyof typeof stageLabels]}
              </span>
            </div>
            <div className="progress-bar-kid">
              <div
                className="progress-bar-fill"
                style={{ width: `${ayahs.length > 0 ? ((currentAyahIdx + 1) / ayahs.length) * 100 : 0}%` }}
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
                onClick={() => currentAyah.audioUrl && playAudio(currentAyah.audioUrl)}
                disabled={playingAudio === currentAyah.audioUrl || !currentAyah.audioUrl}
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
                <h3 className="font-bold text-gray-900 mb-2">اردو (Urdu)</h3>
                <p className="text-gray-700 text-right">{currentAyah.urduTranslation}</p>
              </div>
            </div>
          </Card>

          {/* FLASHCARDS STAGE */}
          {currentStage === "flashcards" && (
            <Card className="card-kid mb-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">📚 Learn Word Meanings</h3>

                {/* Flashcard */}
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl p-8 mb-6 cursor-pointer flex flex-col items-center justify-center text-white shadow-lg transform transition-transform hover:scale-105"
                >
                  <div className="text-6xl mb-4">
                    {isFlipped ? "📖" : "❓"}
                  </div>
                  {!isFlipped ? (
                    <div>
                      <p className="arabic text-5xl font-bold mb-4">{wordMeanings[currentWordIdx].word}</p>
                      <p className="text-lg">Click to reveal meaning</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-2xl font-bold mb-3">{wordMeanings[currentWordIdx].meaning}</p>
                      <p className="text-xl mb-4">{wordMeanings[currentWordIdx].urdu}</p>
                      <p className="text-sm opacity-90">{wordMeanings[currentWordIdx].explanation}</p>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 mb-6">
                  Word {currentWordIdx + 1} of {wordMeanings.length}
                </p>

                <div className="flex gap-4">
                  <Button
                    onClick={handleFlashcardNext}
                    className="btn-primary flex-1 gap-2"
                  >
                    {currentWordIdx < wordMeanings.length - 1 ? (
                      <>
                        Next Word <ChevronRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Start Questions <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* QUESTIONS STAGE */}
          {currentStage === "questions" && !feedback && (
            <Card className="card-kid mb-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">🤔 Comprehension Questions</h3>

              <div className="mb-8">
                <p className="text-lg font-bold text-gray-900 mb-6">
                  {comprehensionQuestions[currentQuestionIdx].question}
                </p>

                <div className="space-y-3">
                  {comprehensionQuestions[currentQuestionIdx].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuestionSubmit(idx)}
                      className="w-full p-4 text-left bg-white border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all font-semibold text-gray-900"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-gray-600 text-center">
                Question {currentQuestionIdx + 1} of {comprehensionQuestions.length}
              </p>
            </Card>
          )}

          {/* QUESTIONS FEEDBACK */}
          {currentStage === "questions" && feedback && (
            <Card className="card-kid mb-8">
              <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-xl text-gray-900">Feedback</h4>
                      <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold">
                        {feedback.score}/10
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4">{feedback.feedback}</p>
                    <p className="text-gray-700 text-right mb-6">{feedback.urduFeedback}</p>

                    <Button onClick={handleQuestionNext} className="btn-primary w-full">
                      {currentQuestionIdx < comprehensionQuestions.length - 1
                        ? "Next Question →"
                        : "Continue to Understanding →"}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* UNDERSTANDING STAGE */}
          {currentStage === "understanding" && !feedback && (
            <Card className="card-kid mb-8">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">💡 Understanding</h3>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6 border-2 border-green-200">
                <h4 className="font-bold text-lg text-gray-900 mb-4">📖 Key Takeaways</h4>

                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4">
                    <p className="font-bold text-blue-600 mb-2">Main Message:</p>
                    <p className="text-gray-700">
                      This Ayah teaches us to praise and thank Allah for His blessings and to recognize Him as the Lord
                      of all creation.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <p className="font-bold text-blue-600 mb-2">اہم سبق (Important Lesson):</p>
                    <p className="text-gray-700 text-right">
                      ہمیں اللہ کا شکریہ ادا کرنا چاہیے اور اسے تمام جہانوں کا رب ماننا چاہیے۔
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-4">
                    <p className="font-bold text-blue-600 mb-2">Application:</p>
                    <p className="text-gray-700">
                      Remember to thank Allah in your daily life for all the good things He has given you.
                    </p>
                  </div>
                </div>
              </div>

              <Button onClick={handleUnderstandingNext} className="btn-primary w-full">
                Continue to Reflection →
              </Button>
            </Card>
          )}

          {/* REFLECTION STAGE */}
          {currentStage === "reflection" && !feedback && (
            <Card className="card-kid mb-8">
              <h3 className="text-2xl font-bold mb-2 text-gray-900">✍️ Reflection</h3>
              <p className="text-gray-600 mb-6">(Optional - You can skip this if you prefer)</p>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Write 2-3 sentences about what this Ayah means to you and how it applies to your life..."
                className="w-full p-4 border-2 border-gray-300 rounded-lg mb-4 focus:border-blue-500 focus:outline-none min-h-32"
              />

              <div className="flex gap-4">
                <Button
                  onClick={handleReflectionSubmit}
                  disabled={submitAnswerMutation.isPending || !userAnswer.trim()}
                  className="btn-success flex-1"
                >
                  {submitAnswerMutation.isPending ? "Submitting..." : "Submit Reflection"}
                </Button>

                <Button onClick={handleSkipReflection} variant="outline" className="flex-1 gap-2">
                  <SkipForward className="w-4 h-4" />
                  Skip
                </Button>
              </div>
            </Card>
          )}

          {/* REFLECTION FEEDBACK */}
          {currentStage === "reflection" && feedback && (
            <Card className="card-kid mb-8">
              <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-xl text-gray-900">Reflection Feedback</h4>
                      <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold">
                        {feedback.score}/10
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4">{feedback.feedback}</p>
                    <p className="text-gray-700 text-right mb-6">{feedback.urduFeedback}</p>

                    <div className="mb-6 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                      <p className="text-center font-bold text-lg text-yellow-700">
                        ⭐ +{Math.round(feedback.score)} Points Earned!
                      </p>
                    </div>

                    <Button onClick={handleNextAyah} className="btn-primary w-full">
                      {currentAyahIdx < ayahs.length - 1 ? "Next Ayah →" : "Complete Section ✓"}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
