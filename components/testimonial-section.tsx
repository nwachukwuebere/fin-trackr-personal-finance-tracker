"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Product Manager",
      image: "/professional-woman.png",
      rating: 5,
      text: "FinTrackr transformed how I manage my money. The insights are incredibly useful and the interface is so intuitive.",
    },
    {
      name: "Michael Rodriguez",
      title: "Entrepreneur",
      image: "/professional-man.png",
      rating: 5,
      text: "Best finance tracker I've used. Finally, a tool that actually helps me understand my spending patterns.",
    },
    {
      name: "Emily Watson",
      title: "Consultant",
      image: "/professional-woman-smiling.jpg",
      rating: 5,
      text: "The dashboard is beautiful and the analytics are spot-on. Worth every penny of the subscription.",
    },
  ]

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Loved by Thousands</h2>
          <p className="text-lg text-foreground/60">See what our users are saying about FinTrackr</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-6 flex flex-col h-full">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground mb-6 flex-grow">"{testimonial.text}"</p>

              <div className="flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-foreground/60">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
