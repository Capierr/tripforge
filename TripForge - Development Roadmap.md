# TripForge - Development Roadmap

## Based on UI Structure & Component Specification

---

## Overview

This roadmap breaks down the TripForge application development into manageable phases, prioritizing MVP features while maintaining a path to full feature completion.

**Development Approach**: Mobile-first, progressive enhancement
**Target Platform**: Web app (PWA) → Native apps (Phase 3)
**Tech Stack**: Next.js, TailwindCSS, Supabase, Node.js, FastAPI

---

## Phase 1: Foundation & MVP (Weeks 1-6)

### Goal
Build a functional trip planner with basic AI generation and timeline editing.

### 1.1 Project Setup (Week 1)
- [ ] Initialize Next.js 14 project (App Router)
- [ ] Configure TailwindCSS + design tokens
- [ ] Set up Supabase project
  - Database schema
  - Authentication providers
  - Row-level security
- [ ] Configure TypeScript + ESLint + Prettier
- [ ] Set up Git repository + branching strategy
- [ ] Create component library foundation
- [ ] Implement design system (colors, typography, spacing)

### 1.2 Authentication & Onboarding (Week 1-2)
**Screens**: Splash/Login

- [ ] Splash screen with branding
- [ ] Google OAuth integration
- [ ] Apple Sign-In integration
- [ ] Email/password authentication
- [ ] User profile creation
- [ ] Onboarding flow
  - Home location input
  - Travel preferences
  - Budget range selection
  - Interest categories

**Components**:
```
src/components/auth/
├── SplashScreen.tsx
├── LoginForm.tsx
├── SocialAuthButtons.tsx
└── OnboardingWizard.tsx
    ├── LocationStep.tsx
    ├── PreferencesStep.tsx
    ├── BudgetStep.tsx
    └── InterestsStep.tsx
```

### 1.3 Home Dashboard (Week 2-3)
**Screens**: Home / Top Dashboard

- [ ] Dashboard layout
- [ ] Destination input ("Travel Blank")
  - [ ] Autocomplete search
  - [ ] "Random" destination generator
- [ ] Budget input section
  - [ ] Currency selector
  - [ ] Budget range slider
- [ ] Interests grid
  - [ ] Multi-select category chips
  - [ ] Visual category icons
- [ ] Primary action buttons
  - [ ] "Generate Trip" (standard AI)
  - [ ] "Generate Via ChatGPT" (future)
- [ ] Navigation bar (bottom)

**Components**:
```
src/components/dashboard/
├── DashboardLayout.tsx
├── DestinationSearch.tsx
├── RandomDestinationButton.tsx
├── BudgetSelector.tsx
├── InterestsGrid.tsx
│   └── InterestChip.tsx
├── GenerateTripButton.tsx
└── BottomNavigation.tsx
```

### 1.4 Basic AI Trip Generation (Week 3-4)
**Backend**: Trip generation logic

- [ ] Set up GPT API integration
- [ ] Create trip generation prompt template
- [ ] Implement routing algorithm (basic)
- [ ] Distance/duration calculation (Google Maps API)
- [ ] Generate 3 trip options:
  - [ ] Best Value
  - [ ] Cheapest
  - [ ] Nicest
- [ ] Return structured JSON format

**API Routes**:
```
src/app/api/
├── trips/generate/route.ts
├── trips/calculate/route.ts
└── destinations/autocomplete/route.ts
```

**Data Models**:
```typescript
// Trip structure
interface Trip {
  id: string;
  userId: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  interests: string[];
  blocks: TimelineBlock[];
  totalCost: number;
  mode: 'standard' | 'cheap';
}

interface TimelineBlock {
  id: string;
  type: 'flight' | 'drive' | 'stay' | 'activity' | 'meal';
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  cost: number;
  location: Location;
  bookingUrl?: string;
}
```

### 1.5 Trip Results Display (Week 4)
**Screens**: Trip results list

- [ ] Trip options cards
  - [ ] Trip type badge (Best Value, Cheapest, Nicest)
  - [ ] Total cost display
  - [ ] Duration
  - [ ] Key highlights
  - [ ] "View Details" button
- [ ] Comparison view (side-by-side)
- [ ] Select trip → navigate to timeline

