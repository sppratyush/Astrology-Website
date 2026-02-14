import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight, Star, BookOpen } from "lucide-react"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Your Moon Sign: The Key to Emotional Well-being",
      excerpt:
        "Discover how your Moon sign influences your emotions, relationships, and inner self. Learn practical tips for harnessing lunar energy.",
      author: "Pandit Ramesh Sharma",
      date: "2024-01-15",
      category: "Astrology Basics",
      readTime: "5 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 2,
      title: "Makar Sankranti 2024: Significance and Rituals",
      excerpt:
        "Explore the spiritual significance of Makar Sankranti and learn about traditional rituals to attract prosperity and positive energy.",
      author: "Smt. Sunita Sharma",
      date: "2024-01-10",
      category: "Festivals",
      readTime: "7 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 3,
      title: "Gemstone Therapy: Choosing the Right Stone for Your Zodiac",
      excerpt:
        "A comprehensive guide to selecting gemstones based on your zodiac sign and planetary positions for maximum benefit.",
      author: "Smt. Sunita Sharma",
      date: "2024-01-08",
      category: "Gemstones",
      readTime: "6 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 4,
      title: "Mercury Retrograde: Myths vs Reality",
      excerpt:
        "Debunking common misconceptions about Mercury retrograde and understanding its actual effects on communication and technology.",
      author: "Acharya Vikash Sharma",
      date: "2024-01-05",
      category: "Planetary Movements",
      readTime: "4 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 5,
      title: "Vastu Tips for Home: Creating Positive Energy Spaces",
      excerpt:
        "Simple Vastu principles to enhance positive energy in your home and create harmony between your living space and cosmic forces.",
      author: "Pandit Ramesh Sharma",
      date: "2024-01-03",
      category: "Vastu",
      readTime: "8 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 6,
      title: "Career Astrology: Finding Your Professional Path",
      excerpt:
        "How to use your birth chart to identify the most suitable career paths and timing for professional growth and success.",
      author: "Acharya Vikash Sharma",
      date: "2024-01-01",
      category: "Career Guidance",
      readTime: "6 min read",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  const categories = [
    "All Posts",
    "Astrology Basics",
    "Festivals",
    "Gemstones",
    "Planetary Movements",
    "Vastu",
    "Career Guidance",
    "Remedies",
  ]

  const featuredPost = blogPosts[0]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Astrology Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover ancient wisdom, modern insights, and practical guidance for your spiritual journey. Learn from our
            experienced astrologers about various aspects of Vedic astrology.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">
            <Star className="inline-block mr-2 h-6 w-6 text-orange-500" />
            Featured Article
          </h2>

          <Card className="shadow-2xl border-0 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-80 bg-gradient-to-br from-orange-200 to-yellow-200 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="h-16 w-16 text-orange-600 mx-auto mb-4" />
                  <p className="text-gray-600">Featured Image</p>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-4 bg-orange-100 text-orange-800">{featuredPost.category}</Badge>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{featuredPost.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </div>
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white w-fit">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Categories Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={
                  index === 0
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "border-orange-200 text-orange-600 hover:bg-orange-50 bg-white"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.slice(1).map((post) => (
            <Card
              key={post.id}
              className="shadow-lg border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="h-48 bg-gradient-to-br from-orange-200 to-yellow-200 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="h-12 w-12 text-orange-600 mx-auto mb-2" />
                  <p className="text-gray-600 text-sm">Article Image</p>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                    {post.category}
                  </Badge>
                  <span className="text-xs text-gray-500">{post.readTime}</span>
                </div>
                <CardTitle className="text-lg leading-tight hover:text-orange-600 transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 bg-white"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-orange-500 to-red-600 text-white">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated with Cosmic Wisdom</h2>
            <p className="text-xl mb-8 opacity-90">
              Subscribe to our newsletter for weekly astrology insights, festival updates, and spiritual guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button className="bg-white text-orange-600 hover:bg-gray-100 px-6">Subscribe</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
