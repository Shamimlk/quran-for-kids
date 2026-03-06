import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const submitContactMutation = trpc.contact.submit.useMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await submitContactMutation.mutateAsync(formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      toast.success("Message sent successfully!");
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  };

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
          <h1 className="text-2xl font-bold text-gray-900">Contact Us</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Get in Touch</h2>
            <p className="text-xl text-gray-700 mb-2">
              Have questions or feedback? We'd love to hear from you!
            </p>
            <p className="text-sm text-gray-600">
              <strong>Malik Innovations</strong> - Made by Ehtesham
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: "📧",
                title: "Email",
                content: "Ehtesham.london@gmail.com",
              },
              {
                icon: "🌍",
                title: "Platform",
                content: "Malik Innovations",
              },
              {
                icon: "⏰",
                title: "Response Time",
                content: "Within 24 hours",
              },
            ].map((item, idx) => (
              <Card key={idx} className="card-kid text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.content}</p>
              </Card>
            ))}
          </div>

          {submitted && (
            <div className="mb-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-green-900 mb-1">Message Sent!</h3>
                <p className="text-green-800">
                  Thank you for reaching out. We'll get back to you soon!
                </p>
              </div>
            </div>
          )}

          <Card className="card-kid">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-bold text-gray-900 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-900 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-900 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you think or ask a question..."
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
                ></textarea>
              </div>

              <Button
                type="submit"
                disabled={submitContactMutation.isPending}
                className="btn-primary w-full text-lg py-4"
              >
                {submitContactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>

          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-4">
              Want to start learning? Go back to explore our platform.
            </p>
            <Link href="/">
              <Button className="btn-secondary">Back to Home</Button>
            </Link>
            <p className="text-xs text-gray-500 mt-6">
              &copy; 2026 Malik Innovations by Ehtesham. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
