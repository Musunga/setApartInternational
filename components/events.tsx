'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export default function Events() {
  const events = [
    {
      id: 1,
      title: 'Set Apart Men\'s Mentorship Blueprint 2026',
      date: 'Tuesday, November 25, 2025',
      time: '20:00 - 21:00',
      location: 'ZOOM',
      category: 'Blueprint',
      attendees: 200,
      description: 'Join us for an exciting webinar unveiling the 2026 mentorship blueprint and strategic initiatives.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s5-vT4lZ9NVMtjQ5qVnbNU2whzTViPX87.jpg',
    },
    {
      id: 2,
      title: 'Finishing Strong - Joint Mentorship Forum',
      date: '20th December 2025',
      time: '14:00 - 17:00',
      location: 'Anointed Life Ministries, Behind Libala Primary School',
      category: 'Forum',
      attendees: 150,
      description: 'With PST. GLADYS PASWANI - A powerful forum on completing the year strong and preparing for success.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s2-iLRY9QF8gkX60YnngHoseAIqBVqgsT.jpg',
    },
    {
      id: 3,
      title: 'Set Apart Men\'s Mentorship Strategy Session',
      date: 'November 2025',
      time: 'TBA',
      location: 'Main Training Center',
      category: 'Strategy',
      attendees: 120,
      description: 'Review the 2026 Programme Strategy & Action Plan with mentors and mentees in an outdoor setting.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s3-OlWIyT74U5LS5lXmVugnq3nhrYJhdB.jpg',
    },
    {
      id: 4,
      title: 'Take A Seat In Legacy Campaign',
      date: 'Ongoing',
      time: 'Registration Open',
      location: 'Nationwide',
      category: 'Campaign',
      attendees: 200,
      description: '200 Chairs. 200 Lives. One Legacy. Join our transformative chair campaign for community impact.',
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s1-ZHHh3CfEGZVHKkcoE6qtBblfcxl9d7.jpg',
    },
    {
      id: 5,
      title: 'Youth Leadership & Development',
      date: 'Monthly',
      time: 'Varied',
      location: 'Multiple Locations',
      category: 'Development',
      attendees: 250,
      description: 'Regular leadership and personal development sessions for mentees across different levels.',
      image: '🌱',
    },
    {
      id: 6,
      title: 'Community Engagement Events',
      date: 'Quarterly',
      time: 'TBA',
      location: 'Community Centers',
      category: 'Community',
      attendees: 300,
      description: 'Meaningful community service and outreach programs organized by Set Apart International.',
      image: '❤️',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Blueprint': 'bg-primary text-primary-foreground',
      'Forum': 'bg-secondary text-secondary-foreground',
      'Strategy': 'bg-accent text-accent-foreground',
      'Campaign': 'bg-primary/80 text-primary-foreground',
      'Development': 'bg-secondary/80 text-secondary-foreground',
      'Community': 'bg-accent/80 text-accent-foreground',
    };
    return colors[category] || 'bg-primary text-primary-foreground';
  };

  return (
    <section id="events" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Upcoming Events
          </h2>
          <p className="text-lg text-foreground/70 text-balance">
            Join us for exciting events designed to inspire, educate, and connect young leaders with mentors and peers.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card
              key={event.id}
              className="overflow-hidden border border-primary/10 hover:shadow-xl transition-shadow flex flex-col bg-white"
            >
              {/* Event Image */}
              <div className="h-48 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center text-6xl overflow-hidden">
                {event.image.startsWith('http') ? (
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                ) : (
                  event.image
                )}
              </div>

              {/* Event Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4 gap-4">
                  <h3 className="text-lg font-semibold text-foreground flex-1">{event.title}</h3>
                  <Badge className={getCategoryColor(event.category)} variant="default">
                    {event.category}
                  </Badge>
                </div>

                <p className="text-foreground/70 text-sm mb-6 flex-1">{event.description}</p>

                {/* Event Details */}
                <div className="space-y-3 mb-6 text-sm text-foreground/70">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{event.attendees} expected attendees</span>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Register Now
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Events
          </Button>
        </div>
      </div>
    </section>
  );
}
