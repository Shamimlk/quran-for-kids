import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Home, Volume2, Play } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

export default function AyahSelection() {
  const { surahId } = useParams<{ surahId: string }>();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const surahsQuery = trpc.quran.getAllSurahs.useQuery();
  const surahAyahsQuery = trpc.quran.getSurahAyahs.useQuery({ surahId: parseInt(surahId || "0") });

  const surah = surahsQuery.data?.find((s) => s.id === parseInt(surahId || "0"));
  const ayahs = surahAyahsQuery.data || [];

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
          <p className="text-gray-700 mb-6">Please sign in to access Quran learning.</p>
          <a href={getLoginUrl()}>
            <Button className="btn-primary w-full">Sign In to Continue</Button>
          </a>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Surahs
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{surah?.englishName}</h1>
          <p className="text-gray-600 mt-2">Select an Ayah to begin learning</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          {ayahs.length === 0 ? (
            <Card className="card-kid text-center p-12">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">No Ayahs Available</h2>
              <p className="text-gray-700 mb-6">This Surah content is being prepared. Please check back soon!</p>
              <Link href="/">
                <Button className="btn-primary">Back to Home</Button>
              </Link>
            </Card>
          ) : (
            <div>
              <div className="mb-8 p-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg border-2 border-blue-300">
                <h2 className="text-lg font-bold text-gray-900 mb-2">📖 {surah?.englishName}</h2>
                <p className="text-gray-700">
                  This Surah contains <span className="font-bold text-blue-600">{ayahs.length} Ayahs</span>. 
                  Choose an Ayah below to start your learning journey!
                </p>
              </div>

              <div className="grid gap-4">
                {ayahs.map((ayah, idx) => (
                  <Card key={ayah.id} className="card-kid hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="inline-flex items-center justify-center w-10 h-10 bg-blue-500 text-white rounded-full font-bold text-lg">
                              {ayah.ayahNumber}
                            </span>
                            <h3 className="text-xl font-bold text-gray-900">Ayah {ayah.ayahNumber}</h3>
                          </div>

                          {/* Arabic Text */}
                          <p className="arabic text-2xl font-bold text-gray-900 mb-3 text-right">
                            {ayah.arabicText}
                          </p>

                          {/* Transliteration */}
                          <p className="text-gray-600 italic mb-3">{ayah.transliteration}</p>

                          {/* English Translation */}
                          <div className="bg-blue-50 rounded-lg p-3 mb-3">
                            <p className="text-sm font-bold text-blue-600 mb-1">English:</p>
                            <p className="text-gray-700">{ayah.englishTranslation}</p>
                          </div>

                          {/* Urdu Translation */}
                          <div className="bg-purple-50 rounded-lg p-3 mb-3">
                            <p className="text-sm font-bold text-purple-600 mb-1">اردو (Urdu):</p>
                            <p className="text-gray-700 text-right">{ayah.urduTranslation}</p>
                          </div>
                        </div>

                        {/* Audio Button */}
                        <button
                          onClick={() => ayah.audioUrl && playAudio(ayah.audioUrl)}
                          disabled={playingAudio === ayah.audioUrl || !ayah.audioUrl}
                          className="flex-shrink-0 p-4 bg-gradient-to-br from-blue-400 to-purple-500 text-white rounded-full hover:shadow-lg transition-all disabled:opacity-50 hover:scale-110"
                          title="Listen to Ayah"
                        >
                          {playingAudio === ayah.audioUrl ? (
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <Volume2 className="w-6 h-6" />
                          )}
                        </button>
                      </div>

                      {/* Start Training Button */}
                      <button
                        onClick={() => navigate(`/surah/${surahId}/ayah/${ayah.id}`)}
                        className="w-full py-3 px-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <Play className="w-5 h-5" />
                        Start Training This Ayah
                      </button>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Footer Navigation */}
              <div className="mt-12 flex gap-4 justify-center">
                <Link href="/">
                  <Button variant="outline" className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Surahs
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
