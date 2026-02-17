'use client';

import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'University Student',
      image: '👩‍🎓',
      testimonial:
        'Set Apart International completely changed my perspective on life. My mentor helped me navigate career decisions and build confidence. I would not be where I am today without this program.',
      rating: 5,
    },
    {
      name: 'Marcus Williams',
      role: 'Young Professional',
      image: '👨‍💼',
      testimonial:
        'The leadership skills I learned and the network I built through this program have been invaluable. This is a life-changing opportunity for any youth looking to grow.',
      rating: 5,
    },
    {
      name: 'Amara Okonkwo',
      role: 'Mentee & Community Leader',
      image: '👩‍🦱',
      testimonial:
        'Being part of Set Apart International taught me that I have the power to shape my future. The mentors are genuine, caring, and invested in your success.',
      rating: 5,
    },
    {
      name: 'David Chen',
      role: 'High School Student',
      image: '👨‍🎓',
      testimonial:
        'This program helped me discover my passion and purpose. The workshops and mentoring sessions gave me practical advice that I use every day.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Success Stories
          </h2>
          <p className="text-lg text-foreground/70 text-balance">
            Hear from mentees who have transformed their lives through Set Apart International.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 border border-primary/10 bg-white hover:shadow-md transition-shadow flex flex-col">
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
              </div>

              {/* Testimonial */}
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-1 italic">
                "{testimonial.testimonial}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-foreground/60 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
