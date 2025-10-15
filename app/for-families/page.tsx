import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ForFamiliesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/family-therapy.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/75"></div>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">We're here to support your family</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Whether you're facing challenges with communication, behavior, or relationships, our experienced team
              provides compassionate, evidence-based support tailored to your family's needs.
            </p>
            <Button asChild size="lg" className="min-h-[48px]">
              <Link href="#find-support">
                Find local support
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Video Explainer */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">How We Can Help</h2>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden shadow-lg">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-primary border-b-[12px] border-b-transparent ml-1"></div>
                  </div>
                  <p className="text-muted-foreground">Video: Understanding our family support services</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    <span className="sr-only">Video transcript available on request</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">How do I access your services?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                You can access our services through a referral from your GP, social worker, or school, or by contacting
                us directly. We'll arrange an initial assessment to understand your family's needs and create a tailored
                support plan.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">What can I expect from family therapy sessions?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Sessions typically last 60-90 minutes and involve all family members. Our therapists create a safe,
                non-judgmental space where everyone can share their perspectives. We use evidence-based approaches
                tailored to your family's unique situation and goals.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">Is there a cost for your services?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Many of our services are funded through local authorities and are free at the point of access. For
                privately funded services, we offer a sliding scale based on household income. Contact us to discuss
                your specific situation and available options.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">How long does support typically last?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                The duration varies depending on your family's needs. Some families benefit from short-term intervention
                (6-12 sessions), while others may need longer-term support. We regularly review progress and adjust the
                support plan accordingly.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">What if my child doesn't want to attend?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                It's common for young people to feel hesitant initially. Our therapists are experienced in engaging
                reluctant participants and creating a comfortable environment. We can also work with parents first to
                build trust and gradually involve the young person when they're ready.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Families Say</h2>

          <div className="max-w-5xl mx-auto mb-12">
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <img
                src="/group-therapy-session.jpg"
                alt="Family group therapy session"
                className="w-full h-[300px] object-cover rounded-lg shadow-lg"
              />
              <div>
                <blockquote className="text-lg italic text-muted-foreground mb-4">
                  "The support we received transformed our family. We learned to communicate better, understand each
                  other's perspectives, and work together as a team."
                </blockquote>
                <p className="font-semibold">— Parent from Birmingham</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-accent" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    "The support we received transformed our family. Our therapist helped us understand each other
                    better and gave us practical tools to communicate more effectively."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    SM
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Sarah M.</div>
                    <div className="text-xs text-muted-foreground">Parent, London</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-accent" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    "I was skeptical at first, but the team made us feel comfortable from day one. They really listened
                    and helped us work through some difficult issues as a family."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    JT
                  </div>
                  <div>
                    <div className="font-semibold text-sm">James T.</div>
                    <div className="text-xs text-muted-foreground">Parent, Manchester</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-accent" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    "The sessions helped my teenager open up about what they were going through. We're now able to talk
                    about difficult topics without arguments."
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    LP
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Lisa P.</div>
                    <div className="text-xs text-muted-foreground">Parent, Birmingham</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Find Local Support */}
      <section id="find-support" className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Find Local Support</h2>
          <Card>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-muted-foreground">0800 123 4567</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-muted-foreground">families@fpmcic.com</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-medium">Hours</div>
                        <div className="text-sm text-muted-foreground">Mon-Fri: 9am-5pm</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <div className="font-medium">Locations</div>
                        <div className="text-sm text-muted-foreground">Services available across England</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-4">Request Support</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Fill out our online form and we'll get back to you within 24 hours to discuss how we can support
                    your family.
                  </p>
                  <Button asChild size="lg" className="w-full min-h-[48px]">
                    <Link href="#contact-form">
                      Request a callback
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-border p-3">
        <div className="container mx-auto px-4">
          <Button asChild className="w-full min-h-[48px]">
            <Link href="#find-support">
              Get help now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
