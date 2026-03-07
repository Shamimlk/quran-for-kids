import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { LogOut, BookOpen, Trophy, Flame, Star } from "lucide-react";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, logout, loading } = useAuth();
  const [, navigate] = useLocation();

  const gamificationQuery = trpc.quran.getGamificationStats.useQuery();
  const surahsQuery = trpc.quran.getAllSurahs.useQuery();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = gamificationQuery.data?.stats;
  const badges = gamificationQuery.data?.badges || [];
  const surahs = surahsQuery.data || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <Link href="/">
            <h1 className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-blue-600">
              Malik Innovations
            </h1>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-bold">Welcome, {user.name}!</span>
            <Button
              onClick={logout}
              variant="outline"
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Total Points</p>
                <p className="text-4xl font-bold text-blue-600">{stats?.totalPoints || 0}</p>
              </div>
              <Star className="w-12 h-12 text-yellow-500" />
            </div>
          </Card>

          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Current Level</p>
                <p className="text-4xl font-bold text-purple-600">{stats?.currentLevel || 1}</p>
              </div>
              <Trophy className="w-12 h-12 text-purple-500" />
            </div>
          </Card>

          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Daily Streak</p>
                <p className="text-4xl font-bold text-orange-600">{stats?.currentStreak || 0}</p>
              </div>
              <Flame className="w-12 h-12 text-orange-500" />
            </div>
          </Card>

          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Badges Earned</p>
                <p className="text-4xl font-bold text-pink-600">{badges.length}</p>
              </div>
              <Trophy className="w-12 h-12 text-pink-500" />
            </div>
          </Card>
        </div>

        {/* Badges Section */}
        {badges.length > 0 && (
          <Card className="card-kid mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Your Badges</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {badges.map((badge, idx) => (
                <div key={idx} className="text-center">
                  <div className="badge-earned mx-auto mb-3">🏆</div>
                  <p className="font-bold text-gray-900">{badge.badge.name}</p>
                  <p className="text-xs text-gray-600">{badge.badge.description}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* All Surahs */}
        <Card className="card-kid mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">📖 All Surahs ({surahs.length})</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {surahs.map((surah) => (
              <Link key={surah.id} href={`/surah/${surah.id}/ayahs`}>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-blue-400">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600 mb-2">{surah.surahNumber}</p>
                    <h4 className="text-sm font-bold text-gray-900 mb-1">{surah.englishName}</h4>
                    <p className="arabic text-lg text-gray-900 mb-2">{surah.arabicName}</p>
                    <p className="text-xs text-gray-600 mb-3">{surah.totalAyahs} Ayahs</p>
                    <Button className="btn-primary w-full text-xs py-2">Learn</Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/progress">
            <Button className="btn-secondary w-full py-6 text-lg">
              📊 View Progress
            </Button>
          </Link>
          <Link href="/donate">
            <Button className="btn-primary w-full py-6 text-lg">
              ❤️ Support Us
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="w-full py-6 text-lg">
              💬 Send Feedback
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
