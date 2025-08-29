// Pricing Component
// Generated: 2025-08-29T17:00:14.326Z
// Template: pricing-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const plans = [
    {
      name: "Casual Play",
      description: "Perfect for occasional games and small groups",
      price: "$25",
      period: "/hour",
      badge: null,
      features: [
        "1-hour field rental",
        "Basic equipment included",
        "Changing room access",
        "Water station access",
        "Weekend availability"
      ],
      cta: "Book Now",
      popular: false
    },
    {
      name: "Team Regular",
      description: "Best for weekly training and league matches",
      price: "$180",
      period: "/month",
      badge: "Most Popular",
      features: [
        "8 hours monthly rental",
        "Premium equipment set",
        "Priority booking slots",
        "Team storage locker",
        "Match scheduling support",
        "Referee booking service",
        "Training cone sets",
        "Goal post adjustments"
      ],
      cta: "Start Training",
      popular: true
    },
    {
      name: "League Pro",
      description: "For tournaments and professional training camps",
      price: "Custom",
      period: "",
      badge: "Contact Us",
      features: [
        "Everything in Team Regular",
        "Unlimited monthly hours",
        "Tournament hosting support",
        "Professional lighting",
        "Live streaming setup",
        "Dedicated field manager",
        "Custom field markings",
        "VIP spectator areas"
      ],
      cta: "Plan Tournament",
      popular: false
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Field Rental Rates
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Affordable Field Rental
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              For Every Team
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Quality football fields at competitive rates. Book by the hour or save with 
            monthly packages. No membership fees, flexible cancellation.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Hourly Rates
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Monthly Plans
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 25%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    {plan.badge}
                  </Badge>
                )}
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Team Regular" && (
                  <p className="text-center text-sm text-muted-foreground">
                    First session free • Cancel anytime
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Need a custom package?
          </h3>
          <p className="text-muted-foreground mb-6">
            Planning a tournament or need regular field access? We offer flexible 
            packages for leagues, schools, and sports organizations.
          </p>
          <Button variant="outline" size="lg">
            Discuss Custom Rates
          </Button>
        </div>
      </div>
    </section>
  )
}