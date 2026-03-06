import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { ArrowLeft, TrendingUp, Calendar, BookOpen } from "lucide-react";
import { useEffect } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Progress() {
  const { user, loading } = useAuth();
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
          <p className="text-gray-600">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = gamificationQuery.data?.stats;
  const surahs = surahsQuery.data || [];

  // Mock data for charts
  const weeklyData = [
    { day: "Mon", points: 120, lessons: 2 },
    { day: "Tue", points: 150, lessons: 3 },
    { day: "Wed", points: 100, lessons: 2 },
    { day: "Thu", points: 200, lessons: 4 },
    { day: "Fri", points: 180, lessons: 3 },
    { day: "Sat", points: 220, lessons: 4 },
    { day: "Sun", points: 160, lessons: 3 },
  ];

  const surahProgress = surahs.slice(0, 6).map((surah, idx) => ({
    name: surah.englishName.substring(0, 10),
    completed: Math.floor(Math.random() * 100),
    total: surah.totalAyahs,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Your Progress</h1>
          <div className="w-32"></div>
        </div>
      </div>

      <div className="container py-8">
        {/* Summary Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Total Points</p>
                <p className="text-3xl font-bold text-blue-600">{stats?.totalPoints || 0}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-blue-500" />
            </div>
          </Card>

          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Longest Streak</p>
                <p className="text-3xl font-bold text-orange-600">{stats?.longestStreak || 0} days</p>
              </div>
              <Calendar className="w-10 h-10 text-orange-500" />
            </div>
          </Card>

          <Card className="card-kid">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Surahs Studied</p>
                <p className="text-3xl font-bold text-purple-600">{surahs.length}</p>
              </div>
              <BookOpen className="w-10 h-10 text-purple-500" />
            </div>
          </Card>
        </div>

        {/* Weekly Activity Chart */}
        <Card className="card-kid mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="points" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Surah Completion Chart */}
        <Card className="card-kid mb-8">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Surah Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={surahProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#8b5cf6" name="Completed %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Learning Statistics */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="card-kid">
            <h3 className="text-xl font-bold mb-4 text-gray-900">Learning Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-900">Word Understanding</span>
                  <span className="text-blue-600 font-bold">85%</span>
                </div>
                <div className="progress-bar-kid">
                  <div className="progress-bar-fill" style={{ width: "85%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-900">Comprehension</span>
                  <span className="text-purple-600 font-bold">72%</span>
                </div>
                <div className="progress-bar-kid">
                  <div className="progress-bar-fill" style={{ width: "72%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-900">Reflection Writing</span>
                  <span className="text-pink-600 font-bold">68%</span>
                </div>
                <div className="progress-bar-kid">
                  <div className="progress-bar-fill" style={{ width: "68%" }}></div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="card-kid">
            <h3 className="text-xl font-bold mb-4 text-gray-900">Achievements</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="font-bold text-gray-900">Word Master</p>
                  <p className="text-xs text-gray-600">Learned 50+ words</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <span className="text-2xl">📚</span>
                <div>
                  <p className="font-bold text-gray-900">Ayah Thinker</p>
                  <p className="text-xs text-gray-600">Understood 15+ Ayahs</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <span className="text-2xl">✍️</span>
                <div>
                  <p className="font-bold text-gray-900">Reflection Writer</p>
                  <p className="text-xs text-gray-600">Wrote 30+ reflections</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard">
            <Button className="btn-primary">Back to Dashboard</Button>
          </Link>
          <Link href="/trial">
            <Button className="btn-secondary">Continue Learning</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
