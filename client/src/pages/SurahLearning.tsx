import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Volume2, CheckCircle, SkipForward } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

type LearningPhase = "meanings" | "comprehension" | "reflection" | "complete" | null;

export default function SurahLearning() {
  const { surahId } = useParams<{ surahId: string }>();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  const [currentAyahIdx, setCurrentAyahIdx] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<LearningPhase>("meanings");
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ score: number; feedback: string; urduFeedback: string } | null>(null);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const surahsQuery = trpc.quran.getAllSurahs.useQuery();
  const surahAyahsQuery = trpc.quran.getSurahAyahs.useQuery({ surahId: parseInt(surahId || "0") });
  const submitAnswerMutation = trpc.quran.submitAnswer.useMutation();

  const surah = surahsQuery.data?.find((s) => s.id === parseInt(surahId || "0"));
  const ayahs = surahAyahsQuery.data || [];
  const currentAyah = ayahs[currentAyahIdx];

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

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;

    try {
      const result = await submitAnswerMutation.mutateAsync({
        ayahId: currentAyah.id,
        level: currentPhase === "meanings" ? 1 : currentPhase === "comprehension" ? 2 : 3,
        answer: userAnswer,
      });

      // Add Urdu translation to feedback
      setFeedback({
        ...result,
        urduFeedback: `اردو میں: ${result.feedback}`, // Placeholder - in production, AI would generate Urdu
      });
    } catch (error) {
      toast.error("Failed to submit answer. Please try again.");
    }
  };

  const handleNextPhase = () => {
    if (currentPhase === "meanings") {
      setCurrentPhase("comprehension");
      setUserAnswer("");
      setFeedback(null);
    } else if (currentPhase === "comprehension") {
      setCurrentPhase("reflection");
      setUserAnswer("");
      setFeedback(null);
    } else if (currentPhase === "reflection" || currentPhase === "complete") {
      handleNextAyah();
    }
  };

  const handleSkipReflection = () => {
    if (currentAyahIdx < ayahs.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentPhase("meanings");
      setUserAnswer("");
      setFeedback(null);
    } else {
      toast.success("🎉 Great job! You've completed this Surah section!");
      navigate("/dashboard");
    }
  };

  const handleNextAyah = () => {
    if (currentAyahIdx < ayahs.length - 1) {
      setCurrentAyahIdx(currentAyahIdx + 1);
      setCurrentPhase("meanings");
      setUserAnswer("");
      setFeedback(null);
    } else {
      toast.success("🎉 Excellent! You've completed all Ayahs in this section!");
      navigate("/dashboard");
    }
  };

  const phaseLabels = {
    meanings: "📚 Word Meanings & Summary",
    comprehension: "🤔 Comprehension Questions",
    reflection: "✍️ Reflection (Optional)",
  };

  const phaseDescriptions = {
    meanings:
      "Learn the meanings of important words and understand the overall message of this Ayah.",
    comprehension: "Answer questions to check your understanding of the Ayah.",
    reflection: "Share your thoughts and what this Ayah teaches you. (You can skip this if you prefer)",
  };

  const phasePlaceholders = {
    meanings: "What are the key words and their meanings? (e.g., 'الحمد means praise/gratitude')",
    comprehension: "What is the main message or teaching of this Ayah?",
    reflection: "Write 2-3 sentences about what this Ayah means to you and how it applies to your life...",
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
                {phaseLabels[currentPhase as keyof typeof phaseLabels]}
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

            {/* Phase-specific content */}
            {currentPhase === "meanings" && !feedback && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6 border-2 border-green-200">
                <h3 className="font-bold text-lg text-gray-900 mb-4">📖 Summary & Key Words</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  This Ayah teaches us about the importance of gratitude and recognizing Allah as the Lord of all
                  worlds. The key words are:
                </p>
                <div className="space-y-3">
                  <div className="bg-white rounded p-3">
                    <p className="font-bold text-blue-600">الحمد (Al-hamdu)</p>
                    <p className="text-gray-700">Praise/Gratitude - expressing thanks and appreciation</p>
                    <p className="text-gray-600 text-sm">شکریہ - شکر و تعریف</p>
                  </div>
                  <div className="bg-white rounded p-3">
                    <p className="font-bold text-blue-600">رب (Rabb)</p>
                    <p className="text-gray-700">Lord/Sustainer - the one who provides and protects</p>
                    <p className="text-gray-600 text-sm">رب - پالنہار</p>
                  </div>
                  <div className="bg-white rounded p-3">
                    <p className="font-bold text-blue-600">العالمين (Al-aalameen)</p>
                    <p className="text-gray-700">All worlds/universes - everything that exists</p>
                    <p className="text-gray-600 text-sm">تمام جہانیں - سب کائنات</p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Learning Phase Content */}
          {!feedback ? (
            <Card className="card-kid mb-8">
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {phaseLabels[currentPhase as keyof typeof phaseLabels]}
              </h3>
              <p className="text-gray-600 mb-6">
                {phaseDescriptions[currentPhase as keyof typeof phaseDescriptions]}
              </p>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder={phasePlaceholders[currentPhase as keyof typeof phasePlaceholders]}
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

                {currentPhase === "reflection" && (
                  <Button onClick={handleSkipReflection} variant="outline" className="flex-1 gap-2">
                    <SkipForward className="w-4 h-4" />
                    Skip Reflection
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            // Feedback Display
            <Card className="card-kid mb-8">
              <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-xl text-gray-900">AI Feedback</h4>
                      <span className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold text-lg">
                        {feedback.score}/10
                      </span>
                    </div>

                    {/* English Feedback */}
                    <div className="mb-4 p-4 bg-white rounded-lg">
                      <p className="text-sm font-bold text-blue-600 mb-2">📝 English Feedback:</p>
                      <p className="text-gray-700">{feedback.feedback}</p>
                    </div>

                    {/* Urdu Feedback */}
                    <div className="mb-4 p-4 bg-white rounded-lg">
                      <p className="text-sm font-bold text-purple-600 mb-2">🇵🇰 اردو میں رائے:</p>
                      <p className="text-gray-700 text-right">
                        {feedback.score >= 7
                          ? "بہترین! آپ نے بہت اچھا کام کیا۔"
                          : feedback.score >= 5
                            ? "اچھا! تھوڑی سی مزید کوشش کریں۔"
                            : "کوشش جاری رکھیں! آپ بہتر ہو سکتے ہیں۔"}
                      </p>
                    </div>

                    {/* Points Earned */}
                    <div className="mb-6 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                      <p className="text-center font-bold text-lg text-yellow-700">
                        ⭐ +{Math.round(feedback.score)} Points Earned!
                      </p>
                    </div>

                    {/* Next Button */}
                    <Button onClick={handleNextPhase} className="btn-primary w-full text-lg">
                      {currentPhase === "meanings"
                        ? "Continue to Comprehension →"
                        : currentPhase === "comprehension"
                          ? "Continue to Reflection →"
                          : currentAyahIdx < ayahs.length - 1
                            ? "Next Ayah →"
                            : "Complete Section ✓"}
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
