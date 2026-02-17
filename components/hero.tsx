'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-50 to-blue-50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6 text-foreground">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-primary font-bold text-sm tracking-wider">SET APART INTERNATIONAL</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight text-primary">
                Take A Seat In Legacy
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 text-balance">
                Join a transformative mentorship program designed to empower youth, build leadership skills, and create lasting change in your life and community.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Explore Events <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary/10">
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <p className="text-sm text-foreground/70">Youth Mentored</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">50+</div>
                <p className="text-sm text-foreground/70">Events Annually</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">98%</div>
                <p className="text-sm text-foreground/70">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Right Column - Featured Campaign */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s1-ZHHh3CfEGZVHKkcoE6qtBblfcxl9d7.jpg"
                alt="Take A Seat In Legacy Campaign"
                className="w-full max-w-md rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
