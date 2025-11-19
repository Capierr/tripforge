# TripForge - UI Structure & Component Specification

## Document Purpose
This document provides a detailed breakdown of the TripForge application UI based on the design mockup. It maps all screens, components, interactions, and design elements to support development.

---

## Color Palette

### Standard Mode
- **Primary Blue**: #0A2463 (Deep Blue - trust, stability)
- **Secondary Teal**: #3E92CC (Adventure, clarity)
- **White**: #FFFFFF (Clean, modern)
- **Accent Orange**: #FF9F1C (CTA buttons, highlights)
- **Background**: Light gray/white tones

### Crazy Cheap Mode
- **Black**: #000000 (Bold, dramatic)
- **Red**: #D00000 (Urgency, excitement)
- **White**: #FFFFFF (High contrast)

---

## Screen Architecture

### 1. Splash/Login Screen
**Screen ID**: `splash`
**Purpose**: App entry point, branding, authentication

#### Visual Elements
- **Logo**: Wave/mountain icon in white
- **App Name**: "TripForge" (large, prominent)
- **Tagline**: "Travel cheaper • See more"
- **Background**: Solid deep blue (#0A2463)
- **Footer Label**: "Splash / Login"

#### Components
```
SplashScreen/
├── AppLogo (centered)
├── BrandName (h1)
├── Tagline (subtitle)
└── AuthenticationButtons
    ├── GoogleSignIn
    ├── AppleSignIn
    └── EmailSignIn
```

#### User Flow
1. Display for 2 seconds (auto-advance)
2. OR show auth options if not logged in
3. Navigate to Home/Dashboard

---

### 2. Home / Top Dashboard
**Screen ID**: `home-dashboard`
**Purpose**: Main trip generation interface, preference selection

#### Layout Sections

##### A. Sign-In/Sign-Up Card Options
**Top Section - Checkbox List**
- ☑ Sign-in Card Default
- ☑ Sign-up Card Default
- ☑ Sign-in Card Default
- ☑ Sign-up Card Default

*Purpose*: Configure default card types for authentication flow

##### B. Travel Blank Section
**Header**: "Home / Top Dashboard"

**Travel Blank Card**
- Input field or selection area
- "Random" button (generates random destination)

##### C. Budget Section
**Budget Input**
- Text/number input field
- Currency selector (implied)

##### D. Interests Section
**Category Selector Grid**
- Food
- Leisure
- Nature
- (Additional categories as needed)

**Format**: Toggle buttons or chips for multi-select

##### E. Action Buttons (Primary CTAs)
1. **"Generate Trip"** (Blue button)
   - Uses standard AI generation
   - Accesses deal scraper
   - Creates multiple itinerary options

2. **"Generate Via ChatGPT"** (Blue button)
   - Uses ChatGPT/GPT integration
   - More conversational planning
   - Alternative generation method

##### F. Footer Label
"Travel Preferences/List"

#### Components
```
HomeDashboard/
├── AuthCardSettings (checkboxes)
├── TravelBlankInput
│   ├── DestinationField
│   └── RandomButton
├── BudgetSection
│   ├── BudgetInput
│   └── CurrencySelector
├── InterestsGrid
│   ├── CategoryChip (Food)
│   ├── CategoryChip (Leisure)
│   ├── CategoryChip (Nature)
│   └── CategoryChip (...)
├── ActionButtons
│   ├── GenerateTripButton (primary)
│   └── GenerateViaChatGPTButton (secondary)
└── FooterNavigation
```

#### State Management
- `selectedInterests: string[]`
- `budget: number`
- `destination: string | null`
- `authCardSettings: boolean[]`

---

### 3. Trip Planning Interface (Template View)
**Screen ID**: `triplane-any`
**Purpose**: Trip template selection or customization

#### Visual Elements
- Header: "Triplane any"
- Subtitle: "where will you start?"
- Content area showing template options
- Reference to "AT Template" (likely an Adventure Travel template)

#### Components
```
TripPlanner/
├── TemplateSelector
├── StartLocationInput
├── TemplateList
│   └── TemplateCard (AT Template, etc.)
└── ContinueButton
```

---

### 4. Trip Tracker Screen
**Screen ID**: `triplane-tracker`
**Purpose**: Track saved trips, view destination costs, manage trip list

#### Layout

##### A. Header Section
- **Trip Destination**: "Trip to Italy"
- **Budget Display**: "$1000" (large, prominent)
- **Edit Controls**: (implied - edit budget, dates)

##### B. Destination List
**List Items** (scrollable):
1. **Tokyo** - $80 (airplane icon)
2. **London** - $149 (airplane icon)
3. **India** - $45 (airplane icon)
4. **France** - $120 (airplane icon)
5. **Russia** - $95 (airplane icon)

**Item Structure**:
- Destination flag/icon (left)
- Destination name (center-left)
- Price (right)
- Transport mode icon (far right)

##### C. Category Filter Icons (Bottom)
- Airplane icon (flights)
- Hotel/accommodation icon
- Food/dining icon
- Activities icon
- (Additional category filters)

#### Components
```
TripTracker/
├── TripHeader
│   ├── DestinationTitle ("Trip to Italy")
│   ├── BudgetDisplay ("$1000")
│   └── EditButton
├── DestinationList (scrollable)
│   └── DestinationCard[]
│       ├── FlagIcon
│       ├── DestinationName
│       ├── Price
│       └── TransportIcon
└── CategoryFilterBar
    ├── FlightFilter
    ├── HotelFilter
    ├── FoodFilter
    └── ActivityFilter
```

#### Interactions
- Tap destination to view details
- Swipe to delete/remove
- Filter by category
- Edit budget inline
- Add new destination

---

### 5. Crazy Cheap Map View
**Screen ID**: `crazy-cheap-map`
**Purpose**: Visualize trip route, show cost trends, ultra-budget mode interface

#### Design Theme (Crazy Cheap Mode Active)
- **Background**: Black/dark
- **Accents**: Red (#D00000)
- **Text**: White
- **Visual Style**: Bold, high-contrast, gamified

#### Layout Sections

##### A. Header
"Crazy Cheap Map" (red/white theme)

##### B. Map Display
- Interactive map showing route
- Pin markers for locations
- Route line connecting points
- Visual indicators for stops

##### C. Input Sections (Cards/Panels)
1. **"Where will you stay"** (red panel)
   - Input field for accommodation search
   - Quick options (hostel, camping, etc.)

2. **"When will you go"** (red panel)
   - Date selector
   - Flexible dates toggle

##### D. Price Trend Graph
**"Descriptors Cheap Trip"** section
- **Graph**: Line chart showing price fluctuations
- **Data Points**: Price variations over time
- **Current View**: "Map View" label
- **Peak Indicator**: Red arrow pointing to price peaks/valleys

#### Components
```
CrazyCheapMap/
├── Header (themed)
├── MapContainer
│   ├── InteractiveMap (Mapbox/Google Maps)
│   ├── RouteOverlay
│   ├── LocationPins[]
│   └── RouteLines
├── InputPanel
│   ├── AccommodationSearch ("Where will you stay")
│   └── DateSelector ("When will you go")
├── PriceTrendCard
│   ├── TrendGraph (line chart)
│   ├── PriceIndicators
│   └── ViewToggle ("Map View")
└── CTAButton (book/save trip)
```

#### Special Features (Crazy Cheap Mode)
- Sound effects on interactions
- Animated transitions
- Gamified selection process
- Ultra-simple navigation
- Focus on absolute cheapest options

---

### 6. Deal Discovery Screen
**Screen ID**: `deal-discovery`
**Purpose**: Browse curated travel deals, flash sales, relocation offers

#### Layout
- Grid or list of deal cards
- Filter by category (flights, stays, vehicles, activities)
- Sort by: price, expiration, destination
- Real-time deal updates

#### Components
```
DealDiscovery/
├── FilterBar
│   ├── CategoryFilter
│   ├── PriceRangeSlider
│   └── SortDropdown
├── DealGrid
│   └── DealCard[]
│       ├── DealImage
│       ├── DealTitle
│       ├── OriginalPrice (strikethrough)
│       ├── DealPrice (highlighted)
│       ├── ExpirationTimer
│       ├── LocationBadge
│       └── BookNowButton (affiliate link)
└── RefreshButton
```

---

## Component Library

### Core Components

#### 1. Buttons
**Primary Button**
- Background: Orange (#FF9F1C)
- Text: White
- Border-radius: 8px
- Padding: 12px 24px
- Font-weight: 600

**Secondary Button**
- Background: Teal (#3E92CC)
- Text: White
- Same dimensions as primary

**Crazy Cheap Button**
- Background: Red (#D00000)
- Text: White
- Border: 2px solid white (optional)

#### 2. Input Fields
**Standard Input**
- Border: 1px solid #E5E7EB
- Border-radius: 6px
- Padding: 10px 14px
- Focus: Blue border (#3E92CC)

**Search Input**
- Magnifying glass icon (left)
- Clear button (right, when active)
- Placeholder text color: #9CA3AF

#### 3. Cards
**Trip Card**
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 12px
- Padding: 16px
- Shadow: 0 2px 8px rgba(0,0,0,0.08)

**Deal Card**
- Background: White
- Image at top (16:9 ratio)
- Content padding: 12px
- CTA button at bottom

#### 4. Navigation
**Bottom Tab Bar**
- Height: 64px
- Background: White
- Icons: 24px
- Active color: Blue (#0A2463)
- Inactive color: Gray (#6B7280)

**Tabs**:
- Home
- My Trips
- Deals
- Map
- Profile

#### 5. Interactive Timeline (Flagship Component)
**Timeline Container**
- Horizontal scroll
- Zoomable (pinch/scroll)
- Snap to day boundaries

**Timeline Block**
```
TimelineBlock/
├── BlockHeader (time, duration)
├── BlockContent (activity/transport)
├── BlockFooter (cost)
├── DragHandle (left/right resize)
└── ContextMenu (long-press)
```

**Block Types**:
- Flight (airplane icon, blue)
- Drive (car icon, green)
- Stay (bed icon, purple)
- Activity (star icon, orange)
- Meal (fork icon, yellow)
- Free time (clock icon, gray)

**Interactions**:
- Drag to reorder
- Resize duration
- Tap to edit
- Long-press for options
- Delete (swipe or menu)

---

## Responsive Design Breakpoints

### Mobile (Primary)
- Width: 375px - 428px
- Single column layout
- Bottom navigation
- Full-width cards

### Tablet
- Width: 768px - 1024px
- Two-column grids
- Side navigation option
- Larger timeline view

### Desktop (Future)
- Width: 1024px+
- Multi-column layout
- Persistent sidebar
- Split-screen (map + timeline)

---

## Interaction Patterns

### Drag & Drop (Timeline)
1. Long-press to activate drag mode
2. Item lifts with shadow
3. Drop zones highlight
4. Release to place
5. AI recalculation triggers
6. Cost updates animate

### Swipe Actions
- **Swipe Left**: Delete/Remove
- **Swipe Right**: Favorite/Save
- **Pull to Refresh**: Update deals/prices

### Loading States
1. **Initial Load**: Full-screen spinner with logo
2. **Content Load**: Skeleton screens
3. **AI Generation**: Progress bar with tips
4. **Recalculation**: Subtle overlay with spinner

---

## Accessibility Considerations

### Visual
- Minimum contrast ratio: 4.5:1
- Text size: Minimum 16px (body)
- Touch targets: Minimum 44x44px
- Color-blind safe palette

### Interaction
- Screen reader support
- Keyboard navigation (web)
- Voice control compatibility
- Haptic feedback on actions

### Content
- Alt text for all images
- Descriptive button labels
- Clear error messages
- Loading announcements

---

## Animation & Transitions

### Page Transitions
- Duration: 300ms
- Easing: ease-in-out
- Direction: Slide left/right for navigation

### Micro-interactions
- Button press: Scale 0.95 (100ms)
- Card tap: Lift + shadow (200ms)
- Toggle switch: Slide + color change (250ms)

### Timeline Animations
- Block drag: Smooth follow (0ms delay)
- Cost update: Number count-up (500ms)
- Route redraw: Animated line (800ms)

---

## State Management Requirements

### Global State
- User authentication
- User preferences
- Current trip(s)
- Cached deals
- App theme mode (standard/crazy cheap)

### Screen-Level State
- Form inputs
- Filter selections
- Sort orders
- Scroll positions

### Component State
- Expanded/collapsed
- Loading states
- Error states
- Validation states

---

## Integration Points

### External Services
1. **Authentication**
   - Google OAuth
   - Apple Sign-In
   - Email/Password (Supabase)

2. **Maps**
   - Google Maps API
   - Mapbox (alternative)

3. **Travel Data**
   - Skyscanner API
   - Kiwi Tequila API
   - Booking.com API
   - Custom scrapers

4. **AI/ML**
   - GPT for trip generation
   - Custom routing algorithms
   - Price prediction models

5. **Analytics**
   - User behavior tracking
   - Conversion tracking
   - Performance monitoring

---

## Future UI Enhancements

### Phase 2
- Dark mode (standard, non-crazy-cheap)
- Collaborative planning (shared trips)
- AR map overlays
- Voice input for destinations
- Widget support (upcoming trips)

### Phase 3
- Social features (share itineraries)
- Travel journal integration
- Photo/memory timeline
- Gamification (badges, achievements)
- Community-created templates

---

## Technical Notes

### Frontend Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS
- **UI Components**: Shadcn/UI or Headless UI
- **Drag & Drop**: React-DnD or dnd-kit
- **Maps**: React-Map-GL (Mapbox) or @react-google-maps/api
- **Charts**: Recharts or Chart.js
- **Forms**: React Hook Form + Zod validation
- **State**: Zustand or Redux Toolkit

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: 90+
- Bundle Size: < 200KB (initial)

---

## Design System Reference

### Typography
- **Headings**: Inter or Poppins (sans-serif)
- **Body**: Roboto or Open Sans
- **Monospace**: JetBrains Mono (for prices/data)

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Border Radius
- sm: 4px
- md: 8px
- lg: 12px
- xl: 16px
- full: 9999px (pills/circles)

---

## Summary

This UI structure provides a comprehensive foundation for building TripForge. The design emphasizes:

1. **Simplicity**: Clear information hierarchy
2. **Interactivity**: Timeline drag-and-drop as hero feature
3. **Visual Impact**: Distinct modes (standard vs. crazy cheap)
4. **Monetization**: Integrated affiliate placements
5. **Scalability**: Component-based architecture

All screens work together to deliver on the core promise: **"Plan smarter, travel cheaper, live wilder."**
