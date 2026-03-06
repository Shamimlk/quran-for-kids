import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Heart, Globe, Users, Zap } from "lucide-react";

export default function Donate() {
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
          <h1 className="text-2xl font-bold text-gray-900">Support Our Mission</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="container py-12">
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-6xl mb-6">❤️</div>
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Help Us Keep Learning Free</h2>
          <p className="text-xl text-gray-700 mb-4">
            Malik Innovations is dedicated to making Quranic education accessible to every child worldwide. Your support helps us maintain and expand this platform.
          </p>
          <p className="text-sm text-gray-600">
            <strong>Made by Ehtesham</strong> for Islamic Education
          </p>
        </div>

        {/* Impact Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Card className="card-kid text-center">
            <Globe className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">Global Reach</h3>
            <p className="text-gray-700 text-sm">Available in 50+ countries</p>
          </Card>

          <Card className="card-kid text-center">
            <Users className="w-12 h-12 text-purple-600 mx-auto mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">Active Learners</h3>
            <p className="text-gray-700 text-sm">1000+ kids learning daily</p>
          </Card>

          <Card className="card-kid text-center">
            <Zap className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">AI-Powered</h3>
            <p className="text-gray-700 text-sm">Advanced learning technology</p>
          </Card>

          <Card className="card-kid text-center">
            <Heart className="w-12 h-12 text-pink-600 mx-auto mb-3" />
            <h3 className="font-bold text-gray-900 mb-2">100% Free</h3>
            <p className="text-gray-700 text-sm">No ads, no paywalls</p>
          </Card>
        </div>

        {/* What Your Support Does */}
        <Card className="card-kid mb-16">
          <h3 className="text-3xl font-bold mb-8 text-gray-900">What Your Support Does</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">🖥️</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Server & Infrastructure</h4>
                  <p className="text-gray-700">Keep the platform running 24/7 for learners worldwide</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">🎓</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Content Development</h4>
                  <p className="text-gray-700">Add more Surahs, translations, and learning materials</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">🤖</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">AI Technology</h4>
                  <p className="text-gray-700">Improve AI evaluation and personalized feedback</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">🔊</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Audio Reciters</h4>
                  <p className="text-gray-700">Add more professional Quranic recitations</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">🌍</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Global Expansion</h4>
                  <p className="text-gray-700">Reach more children in underserved communities</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-3xl flex-shrink-0">👥</div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Team Support</h4>
                  <p className="text-gray-700">Hire educators and developers to improve the platform</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Donation Methods */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-gray-900 text-center">How You Can Help</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Bank Transfer */}
            <Card className="card-kid">
              <div className="text-4xl mb-4">🏦</div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Bank Transfer</h4>
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-sm text-gray-600 font-bold">Account Holder</p>
                  <p className="text-gray-900 font-bold">Malik Innovations</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-bold">Account Details</p>
                  <p className="text-gray-900 font-bold">Coming Soon</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-bold">Email</p>
                  <p className="text-gray-900 font-bold">Ehtesham.london@gmail.com</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Contact us for complete bank transfer details and wire information.
              </p>
              <a href="mailto:Ehtesham.london@gmail.com">
                <Button className="btn-primary w-full">Request Account Details</Button>
              </a>
            </Card>

            {/* Cryptocurrency */}
            <Card className="card-kid">
              <div className="text-4xl mb-4">₿</div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Cryptocurrency</h4>
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-sm text-gray-600 font-bold">Bitcoin</p>
                  <p className="text-gray-900 font-bold text-xs break-all">Coming Soon</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-bold">Ethereum</p>
                  <p className="text-gray-900 font-bold text-xs break-all">Coming Soon</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-bold">Email</p>
                  <p className="text-gray-900 font-bold">Ehtesham.london@gmail.com</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Contact us for crypto wallet addresses and donation options.
              </p>
              <a href="mailto:Ehtesham.london@gmail.com">
                <Button className="btn-secondary w-full">Get Crypto Addresses</Button>
              </a>
            </Card>
          </div>

          {/* Other Ways to Help */}
          <Card className="card-kid mb-12">
            <h4 className="text-2xl font-bold mb-6 text-gray-900">Other Ways to Help</h4>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="text-2xl">📢</div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Share the Platform</h5>
                  <p className="text-gray-700">Tell your friends and family about Malik Innovations</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">💬</div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Provide Feedback</h5>
                  <p className="text-gray-700">Help us improve by sharing your suggestions and ideas</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">🤝</div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Volunteer</h5>
                  <p className="text-gray-700">Contact us if you'd like to contribute your skills</p>
                </div>
              </div>
            </div>
          </Card>

          {/* FAQ */}
          <Card className="card-kid mb-12">
            <h4 className="text-2xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h4>
            <div className="space-y-6">
              <div>
                <h5 className="font-bold text-gray-900 mb-2">Is my donation tax-deductible?</h5>
                <p className="text-gray-700">
                  Contact us at Ehtesham.london@gmail.com for information about tax deductions in your country.
                </p>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 mb-2">How will my donation be used?</h5>
                <p className="text-gray-700">
                  All donations go directly to maintaining and improving the platform. We provide regular updates on how funds are utilized.
                </p>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 mb-2">Is the platform really free?</h5>
                <p className="text-gray-700">
                  Yes! Malik Innovations is completely free for all learners. We believe Islamic education should be accessible to everyone.
                </p>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 mb-2">Can I donate anonymously?</h5>
                <p className="text-gray-700">
                  Yes, we respect your privacy. You can make anonymous donations through cryptocurrency or bank transfer.
                </p>
              </div>
            </div>
          </Card>

          {/* Contact CTA */}
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6">
              Have questions about donations? Reach out to us anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:Ehtesham.london@gmail.com">
                <Button className="btn-primary px-8 py-4 text-lg">Contact Us</Button>
              </a>
              <Link href="/">
                <Button className="btn-secondary px-8 py-4 text-lg">Back to Home</Button>
              </Link>
            </div>
            <p className="text-xs text-gray-500 mt-8">
              &copy; 2026 Malik Innovations by Ehtesham. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
