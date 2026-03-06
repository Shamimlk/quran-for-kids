import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { BookOpen, Zap, Trophy, Users, ArrowRight, Star } from "lucide-react";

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
              <p className="text-xs text-gray-600">AI Quran Learning</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/#features" className="text-gray-700 hover:text-blue-600 font-medium">Features</Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</Link>
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button className="btn-primary">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/trial">
                  <Button variant="outline">Try Free</Button>
                </Link>
                <a href={getLoginUrl()}>
                  <Button className="btn-primary">Sign In</Button>
                </a>
              </>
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
              Master Arabic meanings, understand translations, and reflect on verses with AI-powered guidance. Perfect for kids and beginners!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/trial">
                <Button className="btn-primary text-lg py-6 px-8 w-full sm:w-auto">
                  Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href={getLoginUrl()}>
                <Button variant="outline" className="text-lg py-6 px-8 w-full sm:w-auto">
                  Create Account
                </Button>
              </a>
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
                num: "1",
                title: "Word Meanings",
                desc: "Learn Arabic words with transliteration, English and Urdu meanings",
                icon: "📚",
              },
              {
                num: "2",
                title: "Understanding",
                desc: "Answer comprehension questions about the Ayah's message",
                icon: "🤔",
              },
              {
                num: "3",
                title: "Reflection",
                desc: "Write your thoughts and get AI feedback on understanding",
                icon: "✍️",
              },
            ].map((stage) => (
              <Card key={stage.num} className="card-kid text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-4">{stage.icon}</div>
                <div className="inline-block bg-blue-100 text-blue-600 font-bold rounded-full w-10 h-10 flex items-center justify-center mb-4">
                  {stage.num}
                </div>
                <h4 className="text-2xl font-bold mb-3 text-gray-900">{stage.title}</h4>
                <p className="text-gray-700">{stage.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-16 md:py-24">
        <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Why Kids Love Learning Here
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8 text-yellow-500" />,
              title: "AI-Powered Feedback",
              desc: "Get instant feedback on your answers from our smart AI teacher",
            },
            {
              icon: <Trophy className="w-8 h-8 text-yellow-500" />,
              title: "Earn Badges & Points",
              desc: "Unlock achievements and compete on the leaderboard",
            },
            {
              icon: <BookOpen className="w-8 h-8 text-blue-500" />,
              title: "Complete Quran",
              desc: "Learn all Surahs with word-by-word explanations",
            },
            {
              icon: <Users className="w-8 h-8 text-purple-500" />,
              title: "Kid-Friendly Design",
              desc: "Colorful, interactive, and easy to use for all ages",
            },
          ].map((feature, idx) => (
            <Card key={idx} className="card-kid flex gap-4">
              <div className="flex-shrink-0">{feature.icon}</div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h4>
                <p className="text-gray-700">{feature.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Gamification Section */}
      <section className="bg-gradient-to-r from-purple-500 to-pink-500 py-16 md:py-24 text-white">
        <div className="container">
          <h3 className="text-4xl font-bold text-center mb-12">
            Learning is Fun & Rewarding
          </h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: "XP Points", value: "Earn for every answer" },
              { label: "Daily Streaks", value: "Keep learning daily" },
              { label: "Badges", value: "Unlock achievements" },
              { label: "Levels", value: "Progress through ranks" },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold mb-2">{item.label}</div>
                <p className="text-purple-100">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-12 md:p-16 text-center text-white">
          <h3 className="text-4xl font-bold mb-6">Ready to Start Learning?</h3>
          <p className="text-xl mb-8 text-blue-100">
            No credit card needed. Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/trial">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 text-lg py-6 px-8 w-full sm:w-auto font-bold">
                Try Free Trial
              </Button>
            </Link>
            <a href={getLoginUrl()}>
              <Button variant="outline" className="border-white text-white hover:bg-white/20 text-lg py-6 px-8 w-full sm:w-auto font-bold">
                Sign Up Now
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">Malik Innovations</h4>
              <p className="text-sm">AI Quran Learning Platform for Kids</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/trial">Trial</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <p className="text-sm">Email: Ehtesham.london@gmail.com</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Malik Innovations. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
