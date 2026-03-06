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

        {/* Continue Learning */}
        <Card className="card-kid mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Continue Learning</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {surahs.slice(0, 4).map((surah) => (
              <Link key={surah.id} href={`/surah/${surah.id}`}>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 font-bold">Surah {surah.surahNumber}</p>
                      <h4 className="text-xl font-bold text-gray-900">{surah.englishName}</h4>
                      <p className="arabic text-2xl text-gray-900 mt-2">{surah.arabicName}</p>
                    </div>
                    <BookOpen className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{surah.totalAyahs} Ayahs</p>
                  <div className="progress-bar-kid mb-3">
                    <div className="progress-bar-fill" style={{ width: "30%" }}></div>
                  </div>
                  <Button className="btn-primary w-full">Start Learning</Button>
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
