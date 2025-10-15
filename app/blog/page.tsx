import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ExternalLink, Calendar, MessageCircle, Heart, Share2, Twitter, Facebook, Linkedin } from "lucide-react"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Family Therapy: A Guide for Parents",
      excerpt: "Family therapy can feel daunting, but understanding what to expect can help you feel more confident about taking this important step for your family.",
      date: "2024-01-15",
      category: "For Families",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567890",
        facebook: "https://facebook.com/fpmcic/posts/1234567890",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567890"
      },
      image: "/family-therapy.png",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Evidence-Based Practice: Why It Matters for Commissioners",
      excerpt: "Commissioners need to know that their investments deliver real outcomes. Here's how evidence-based practice ensures value for money and better family outcomes.",
      date: "2024-01-10",
      category: "For Commissioners",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567891",
        facebook: "https://facebook.com/fpmcic/posts/1234567891",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567891"
      },
      image: "/local-authority-building.jpg",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Building Resilience in Young People: Practical Strategies",
      excerpt: "Resilience isn't just about bouncing back from adversity—it's about developing the skills to navigate life's challenges with confidence and support.",
      date: "2024-01-05",
      category: "Resources",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567892",
        facebook: "https://facebook.com/fpmcic/posts/1234567892",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567892"
      },
      image: "/youth-support-program.jpg",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "The Impact of Early Intervention: A Case Study",
      excerpt: "Real stories from families who've benefited from early intervention services, showing how timely support can prevent escalation and create lasting positive change.",
      date: "2024-01-01",
      category: "Case Studies",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567893",
        facebook: "https://facebook.com/fpmcic/posts/1234567893",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567893"
      },
      image: "/early-intervention-program.jpg",
      readTime: "8 min read"
    },
    {
      id: 5,
      title: "Employee Ownership: Why It Matters for Our Mission",
      excerpt: "As an employee-owned company, every team member is invested in our success. This unique structure ensures our values remain at the heart of everything we do.",
      date: "2023-12-28",
      category: "About Us",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567894",
        facebook: "https://facebook.com/fpmcic/posts/1234567894",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567894"
      },
      image: "/diverse-team-of-therapists.jpg",
      readTime: "4 min read"
    },
    {
      id: 6,
      title: "Mental Health Awareness: Supporting Families Through Crisis",
      excerpt: "Mental health challenges affect the whole family. Learn about our approach to supporting families during difficult times and building stronger relationships.",
      date: "2023-12-20",
      category: "Mental Health",
      socialLinks: {
        twitter: "https://twitter.com/fpmcic/status/1234567895",
        facebook: "https://facebook.com/fpmcic/posts/1234567895",
        linkedin: "https://linkedin.com/company/fpmcic/posts/1234567895"
      },
      image: "/group-therapy-session.jpg",
      readTime: "6 min read"
    }
  ]

  const categories = ["All", "For Families", "For Commissioners", "Resources", "Case Studies", "About Us", "Mental Health"]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Latest News & Insights
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Stay updated with the latest insights, research, and stories from our work supporting 
              families and young people across England.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="min-h-[48px]">
                <Link href="#latest-posts">
                  Read latest posts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-[48px] bg-transparent">
                <Link href="#social-media">
                  Follow us on social media
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section id="latest-posts" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post) => (
              <Card key={post.id} className="card-hover overflow-hidden">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(post.date).toLocaleDateString('en-GB', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  {/* Social Media Links */}
                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground mb-3">Read on social media:</p>
                    <div className="flex gap-2">
                      <a
                        href={post.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                      >
                        <Twitter className="h-3 w-3" />
                        Twitter
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={post.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                      >
                        <Facebook className="h-3 w-3" />
                        Facebook
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={post.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                      >
                        <Linkedin className="h-3 w-3" />
                        LinkedIn
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="social-media" className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Follow Our Journey</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Stay connected with us on social media for daily updates, behind-the-scenes content, 
              and real-time insights from our work with families.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 mx-auto icon-hover">
                    <Twitter className="h-8 w-8 text-blue-500" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Twitter</h3>
                  <p className="text-muted-foreground mb-4">Daily updates and insights</p>
                  <Button asChild variant="outline" className="w-full">
                    <a href="https://twitter.com/fpmcic" target="_blank" rel="noopener noreferrer">
                      Follow @fpmcic
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 mx-auto icon-hover">
                    <Facebook className="h-8 w-8 text-blue-600" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Facebook</h3>
                  <p className="text-muted-foreground mb-4">Community stories and events</p>
                  <Button asChild variant="outline" className="w-full">
                    <a href="https://facebook.com/fpmcic" target="_blank" rel="noopener noreferrer">
                      Like our page
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 mx-auto icon-hover">
                    <Linkedin className="h-8 w-8 text-blue-700" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">LinkedIn</h3>
                  <p className="text-muted-foreground mb-4">Professional insights and research</p>
                  <Button asChild variant="outline" className="w-full">
                    <a href="https://linkedin.com/company/fpmcic" target="_blank" rel="noopener noreferrer">
                      Connect with us
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="bg-primary/5 rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-4">Stay Updated</h3>
              <p className="text-muted-foreground mb-6">
                Subscribe to our newsletter for monthly insights, research updates, and stories from our work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[48px]"
                  aria-label="Email address"
                />
                <Button size="lg" className="min-h-[48px] whitespace-nowrap">
                  Subscribe
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get involved?</h2>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Whether you're looking for support, want to refer a family, or are interested in 
              commissioning our services, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="min-h-[48px]">
                <Link href="/for-families">
                  Get support
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-[48px] bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link href="/for-commissioners">
                  Commission services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
