'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-r from-blue-50 to-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-primary text-balance">
                Ready to Transform Your Life?
              </h2>
              <p className="text-lg text-foreground/70 text-balance">
                Join thousands of youth who have experienced personal growth, meaningful mentorship, and lasting connections. The next chapter of your story starts here.
              </p>
            </div>

            {/* Benefits List */}
            <ul className="space-y-3">
              {[
                'One-on-one mentorship with industry professionals',
                'Exclusive workshops and skill-building programs',
                'Community of like-minded young leaders',
                'Networking opportunities and career guidance',
              ].map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-foreground/80">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-bold text-sm">✓</span>
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>

            <div>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started Today <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Right Column - Newsletter */}
          <Card className="p-8 border border-primary/20 bg-white shadow-lg sticky top-24">
            <h3 className="text-2xl font-bold text-primary mb-2">Stay Updated</h3>
            <p className="text-foreground/70 mb-6">
              Subscribe to our newsletter to get the latest news about events and programs.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <Input
                  placeholder="John Doe"
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Interest</label>
                <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm">
                  <option>Select an interest</option>
                  <option>Mentorship</option>
                  <option>Leadership Development</option>
                  <option>Career Guidance</option>
                  <option>Community Service</option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {submitted ? 'Thank you for subscribing!' : 'Subscribe Now'}
              </Button>
            </form>

            <p className="text-xs text-foreground/60 mt-4 text-center">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