**Components**:
```
src/components/results/
├── TripResultsGrid.tsx
├── TripCard.tsx
├── TripComparison.tsx
└── TripHighlights.tsx
```

### 1.6 Interactive Timeline (Week 5-6) **[FLAGSHIP FEATURE]**
**Screens**: Timeline builder/editor

- [ ] Timeline container (horizontal scroll)
- [ ] Day markers/dividers
- [ ] Timeline blocks
  - [ ] Render different block types
  - [ ] Visual indicators (icons, colors)
  - [ ] Cost display on blocks
- [ ] Drag & Drop functionality
  - [ ] Research: dnd-kit vs react-dnd
  - [ ] Implement block dragging
  - [ ] Implement block reordering
  - [ ] Drag constraints (can't overlap impossible times)
- [ ] Block resizing
  - [ ] Duration adjustment handles
  - [ ] Snap to time increments
- [ ] Real-time recalculation
  - [ ] Debounced API calls
  - [ ] Cost update animations
  - [ ] Route recalculation
- [ ] Summary panel
  - [ ] Total cost (live update)
  - [ ] Total duration
  - [ ] Savings indicator
- [ ] Block editing modal
  - [ ] Edit details
  - [ ] Add notes
  - [ ] Alternative options

**Components**:
```
src/components/timeline/
├── TimelineContainer.tsx
├── TimelineCanvas.tsx
├── TimelineBlock.tsx
├── BlockTypeIcon.tsx
├── DragHandle.tsx
├── ResizeHandle.tsx
├── TimelineSummary.tsx
└── BlockEditModal.tsx
```

**State Management** (Zustand):
```typescript
// timelineStore.ts
interface TimelineState {
  blocks: TimelineBlock[];
  totalCost: number;
  isRecalculating: boolean;
  addBlock: (block: TimelineBlock) => void;
  updateBlock: (id: string, updates: Partial<TimelineBlock>) => void;
  deleteBlock: (id: string) => void;
  reorderBlocks: (sourceIndex: number, destIndex: number) => void;
  recalculateTrip: () => Promise<void>;
}
```

### 1.7 Database & Persistence (Week 6)
**Supabase Tables**:

```sql
-- Users table (extended from Supabase auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users,
  full_name TEXT,
  home_location JSONB,
  preferences JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trips table
CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  destination TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  budget DECIMAL(10,2),
  interests TEXT[],
  trip_data JSONB, -- Full trip structure
  total_cost DECIMAL(10,2),
  mode TEXT CHECK (mode IN ('standard', 'cheap')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Timeline blocks table
CREATE TABLE timeline_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL,
  title TEXT,
  description TEXT,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  cost DECIMAL(10,2),
  location JSONB,
  booking_url TEXT,
  block_order INTEGER,
  metadata JSONB
);

-- Indexes
CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_blocks_trip_id ON timeline_blocks(trip_id);
```

**CRUD Operations**:
- [ ] Save trip
- [ ] Load trips
- [ ] Update trip
- [ ] Delete trip
- [ ] Auto-save (debounced)

---

## Phase 2: Enhanced Features (Weeks 7-10)

### 2.1 Map View Integration (Week 7)
**Screens**: Map view

- [ ] Embed Mapbox or Google Maps
- [ ] Display route on map
- [ ] Location pins for each block
- [ ] Route polyline
- [ ] Travel mode indicators
- [ ] Sync with timeline (bidirectional)
- [ ] Click pin → jump to timeline block
- [ ] Drag pin → update location

**Components**:
```
src/components/map/
├── TripMapView.tsx
├── RouteOverlay.tsx
├── LocationPin.tsx
└── MapControls.tsx
```

### 2.2 Trip Tracker (Week 7-8)
**Screens**: Trip tracker / My Trips

- [ ] Saved trips list
- [ ] Trip cards with summary
  - [ ] Destination + dates
  - [ ] Budget vs. actual cost
  - [ ] Progress indicator
- [ ] Filter & sort
  - [ ] By date
  - [ ] By destination
  - [ ] By budget
- [ ] Quick actions
  - [ ] Edit trip
  - [ ] Duplicate trip
  - [ ] Delete trip
  - [ ] Share trip
- [ ] Trip detail view
  - [ ] Full timeline
  - [ ] Map view
  - [ ] Expenses breakdown

**Components**:
```
src/components/trips/
├── TripsList.tsx
├── TripCard.tsx
├── TripFilters.tsx
├── TripDetail.tsx
└── ShareTripModal.tsx
```

### 2.3 Deal Scraper Engine - Phase 1 (Week 8-9)
**Backend**: Scraping infrastructure

- [ ] Set up FastAPI scraping service
- [ ] Implement scrapers for:
  - [ ] Skyscanner API (flights)
  - [ ] Kiwi Tequila API (flights)
  - [ ] Booking.com API (hotels)
  - [ ] Hostelworld (scraper)
- [ ] Deal cache system (Redis or Supabase)
- [ ] Scheduled jobs (n8n or cron)
  - [ ] Daily deal refresh
  - [ ] Price monitoring
- [ ] Deal expiration logic

**Database Table**:
```sql
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL, -- flight, hotel, car, activity
  title TEXT,
  description TEXT,
  origin TEXT,
  destination TEXT,
  price DECIMAL(10,2),
  original_price DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  url TEXT,
  image_url TEXT,
  expires_at TIMESTAMPTZ,
  provider TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_deals_destination ON deals(destination);
CREATE INDEX idx_deals_category ON deals(category);
CREATE INDEX idx_deals_expires ON deals(expires_at);
```

### 2.4 Deal Discovery Screen (Week 9-10)
**Screens**: Deal discovery

- [ ] Deal cards grid
- [ ] Filter by category
  - [ ] Flights
  - [ ] Hotels
  - [ ] Cars/RVs
  - [ ] Activities
- [ ] Sort options
  - [ ] Price (low to high)
  - [ ] Expiration (urgent first)
  - [ ] Destination
- [ ] Expiration countdown
- [ ] "Book Now" CTA (affiliate link)
- [ ] Add to trip functionality
- [ ] Refresh deals button

**Components**:
```
src/components/deals/
├── DealsGrid.tsx
├── DealCard.tsx
├── DealFilters.tsx
├── ExpirationTimer.tsx
└── AddToTripButton.tsx
```

### 2.5 Monetization Integration (Week 10)
- [ ] Affiliate link tracking
- [ ] Set up affiliate accounts:
  - [ ] Skyscanner
  - [ ] Booking.com
  - [ ] Expedia
  - [ ] Viator
- [ ] Conversion tracking
- [ ] Ad placement framework
  - [ ] Sidebar ads
  - [ ] In-feed sponsored deals
  - [ ] Post-generation recommendations

---

## Phase 3: Crazy Cheap Mode (Weeks 11-13)

### 3.1 UI Theme Toggle (Week 11)
- [ ] Global theme state (standard vs. crazy cheap)
- [ ] Theme switch animation
- [ ] Crazy Cheap color palette
  - [ ] Black background
  - [ ] Red accents
  - [ ] White text
- [ ] Sound effects on toggle
- [ ] Mode persistence

**Theme Configuration**:
```typescript
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      standard: {
        primary: '#0A2463',
        secondary: '#3E92CC',
        accent: '#FF9F1C',
      },
      crazy: {
        primary: '#000000',
        danger: '#D00000',
        text: '#FFFFFF',
      }
    }
  }
}
```

### 3.2 Crazy Cheap Input Flow (Week 11-12)
- [ ] Simplified input screen
  - [ ] "Where are you now?" (large input)
  - [ ] "How many days?" (number picker)
  - [ ] Optional budget cap
- [ ] Gamified interactions
  - [ ] Button press sounds
  - [ ] Success animations
  - [ ] Loading animations with tips
- [ ] Generate 3 ultra-cheap options

### 3.3 Crazy Cheap Algorithm (Week 12)
**Backend**: Ultra-budget trip generation

- [ ] Prioritize:
  - [ ] Relocation vehicles (RVs, cars)
  - [ ] Public transport
  - [ ] Hostels
  - [ ] Camping sites
  - [ ] Free attractions
- [ ] Sort by cost-per-day
- [ ] Alternative routes (cheapest, not fastest)
- [ ] Budget alerts (if over limit)

**API Route**:
```
src/app/api/trips/crazy-cheap/route.ts
```

### 3.4 Crazy Cheap Map View (Week 13)
**Screens**: Crazy cheap map

- [ ] Themed map interface
- [ ] Price trend graph
  - [ ] Historical price data
  - [ ] Prediction model (future enhancement)
- [ ] "Where will you stay" panel
- [ ] "When will you go" panel
- [ ] Route visualization
- [ ] Cost breakdown overlay

**Components**:
```
src/components/crazy-cheap/
├── CrazyCheapMap.tsx
├── PriceTrendGraph.tsx
├── CheapAccommodationPanel.tsx
└── DateFlexibilityPanel.tsx
```

---

## Phase 4: Advanced Features (Weeks 14-18)

### 4.1 Relocation Vehicle Integration (Week 14-15)
**Data Sources**:
- [ ] Apollo/Cheapa Campa API/scraper
- [ ] Jucy relocation deals
- [ ] Travellers Autobarn
- [ ] Transfercar
- [ ] Local relocation aggregators

**Features**:
- [ ] $1 relocation deal alerts
- [ ] Vehicle type filters
- [ ] Pickup/dropoff locations
- [ ] Date flexibility matcher
- [ ] Auto-suggest trips based on relocations

### 4.2 Weather Integration (Week 15)
- [ ] Weather API integration
- [ ] Display forecast on timeline
- [ ] Weather-based suggestions
  - [ ] "Day 3 has rain, swap with Day 5?"
- [ ] Activity recommendations based on weather
- [ ] Packing list generator (weather-aware)

### 4.3 Alternative Options (Week 16)
**Timeline Enhancement**:
- [ ] "Show alternatives" for each block
- [ ] Compare similar activities
- [ ] Transport mode alternatives
  - [ ] Flight vs. bus vs. train
- [ ] Accommodation alternatives
- [ ] Quick swap functionality
- [ ] Price comparison

### 4.4 Export & Sharing (Week 17)
- [ ] Export to PDF
  - [ ] Professional itinerary layout
  - [ ] Include map
  - [ ] Booking details
- [ ] Share link generation
  - [ ] Public view (read-only)
  - [ ] Private link with token
- [ ] Calendar export (.ics)
- [ ] WhatsApp/SMS sharing
- [ ] Social media preview cards

### 4.5 Analytics & Optimization (Week 18)
- [ ] User behavior tracking
  - [ ] Plausible or PostHog
  - [ ] Event tracking
- [ ] Conversion funnels
  - [ ] Generation → Edit → Book
- [ ] Performance monitoring
  - [ ] Core Web Vitals
  - [ ] API response times
- [ ] A/B testing framework
  - [ ] Button copy
  - [ ] Layout variations

---

## Phase 5: Polish & Launch (Weeks 19-20)

### 5.1 UX Refinements (Week 19)
- [ ] Loading states (all screens)
- [ ] Error states & messages
- [ ] Empty states (no trips, no deals)
- [ ] Onboarding tooltips
- [ ] Accessibility audit
  - [ ] WCAG AA compliance
  - [ ] Screen reader testing
  - [ ] Keyboard navigation
- [ ] Mobile responsiveness review
- [ ] Cross-browser testing

### 5.2 Performance Optimization (Week 19)
- [ ] Image optimization
  - [ ] Next.js Image component
  - [ ] Lazy loading
  - [ ] WebP format
- [ ] Code splitting
  - [ ] Route-based
  - [ ] Component-based
- [ ] Database query optimization
- [ ] API response caching
- [ ] CDN setup (Cloudflare)

### 5.3 Testing (Week 20)
- [ ] Unit tests (critical functions)
  - [ ] Trip generation logic
  - [ ] Cost calculation
  - [ ] Route optimization
- [ ] Integration tests
  - [ ] API endpoints
  - [ ] Database operations
- [ ] E2E tests (Playwright)
  - [ ] Trip creation flow
  - [ ] Timeline editing
  - [ ] User authentication
- [ ] User acceptance testing (UAT)
  - [ ] Beta testers
  - [ ] Feedback collection

### 5.4 Launch Preparation (Week 20)
- [ ] Production deployment setup
  - [ ] Vercel/Netlify
  - [ ] Environment variables
  - [ ] Domain configuration
- [ ] Error monitoring (Sentry)
- [ ] Uptime monitoring
- [ ] Backup strategy
- [ ] Legal pages
  - [ ] Terms of Service
  - [ ] Privacy Policy
  - [ ] Cookie consent
- [ ] Marketing materials
  - [ ] Landing page
  - [ ] Demo video
  - [ ] Social media assets

---

## Post-Launch Roadmap

### Phase 6: Growth Features (Month 2-3)
- [ ] ChatGPT trip generation (conversational)
- [ ] Group trip planning
- [ ] Trip collaboration (multiple users)
- [ ] Premium subscription tier
  - [ ] Offline mode
  - [ ] Unlimited trips
  - [ ] Advanced filters
  - [ ] Priority support
- [ ] Travel journal/memories
- [ ] Photo uploads & timeline
- [ ] Gamification
  - [ ] Badges/achievements
  - [ ] "Cheapest trip" leaderboard

### Phase 7: Platform Expansion (Month 4-6)
- [ ] Native mobile apps (React Native)
- [ ] Desktop app (Electron)
- [ ] Browser extension (quick deal lookup)
- [ ] API for third-party integrations
- [ ] WordPress plugin
- [ ] Travel influencer partnerships

### Phase 8: AI Enhancements (Month 6+)
- [ ] AI travel assistant (chat-based)
- [ ] Predictive pricing model
- [ ] Personalized recommendations
- [ ] Smart notifications
  - [ ] Price drops
  - [ ] Deal alerts
  - [ ] Travel reminders
- [ ] Multi-destination optimizer
- [ ] Automatic itinerary adjustments

---

## Success Metrics (KPIs)

### MVP Launch Targets
- **User Acquisition**: 1,000 users (first month)
- **Trip Generation**: 500 trips generated
- **Conversion Rate**: 5% (generation → booking click)
- **Retention**: 30% weekly active users
- **Performance**: < 3s initial load time

### Revenue Targets (Month 1-6)
- **Affiliate Revenue**: $500/month (Month 1) → $5,000/month (Month 6)
- **Cost per Acquisition**: < $10
- **Lifetime Value**: > $50

### Engagement Metrics
- **Sessions per User**: 3+ per week
- **Time in App**: 10+ minutes per session
- **Timeline Interactions**: 15+ per trip
- **Share Rate**: 20% of trips

---

## Risk Mitigation

### Technical Risks
- **API Rate Limits**: Implement caching, rotate keys
- **Scraper Breakage**: Monitor daily, have fallbacks
- **Performance Issues**: Load testing, CDN, optimization

### Business Risks
- **Affiliate Rejection**: Apply early, have backup programs
- **Competition**: Focus on unique features (timeline, crazy cheap mode)
- **User Adoption**: Strong viral features, influencer marketing

### Legal Risks
- **Scraping Compliance**: Use official APIs where possible
- **Data Privacy**: GDPR/CCPA compliance from day 1
- **Liability**: Clear disclaimers (not a booking agent)

---

## Team & Resources

### Recommended Team (MVP)
- **1 Full-Stack Developer**: Frontend + backend integration
- **1 Backend/AI Engineer**: Trip generation, scrapers, APIs
- **1 UI/UX Designer**: Design system, screens, flows
- **1 Product Manager** (optional): Coordination, user testing

### Tools & Services Budget
- **Hosting**: Vercel (Free tier → $20/mo)
- **Database**: Supabase (Free tier → $25/mo)
- **APIs**: Google Maps ($200/mo), GPT ($100/mo)
- **Monitoring**: Sentry (Free tier)
- **Design**: Figma (Free tier)
- **Total**: ~$350/month (after free tiers exhausted)

---

## Conclusion

This roadmap provides a clear path from concept to launch in approximately **20 weeks (5 months)** with a focused team. The phased approach allows for:

1. **Quick MVP validation** (6 weeks)
2. **Core feature completion** (14 weeks)
3. **Polish and launch** (20 weeks total)
4. **Post-launch iteration** (ongoing)

The flagship **Interactive Timeline** and **Crazy Cheap Mode** provide strong differentiation in the market, while the solid technical foundation enables rapid iteration and feature additions post-launch.
