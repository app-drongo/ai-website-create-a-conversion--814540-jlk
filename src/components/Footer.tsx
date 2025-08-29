// Footer Component
// Generated: 2025-08-29T17:00:14.325Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Clock,
  Users
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Services",
      links: [
        { name: "Field Booking", href: "#features" },
        { name: "Pricing Plans", href: "#pricing" },
        { name: "Group Bookings", href: "/group-bookings" },
        { name: "Tournament Hosting", href: "/tournaments" },
        { name: "Equipment Rental", href: "/equipment" },
        { name: "Coaching Sessions", href: "/coaching" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About SpotField", href: "#about" },
        { name: "Our Fields", href: "/fields" },
        { name: "Success Stories", href: "/stories" },
        { name: "Careers", href: "/careers" },
        { name: "Partners", href: "/partners" },
        { name: "Contact Us", href: "#contact" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Booking Guide", href: "/guide" },
        { name: "Community", href: "/community" },
        { name: "Field Rules", href: "/rules" },
        { name: "Safety Guidelines", href: "/safety" },
        { name: "Field Status", href: "/status" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Booking Terms", href: "/booking-terms" },
        { name: "Cancellation Policy", href: "/cancellation" },
        { name: "Liability Waiver", href: "/liability" },
        { name: "Field Guidelines", href: "/guidelines" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/spotfield" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/spotfield" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/spotfield" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/spotfield" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/spotfield" }
  ]

  return (
    <footer className="bg-secondary border-t border-primary/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-background font-bold">SF</span>
                </div>
                <span className="font-bold text-xl text-background">SpotField</span>
              </Link>
              <p className="text-background/80 text-sm leading-relaxed mb-6">
                Your premier destination for booking small football fields. Join thousands of players 
                who trust SpotField for convenient, affordable field rentals across the city.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">book@spotfield.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">+1 (555) SPOT-FIELD</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">Multiple locations citywide</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">Open 6 AM - 11 PM daily</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-background">Get Field Updates</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-primary/30 rounded-md bg-background/10 text-background placeholder:text-background/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-background/70">
                Get notified about new fields, special offers, and tournaments. No spam.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-background">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/80 hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-background/80">
              <span>© 2024 SpotField. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Made with <Heart className="size-3 text-accent fill-current" /> for football lovers
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-background/80 mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-background/80 group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-primary/20">
            <Link href="/field-map" className="text-xs text-background/70 hover:text-primary transition-colors">
              Field Locations
            </Link>
            <Link href="/accessibility" className="text-xs text-background/70 hover:text-primary transition-colors">
              Accessibility
            </Link>
            <Link href="/mobile-app" className="text-xs text-background/70 hover:text-primary transition-colors">
              Mobile App
            </Link>
            <Link href="/support" className="text-xs text-background/70 hover:text-primary transition-colors">
              24/7 Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}