// Features Component
// Generated: 2025-08-29T17:00:14.325Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Clock, 
  MapPin, 
  Calendar, 
  Shield, 
  Users, 
  Trophy,
  Smartphone,
  Headphones,
  Star
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Clock,
      title: "Flexible Booking",
      description: "Book fields by the hour with flexible time slots from early morning to late evening.",
      badge: "Convenience"
    },
    {
      icon: MapPin,
      title: "Local Venues",
      description: "Find quality football fields in your neighborhood with easy access and parking.",
      badge: "Location"
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Simple online booking system with real-time availability and instant confirmation.",
      badge: "Booking"
    },
    {
      icon: Shield,
      title: "Insured Fields",
      description: "All venues are fully insured and meet safety standards for amateur football.",
      badge: "Safety"
    },
    {
      icon: Users,
      title: "Team Friendly",
      description: "Perfect field sizes for small teams, youth leagues, and recreational groups.",
      badge: "Teams"
    },
    {
      icon: Trophy,
      title: "Match Ready",
      description: "Well-maintained pitches with proper markings, goals, and equipment available.",
      badge: "Quality"
    },
    {
      icon: Smartphone,
      title: "Mobile Booking",
      description: "Book and manage your field reservations on-the-go with our mobile app.",
      badge: "Technology"
    },
    {
      icon: Headphones,
      title: "Local Support",
      description: "Dedicated customer service team familiar with your local sports community.",
      badge: "Support"
    },
    {
      icon: Star,
      title: "Rated Fields",
      description: "Choose from highly-rated venues with reviews from other local teams.",
      badge: "Reviews"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Why Choose SpotField
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything Your Team Needs for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Perfect Match Days
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From amateur leagues to youth training sessions, we provide quality football fields 
            with the flexibility and convenience your team deserves.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to book your team's next training session?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse Available Fields
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Check Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}