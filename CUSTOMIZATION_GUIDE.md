# Set Apart International Website - Customization Guide

## Overview
This website has been created for Set Apart International, a youth mentorship and guidance program. The design is based on brand assets from their Facebook page and follows a light, modern aesthetic with professional blue and teal color schemes.

## Key Features

### Design Theme
- **Primary Color**: Deep Royal Blue (#1f3a93) - Professional, trustworthy, leadership-focused
- **Secondary Color**: Teal/Cyan - Growth, freshness, community
- **Accent Color**: Secondary blue - Supporting brand elements
- **Background**: White and light gradients - Clean, modern, accessible

### Sections

#### 1. Header
- Sticky navigation bar
- Logo with "SAI" branding
- Navigation links: About, Events, Programs, Contact
- Sign In and Get Started CTAs
- Mobile responsive menu

#### 2. Hero Section
- Features "Take A Seat In Legacy" campaign image from Facebook
- Bold headline with brand colors
- Two CTAs: "Explore Events" and "Learn More"
- Statistics: 500+ Youth Mentored, 50+ Events Annually, 98% Success Rate
- Light blue gradient background

#### 3. About Section
- Mission and Vision statements
- Four core values: Empowerment, Community, Integrity, Growth
- Card-based value display with icons

#### 4. Events Section
- Grid display of upcoming events
- Features real events from Facebook page:
  - Set Apart Men's Mentorship Blueprint 2026 (Nov 25, 2025)
  - Finishing Strong Forum (Dec 20, 2025)
  - Strategy & Action Plan Session
  - Take A Seat In Legacy Campaign
  - Regular development and community events
- Event cards include: title, date, time, location, category, attendee count, description
- Images from Facebook campaign materials integrated
- Category badges with color coding

#### 5. Testimonials Section
- Success stories from mentees
- Star ratings (5-star reviews)
- Profile information and roles
- Light gradient background with card design

#### 6. Call-to-Action Section
- Newsletter signup form
- Benefits checklist
- Contact form with fields: Name, Email, Interest
- Professional form styling

#### 7. Footer
- Deep blue background matching primary color
- Four columns: Brand Info, Quick Links, Programs, Contact Info
- Social media links (Facebook, Twitter, Instagram, LinkedIn)
- Contact details with icons
- Legal links and copyright

## Updating Content

### Event Information
Edit `/components/events.tsx`:
- Update event `title`, `date`, `time`, `location`, `category`
- Add new events to the `events` array
- Update `attendees` numbers
- Replace `image` URLs with actual Facebook event posters

### Contact Information
Edit `/components/footer.tsx` and `/components/cta.tsx`:
- Email: `info@setapart.org`
- Phone: `+1 (234) 567-890`
- Address: `123 Main Street, City, State 12345`
- Social media links

### Testimonials
Edit `/components/testimonials.tsx`:
- Update mentee names, roles, and testimonials
- Modify star ratings
- Add/remove testimonial cards

### Colors & Branding
Edit `/app/globals.css`:
- `--primary`: Main brand color (currently deep blue)
- `--secondary`: Teal/cyan accent
- `--accent`: Supporting accent color
- Update in both `:root` and `.dark` sections for dark mode support

## Integration Opportunities

### Future Enhancements
1. **Newsletter Subscription**: Connect CTA form to email service (Mailchimp, SendGrid)
2. **Event Registration**: Link "Register Now" buttons to event management system
3. **Mentee Portal**: Add authentication for mentees to access programs
4. **Blog/News**: Add section for program updates and success stories
5. **Donation System**: Add "Donate" button for "Buy A Chair" campaign
6. **Social Media Integration**: Connect to Facebook page for live feeds

## Brand Colors Reference
- **Primary Blue**: oklch(0.35 0.20 250) - Deep, professional blue
- **Secondary Teal**: oklch(0.65 0.15 180) - Vibrant, growth-oriented
- **Accent Blue**: oklch(0.55 0.18 250) - Supporting accent
- **Backgrounds**: Light whites and gradients for accessibility

## Responsive Design
- Mobile-first approach
- Breakpoints: 768px (md), 1024px (lg)
- All sections stack vertically on mobile
- Grid layouts adapt for different screen sizes

## Accessibility Features
- Semantic HTML structure
- ARIA labels for interactive elements
- Proper color contrast for readability
- Alt text for images
- Keyboard navigation support

## Files Structure
```
/app
  - layout.tsx (metadata, fonts, structure)
  - page.tsx (main page with all sections)
  - globals.css (theme colors, typography)
/components
  - header.tsx (navigation)
  - hero.tsx (banner with featured image)
  - about.tsx (mission, vision, values)
  - events.tsx (upcoming events grid)
  - testimonials.tsx (success stories)
  - cta.tsx (newsletter signup & benefits)
  - footer.tsx (contact, links, social)
/public
  - youth-empowerment.jpg (hero background image)
```

## Deployment
This is a Next.js project optimized for Vercel deployment:
1. Push code to GitHub
2. Connect repo to Vercel
3. Environment variables auto-configured
4. Deploy on every push

## Support & Maintenance
- Update events regularly
- Keep testimonials current
- Maintain contact information
- Monitor form submissions
- Track engagement metrics
