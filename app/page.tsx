'use client';

import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Events from '@/components/events';
import Testimonials from '@/components/testimonials';
import CTA from '@/components/cta';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <About />
      <Events />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
