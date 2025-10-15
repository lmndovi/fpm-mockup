import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Users, Heart, Shield, Award, Target, Users2 } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Michael Clark",
      role: "Clinical Director",
      image: "/employee-1.jpg",
       bio: "Specialist in youth intervention and community outreach programs"
    },
    {
      name: "Dr. Sarah Mitchell",
      role: "Programme Manager",
      image: "/employee-2.jpg", 
       bio: "Clinical psychologist with 15+ years experience in family therapy"
    },
    {
      name: "Dr. Emma Thompson",
      role: "Senior Therapist",
      image: "/employee-4.jpg",
      bio: "Expert in evidence-based family interventions and trauma-informed care"
    },
    {
      name: "James Robinson",
      role: "Operations Director",
      image: "/employee-3.jpg",
      bio: "Ensuring smooth service delivery and operational excellence"
    },
    {
      name: "Dr. Lisa Park",
      role: "Research Lead",
      image: "/employee-5.jpg",
      bio: "Leading our evidence-based practice and outcome measurement"
    }
  ]

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We approach every family with empathy, understanding, and genuine care for their wellbeing."
    },
    {
      icon: Shield,
      title: "Evidence-Based Practice",
      description: "All our interventions are grounded in research and proven to deliver positive outcomes."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work together with families, professionals, and communities to achieve lasting change."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in everything we do, from training to service delivery."
    },
    {
      icon: Target,
      title: "Impact",
      description: "We measure our success by the positive changes we create in families' lives."
    },
    {
      icon: Users2,
      title: "Employee Ownership",
      description: "Our team members are co-owners, ensuring everyone has a voice in our mission."
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[300px] flex items-center bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              About Family Psychology Mutual
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              We are an employee-owned community interest company committed to delivering high-quality, 
              evidence-based interventions for families and young people across England.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="min-h-[48px]">
                <Link href="#our-team">
                  Meet our team
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-[48px] bg-transparent">
                <Link href="#our-values">
                  Our values
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team - Made More Prominent */}
      <section id="our-team" className="py-12 md:py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Our dedicated professionals combine clinical expertise with genuine compassion for the families we serve. 
              Each team member brings unique skills and experience to support our mission of strengthening families and communities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="group card-hover overflow-hidden bg-white shadow-lg p-0">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold text-sm mb-1">{member.name}</h3>
                    <p className="text-xs opacity-90 mb-2 font-medium">{member.role}</p>
                    <p className="text-xs opacity-80 leading-relaxed line-clamp-3">{member.bio}</p>
                  </div>
                </div>
                <div className="p-3 text-center group-hover:hidden min-h-[80px] flex flex-col justify-center">
                  <h3 className="font-semibold text-base mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              To provide evidence-based family therapy and support services that strengthen relationships, 
              build resilience, and prevent young people from entering public care or custody. We believe 
              that every family has the potential to thrive with the right support.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">2,500+</div>
                <div className="text-muted-foreground">Families supported</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">87%</div>
                <div className="text-muted-foreground">Success rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Years experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section id="our-values" className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto icon-hover">
                    <value.icon className="h-8 w-8 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Ownership */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Employee Ownership</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  As an employee-owned company, every team member is a co-owner with a stake in our success. 
                  This unique structure ensures that our values and mission remain at the heart of everything we do.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Our democratic approach means that all staff have a voice in decision-making, from service 
                  development to company strategy. This creates a culture of shared responsibility and genuine 
                  commitment to our families and communities.
                </p>
                <Button asChild variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                  <Link href="#contact">
                    Learn more about working with us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div>
                <img
                  src="/diverse-team-of-therapists.jpg"
                  alt="Diverse team of therapists working together"
                  className="w-full h-[400px] object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to work with us?</h2>
            <p className="text-lg mb-8 opacity-90 leading-relaxed">
              Whether you're a family seeking support, a professional looking to refer, or a commissioner 
              interested in our services, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="min-h-[48px]">
                <Link href="/for-families">
                  Get support for your family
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
                  Commission our services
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
