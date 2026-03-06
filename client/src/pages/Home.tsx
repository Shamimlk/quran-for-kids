import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { BookOpen, Zap, Trophy, Users, ArrowRight, Star, Heart, Grid3x3, Search } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

function SurahGrid() {
  const [searchTerm, setSearchTerm] = useState("");
  const surahsQuery = trpc.quran.getAllSurahs.useQuery();
  const surahs = surahsQuery.data || [];
  const { user } = useAuth();

  const filteredSurahs = surahs.filter(
    (surah) =>
      surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.urduName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user) {
    return (
      <Card className="card-kid text-center p-8">
        <p className="text-gray-700 mb-4">Sign in to browse all Surahs and start learning</p>
        <a href={getLoginUrl()}>
          <Button className="btn-primary">Sign In to Continue</Button>
        </a>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-8 relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search Surahs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredSurahs.map((surah) => (
          <Link key={surah.id} href={`/surah/${surah.id}/ayahs`}>
            <Card className="card-kid p-4 hover:shadow-lg hover:border-blue-500 transition-all cursor-pointer h-full">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{surah.surahNumber}</div>
                <h4 className="font-bold text-gray-900 mb-1">{surah.englishName}</h4>
                <p className="arabic text-lg text-gray-700 mb-2">{surah.arabicName}</p>
                <p className="text-xs text-gray-600 mb-2">{surah.urduName}</p>
                <div className="flex justify-between items-center text-xs text-gray-600">
                  <span>{surah.totalAyahs} Ayahs</span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">{surah.revelation}</span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {filteredSurahs.length === 0 && (
        <Card className="card-kid text-center p-8">
          <p className="text-gray-700">No Surahs found matching your search</p>
        </Card>
      )}
    </div>
  );
}

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-gray-900">Malik Innovations</h1>
              <p className="text-xs text-gray-600">Made by Ehtesham | AI Quran Learning</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/#features" className="text-gray-700 hover:text-blue-600 font-medium hidden sm:block">
              Features
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium hidden sm:block">
              Contact
            </Link>
            <Link href="/donate" className="text-gray-700 hover:text-blue-600 font-medium hidden sm:block">
              Donate
            </Link>
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button className="btn-primary">Dashboard</Button>
              </Link>
            ) : (
              <a href={getLoginUrl()}>
                <Button className="btn-primary">Sign In</Button>
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Learn the Quran the <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Smart Way</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Master Arabic meanings, understand translations, and reflect on verses with AI-powered guidance. Perfect for kids and beginners! All 114 Surahs available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={getLoginUrl()}>
                <Button className="btn-primary text-lg py-6 px-8 w-full sm:w-auto">
                  Start Learning Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Link href="/donate">
                <Button variant="outline" className="text-lg py-6 px-8 w-full sm:w-auto gap-2">
                  <Heart className="w-5 h-5" />
                  Support Us
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-2 mt-8 text-gray-600">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span>Join 1000+ kids learning Quran today</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <div className="space-y-4">
                  <div className="h-3 bg-blue-200 rounded-full w-3/4"></div>
                  <div className="h-3 bg-purple-200 rounded-full w-1/2"></div>
                  <div className="mt-6 space-y-3">
                    <div className="h-2 bg-gray-200 rounded-full"></div>
                    <div className="h-2 bg-gray-200 rounded-full w-5/6"></div>
                    <div className="h-2 bg-gray-200 rounded-full w-4/6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Stages */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Three Stages of Learning
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "1",
                title: "Word Meanings",
                description: "Learn Arabic words, their transliteration, and meanings in English and Urdu",
                icon: "📚",
              },
              {
                number: "2",
                title: "Comprehension",
                description: "Understand the main message and themes of each Ayah with guided questions",
                icon: "🤔",
              },
              {
                number: "3",
                title: "Reflection",
                description: "Write your thoughts and get AI-powered feedback on your understanding",
                icon: "✍️",
              },
            ].map((stage) => (
              <Card key={stage.number} className="card-kid">
                <div className="text-5xl mb-4">{stage.icon}</div>
                <h4 className="text-2xl font-bold mb-3 text-gray-900">
                  Level {stage.number}: {stage.title}
                </h4>
                <p className="text-gray-700">{stage.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-16 md:py-24">
        <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Why Choose Malik Innovations?
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: <BookOpen className="w-8 h-8 text-blue-600" />,
              title: "All 114 Surahs",
              description: "Access the complete Quran with translations and word meanings",
            },
            {
              icon: <Zap className="w-8 h-8 text-purple-600" />,
              title: "AI-Powered Feedback",
              description: "Get instant, personalized feedback on your answers and reflections",
            },
            {
              icon: <Trophy className="w-8 h-8 text-yellow-600" />,
              title: "Gamification",
              description: "Earn points, badges, and level up as you learn and progress",
            },
            {
              icon: <Users className="w-8 h-8 text-pink-600" />,
              title: "Kid-Friendly",
              description: "Designed specifically for children with colorful, interactive interface",
            },
          ].map((feature, idx) => (
            <Card key={idx} className="card-kid flex gap-4">
              <div className="flex-shrink-0">{feature.icon}</div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h4>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Audio Reciters Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Professional Quranic Audio
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              {
                name: "Mishari Alafasy",
                description: "Clear and melodious recitation",
                emoji: "🎤",
              },
              {
                name: "Abdul Basit",
                description: "Traditional and reverent style",
                emoji: "📻",
              },
              {
                name: "Multiple Reciters",
                description: "Choose your preferred recitation style",
                emoji: "🔊",
              },
            ].map((reciter, idx) => (
              <Card key={idx} className="card-kid text-center">
                <div className="text-5xl mb-4">{reciter.emoji}</div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">{reciter.name}</h4>
                <p className="text-gray-700">{reciter.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <Card className="card-kid bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center p-12">
          <h3 className="text-4xl font-bold mb-6">Ready to Start Learning?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of kids learning the Quran with AI-powered guidance. Completely free!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={getLoginUrl()}>
              <Button className="bg-white text-blue-600 hover:bg-gray-100 text-lg py-6 px-8 font-bold">
                Create Free Account
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" className="text-white border-white hover:bg-white/10 text-lg py-6 px-8 font-bold">
                Have Questions?
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Surah Selection Section */}
      <section className="container py-16 md:py-24">
        <div className="mb-12">
          <h3 className="text-4xl font-bold text-center mb-4 text-gray-900">
            📖 Choose a Surah to Start Learning
          </h3>
          <p className="text-center text-gray-700 text-lg mb-8">
            All 114 Surahs of the Quran available with Tafsir bi'l-Ma'thur methodology
          </p>
        </div>
        <SurahGrid />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">Malik Innovations</h4>
              <p className="text-sm">Making Quranic education accessible to every child worldwide.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/donate" className="hover:text-white">Donate</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="mailto:Ehtesham.london@gmail.com" className="hover:text-white">Email Us</a></li>
                <li><Link href="/contact" className="hover:text-white">Send Feedback</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Help Us</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/donate" className="hover:text-white">Make a Donation</Link></li>
                <li><a href="mailto:Ehtesham.london@gmail.com" className="hover:text-white">Volunteer</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 Malik Innovations by Ehtesham. All rights reserved. | Made with ❤️ for Islamic Education</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
