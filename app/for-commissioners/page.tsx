import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Download, TrendingUp, Users, DollarSign, CheckCircle } from "lucide-react"

export default function ForCommissionersPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Evidence-based outcomes for commissioners
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Proven interventions that deliver measurable impact, reduce costs, and improve outcomes for families and
            young people in your area.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="min-h-[48px]">
              <Link href="#book-session">
                Book a commissioning session
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[48px] bg-transparent">
              <Link href="#impact-report">
                <Download className="mr-2 h-5 w-5" />
                Impact one-pager (PDF)
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Outcomes */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Key Outcomes</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2 text-primary">87%</div>
                <div className="font-semibold mb-2">Outcome Improvement</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Average improvement in family functioning scores across all interventions
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2 text-primary">2,500+</div>
                <div className="font-semibold mb-2">Families Supported</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Successfully completed interventions with sustained positive outcomes
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <DollarSign className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2 text-primary">£2.4M</div>
                <div className="font-semibold mb-2">Cost Savings</div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Estimated savings to public services through early intervention and prevention
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Commission FPM CIC?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Evidence-Based Practice</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      All interventions are grounded in research and regularly evaluated for effectiveness and outcomes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Cost-Effective Solutions</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Early intervention reduces long-term costs to social care, health, and justice systems.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Flexible Delivery Models</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Tailored service delivery to meet local needs, from targeted interventions to universal
                      prevention.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Comprehensive Reporting</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Regular outcome monitoring and transparent reporting on impact and value for money.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Case Studies</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <img
                  src="/local-authority-building.jpg"
                  alt="Local authority partnership case study"
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">London Borough Partnership</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Three-year partnership delivering family therapy across 12 schools, achieving 78% reduction in
                  exclusions.
                </p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <Link href="#case-study-1">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <img
                  src="/youth-support-program.jpg"
                  alt="Youth intervention program case study"
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Youth Offending Prevention</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Targeted intervention with at-risk youth achieving 82% reduction in reoffending and improved family
                  relationships.
                </p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <Link href="#case-study-2">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <img
                  src="/early-intervention-program.jpg"
                  alt="Early intervention program case study"
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Early Intervention Hub</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Multi-agency hub supporting 450 families, preventing escalation to statutory services in 89% of cases.
                </p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <Link href="#case-study-3">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Models */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Service Models</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3">Tier 2 Early Intervention</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Brief interventions (6-12 sessions) for families experiencing emerging difficulties. Delivered in
                  community settings including schools, children's centers, and family hubs.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    School-based
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Community delivery
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    6-12 sessions
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3">Tier 3 Specialist Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Intensive family therapy for complex cases, including families on the edge of care or experiencing
                  multiple challenges. Flexible delivery including home visits.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Intensive support
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Home visits
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    12-24 sessions
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3">Workforce Development</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Training and consultation for local authority staff, schools, and partner agencies. Building capacity
                  for sustainable, evidence-based practice across your workforce.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Training programs
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Consultation
                  </span>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Supervision
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="book-session" className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to discuss commissioning?</h2>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Book a free consultation to explore how our services can meet your local needs and deliver measurable
              outcomes for families in your area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="min-h-[48px]">
                <Link href="#contact">
                  Book a commissioning session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-[48px] bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link href="#impact-report">
                  <Download className="mr-2 h-5 w-5" />
                  Download impact report
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-border p-3">
        <div className="container mx-auto px-4">
          <div className="flex gap-3">
            <Button asChild className="flex-1 min-h-[48px]">
              <Link href="#book-session">
                Book a session
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 min-h-[48px] bg-transparent">
              <Link href="#impact-report">Impact PDF</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
