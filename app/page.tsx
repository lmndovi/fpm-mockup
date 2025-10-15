import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, Heart, BookOpen, Shield, Download, TrendingUp, Database } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="relative bg-background py-16 md:py-24 lg:py-32 overflow-hidden">
        {/* Subtle decorative shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/20 rounded-bl-[100px] -z-10 hidden lg:block"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-primary/5 rounded-full -z-10 hidden md:block"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text content */}
            <div className="animate-fade-up">
              <h1 className="font-[family-name:var(--font-poppins)] text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance text-foreground">
                Support for families when it matters most
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed text-pretty">
                Evidence-led family therapy and support for young people and professionals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="min-h-[48px] text-base font-medium">
                  <Link href="/for-families">
                    Find support for my family
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] text-base font-medium border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  <Link href="#impact">See our impact</Link>
                </Button>
              </div>

              <div className="flex justify-center animate-bounce-slow">
                <ArrowRight className="h-6 w-6 text-primary rotate-90" strokeWidth={2} />
              </div>
            </div>

            {/* Right: Photo */}
            <div className="animate-fade-up delay-200">
              <img
                src="/fpm-team-and-families.jpg"
                alt="Diverse group of families and FPM CIC team members together"
                className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#203263]">
        <div className="container mx-auto px-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-up text-white">
            Who we support
          </h2>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {/* Families - Magenta accents */}
            <Card className="card-hover border-2 border-transparent hover:border-primary/20 animate-fade-up delay-100">
              <CardContent className="p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 icon-hover">
                  <Heart className="h-8 w-8 text-primary" strokeWidth={2} />
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4 text-foreground">
                  For Families
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Access evidence-based family therapy and support services to strengthen relationships and build
                  resilience.
                </p>
                <Button asChild className="w-full min-h-[48px]">
                  <Link href="/for-families">
                    Find support
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Referrers - Teal accents */}
            <Card className="card-hover border-2 border-transparent hover:border-secondary/20 animate-fade-up delay-200">
              <CardContent className="p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/10 icon-hover">
                  <Users className="h-8 w-8 text-secondary" strokeWidth={2} />
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4 text-foreground">
                  For Referrers
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Professional referral pathways and collaborative working to support families in your care.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full min-h-[48px] border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  <Link href="/for-referrers">
                    Refer a family
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Commissioners - Navy/Lilac accents */}
            <Card className="card-hover border-2 border-transparent hover:border-accent/40 animate-fade-up delay-300">
              <CardContent className="p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent icon-hover">
                  <Database className="h-8 w-8 text-foreground" strokeWidth={2} />
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4 text-foreground">
                  For Commissioners
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Evidence-based outcomes and cost-effective family support services for your local area.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="w-full min-h-[48px] border-2 border-foreground/20 hover:bg-accent hover:border-accent bg-transparent"
                >
                  <Link href="/for-commissioners">
                    View our impact
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-up">
            Our Services
          </h2>

          <div className="max-w-6xl mx-auto space-y-16">
            {/* Family Therapy */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="animate-slide-in-left">
                <img
                  src="/family-therapy.png"
                  alt="Family therapy session with therapist and family members"
                  className="w-full h-[350px] object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="animate-slide-in-right">
                <div className="flex items-center justify-start space-x-3">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 icon-hover">
                    <Users className="h-6 w-6 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4">Family Therapy</h3>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Evidence-based interventions to strengthen family relationships and improve communication. Our
                  therapists work with families to build understanding and create lasting positive change.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <Link href="#family-therapy">
                    Learn more
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Youth Support */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="md:order-2 animate-slide-in-right">
                <img
                  src="/youth-support-program.jpg"
                  alt="Youth support worker having conversation with young person"
                  className="w-full h-[350px] object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="md:order-1 animate-slide-in-left">
                <div className="flex items-center justify-start space-x-3">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 icon-hover">
                    <Heart className="h-6 w-6 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4">Youth Support</h3>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Tailored support for young people facing challenges, building resilience and wellbeing. We create safe
                  spaces where young people can thrive and reach their potential.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <Link href="#youth-support">
                    Learn more
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Professional Training */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="animate-slide-in-left">
                <img
                  src="/diverse-team-of-therapists.jpg"
                  alt="Professional training session with diverse group of therapists"
                  className="w-full h-[350px] object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="animate-slide-in-right">
                <div className="flex items-center justify-start space-x-3">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 icon-hover">
                    <BookOpen className="h-6 w-6 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold mb-4">
                    Professional Training
                  </h3>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Comprehensive training programs for professionals working with families and young people.
                  Evidence-informed approaches that make a real difference.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  <Link href="#training">
                    Learn more
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="bg-primary text-primary-foreground py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary-foreground/5 rounded-full -z-0 hidden md:block"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-primary-foreground/5 rounded-lg rotate-45 -z-0 hidden lg:block"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Stats */}
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl font-bold mb-8 animate-fade-up">
                Our Impact
              </h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4 animate-fade-up delay-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/10 flex-shrink-0 icon-hover">
                    <Users className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold mb-1">2,500+</div>
                    <div className="text-base opacity-90">Cases completed</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 animate-fade-up delay-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/10 flex-shrink-0 icon-hover">
                    <TrendingUp className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold mb-1">87%</div>
                    <div className="text-base opacity-90">Average outcome improvement</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 animate-fade-up delay-300">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/10 flex-shrink-0 icon-hover">
                    <Shield className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-4xl md:text-5xl font-bold mb-1">£2.4M</div>
                    <div className="text-base opacity-90">Cost savings to public services</div>
                  </div>
                </div>
              </div>
              <div className="mt-8 animate-fade-up delay-400">
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="min-h-[48px] bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  <Link href="#impact-report">
                    <Download className="mr-2 h-5 w-5" />
                    Download impact report
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Image */}
            <div className="animate-fade-up delay-200">
              <img
                src="/happy-family-outdoors.jpg"
                alt="Happy diverse family together outdoors celebrating success"
                className="w-full h-[450px] object-cover rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-accent/30 py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 -z-0"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-secondary/5 rounded-full translate-x-1/3 translate-y-1/3 -z-0"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center animate-fade-up">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 mx-auto icon-hover">
              <svg
                className="h-10 w-10 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl md:text-4xl font-bold mb-4">
              Join our community
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Stay updated with the latest news, resources, and impact stories from FPM CIC.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-lg border-2 border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[48px]"
                aria-label="Email address"
              />
              <Button size="lg" className="min-h-[48px] whitespace-nowrap">
                Sign up
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
