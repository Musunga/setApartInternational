'use client';

import { Card } from '@/components/ui/card';
import { Lightbulb, Users, Heart, Target } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Empowerment',
      description: 'We believe every young person has the potential to achieve greatness with proper guidance and support.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building meaningful connections between mentors and mentees that last a lifetime.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Operating with honesty, transparency, and a deep commitment to youth development.',
    },
    {
      icon: Target,
      title: 'Growth',
      description: 'Creating pathways for personal, professional, and spiritual growth.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            About Set Apart International
          </h2>
          <p className="text-lg text-foreground/70 text-balance">
            We are a youth mentorship and guidance organization dedicated to transforming lives through intentional mentoring, skill development, and community engagement.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 border border-border bg-card">
            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
            <p className="text-foreground/70 leading-relaxed">
              To inspire, guide, and empower young people to reach their full potential through mentorship, education, and community involvement, helping them become the best versions of themselves.
            </p>
          </Card>
          <Card className="p-8 border border-border bg-card">
            <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
            <p className="text-foreground/70 leading-relaxed">
              A world where every youth has access to positive mentorship and guidance, enabling them to pursue their dreams, lead with purpose, and make meaningful contributions to society.
            </p>
          </Card>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-12 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-6 border border-border bg-card hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-foreground/70 text-sm leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
