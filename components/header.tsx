'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Programs', href: '#programs' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-primary/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* SET APART Logo with individual letter boxes */}
          <div className="flex gap-1 items-end">
          <span className="font-bold text-xl text-primary hidden sm:inline">SET</span>
          </div>

          <div className="flex gap-1 items-end">
            {[
              { letter: 'A', size: 'w-8 h-8 text-sm', transform: 'translate-y-0' },
              { letter: 'P', size: 'w-8 h-8 text-sm', transform: 'translate-y-1' },
              { letter: 'A', size: 'w-8 h-8 text-sm', transform: 'translate-y-1' },
              { letter: 'R', size: 'w-9 h-9 text-base', transform: 'translate-y-0' },
              { letter: 'T', size: 'w-8 h-8 text-sm', transform: '-translate-y-2' },
            ].map(({ letter, size, transform }, index) => (
              <div
                key={`apart-${index}`}
                className={`${size} bg-primary text-xl flex items-center justify-center text-white font-bold rounded ${transform}`}
              >
                {letter}
              </div>
            ))}
          </div>

          <span className="font-bold text-xl text-primary hidden sm:inline">INTERNATIONAL</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex gap-4">
          <Button
            variant="outline"
            size="sm"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Sign In
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 pt-4 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1">
                Sign In
              </Button>
              <Button size="sm" className="flex-1 bg-primary">
                Get Started
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
