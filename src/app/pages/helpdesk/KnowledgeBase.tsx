import { FileText, Eye, Users, Star, Search, MessageCircle } from "lucide-react";

export function KnowledgeBase() {
  const categories = [
    {
      name: "Getting Started",
      icon: "🚀",
      color: "bg-blue-100 text-blue-700",
      articleCount: 42,
      description: "Guides and onboarding tutorials",
      topics: ["First Steps", "Account Setup"],
    },
    {
      name: "Troubleshooting",
      icon: "🔧",
      color: "bg-green-100 text-green-700",
      articleCount: 56,
      description: "Common issues and solutions",
      topics: ["Most Popular", "Login Problems"],
    },
    {
      name: "Account Settings",
      icon: "⚙️",
      color: "bg-purple-100 text-purple-700",
      articleCount: 38,
      description: "Profile and preference management",
      topics: ["Most Popular", "Password Reset"],
    },
    {
      name: "Billing & Payments",
      icon: "💳",
      color: "bg-orange-100 text-orange-700",
      articleCount: 24,
      description: "Subscription and payment help",
      topics: ["Most Popular", "Update Payment Method"],
    },
  ];

  const popularArticles = [
    {
      id: 1,
      title: "How to reset your password",
      description: "Step-by-step guide for account recovery",
      views: "2.5K",
      likes: 453,
      readTime: "3 min",
      icon: "🔑",
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "Setting up two-factor authentication",
      description: "Secure your account with 2FA",
      views: "1.8K",
      likes: 389,
      readTime: "5 min",
      icon: "🔒",
      color: "bg-green-500",
    },
    {
      id: 3,
      title: "Understanding your billing cycle",
      description: "Payment dates and invoice details",
      views: "1.2K",
      likes: 267,
      readTime: "4 min",
      icon: "📅",
      color: "bg-purple-500",
    },
    {
      id: 4,
      title: "Troubleshooting login issues",
      description: "Can't access your account?",
      views: "3.1K",
      likes: 512,
      readTime: "6 min",
      icon: "🚨",
      color: "bg-orange-500",
    },
    {
      id: 5,
      title: "Upgrading your subscription",
      description: "Plans and pricing information",
      views: "982",
      likes: 178,
      readTime: "4 min",
      icon: "⬆️",
      color: "bg-red-500",
    },
  ];

  const recentArticles = [
    {
      title: "Complete onboarding guide for new users",
      description: "Everything you need to know to get started with our platform",
      category: "Getting Started",
      categoryColor: "bg-blue-100 text-blue-700",
      author: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=5",
      views: 234,
      likes: "98%",
      publishedDate: "2 days ago",
    },
    {
      title: "Resolving common API connection errors",
      description: "Step-by-step solutions for API integration issues",
      category: "Troubleshooting",
      categoryColor: "bg-green-100 text-green-700",
      author: "Marcus Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=7",
      views: 167,
      likes: "91%",
      publishedDate: "Updated yesterday",
    },
    {
      title: "Managing notification preferences",
      description: "Customize how and when you receive updates",
      category: "Account Settings",
      categoryColor: "bg-purple-100 text-purple-700",
      author: "Emily Wilson",
      avatar: "https://i.pravatar.cc/150?img=9",
      views: 145,
      likes: "95%",
      publishedDate: "5 days ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Knowledge Base</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Support Tools</span>
            <span>/</span>
            <span className="text-gray-900">Knowledge Base</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          + New Article
        </button>
      </div>

      {/* Search Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 mb-8 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Search Knowledge Base</h2>
          <p className="mb-6 text-blue-100">
            Find answers to common questions and troubleshooting guides
          </p>
          
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles, guides, FAQs..."
              className="w-full px-6 py-4 rounded-xl text-gray-900 pr-12 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center hover:bg-blue-600">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 text-sm backdrop-blur-sm">
              Getting Started
            </button>
            <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 text-sm backdrop-blur-sm">
              Account Setup
            </button>
            <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 text-sm backdrop-blur-sm">
              Troubleshooting
            </button>
            <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 text-sm backdrop-blur-sm">
              Billing
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Total Articles</p>
          <p className="text-xs text-gray-500 mt-1">Published content</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12.4K</p>
          <p className="text-sm text-gray-600">Views This Month</p>
          <p className="text-xs text-gray-500 mt-1">Active engagement</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">94%</p>
          <p className="text-sm text-gray-600">Helpful Rating</p>
          <p className="text-xs text-gray-500 mt-1">User satisfaction</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm text-gray-600">Pending Review</p>
          <p className="text-xs text-gray-500 mt-1">Awaiting approval</p>
        </div>
      </div>

      {/* Article Categories and Popular Articles */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Article Categories</h2>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <p className="text-sm text-gray-600 mb-6">Browse by topic</p>

          <div className="space-y-4">
            {categories.map((category) => (
              <button
                key={category.name}
                className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {category.icon}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900">{category.name}</h3>
                    <span className="text-sm text-gray-600">{category.articleCount}</span>
                  </div>
                  <p className="text-sm text-gray-600">{category.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    {category.topics.map((topic) => (
                      <span key={topic} className="text-xs text-blue-600">{topic}</span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Popular Articles</h2>
            <span className="text-sm text-gray-600">Most viewed this week</span>
          </div>

          <div className="space-y-3">
            {popularArticles.map((article) => (
              <button
                key={article.id}
                className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className={`w-10 h-10 ${article.color} rounded-lg flex items-center justify-center text-xl`}>
                  {article.icon}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium text-gray-900 text-sm mb-1">{article.title}</h3>
                  <p className="text-xs text-gray-600 mb-2">{article.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {article.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      {article.likes}
                    </span>
                    <span>{article.readTime} read</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Articles */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Articles</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm">All Categories</button>
            <button className="px-3 py-1 text-blue-600 text-sm font-medium hover:underline">Filter</button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {recentArticles.map((article, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={article.avatar}
                  alt={article.author}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{article.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{article.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${article.categoryColor}`}>
                      {article.category}
                    </span>
                    <span className="text-gray-600">By {article.author}</span>
                    <span className="flex items-center gap-1 text-gray-500">
                      <Eye className="w-4 h-4" />
                      {article.views} views
                    </span>
                    <span className="flex items-center gap-1 text-gray-500">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {article.likes}
                    </span>
                    <span className="text-gray-500">{article.publishedDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Help CTA */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 mt-8 text-white text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Can't find what you're looking for?</h2>
        <p className="text-blue-100 mb-6">Our support team is here to help you 24/7</p>
        <div className="flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Contact Support
          </button>
          <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium hover:bg-white/30 flex items-center gap-2">
            💬 Live Chat
          </button>
        </div>
      </div>
    </div>
  );
}
