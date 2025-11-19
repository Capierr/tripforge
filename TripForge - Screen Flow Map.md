# TripForge - Screen Flow Map

## Navigation Architecture

This document provides a visual map of how screens connect and user flows throughout the application.

---

## Main Navigation Structure

```
┌─────────────────────────────────────────────────────────────┐
│                      SPLASH / LOGIN                         │
│                    (Initial Entry)                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ├─ First Time User
                         │  └─> Onboarding Wizard
                         │      ├─ Home Location
                         │      ├─ Preferences
                         │      ├─ Budget Range
                         │      └─ Interests
                         │          │
                         │          v
                         ├─ Returning User
                         │  └─> Home Dashboard (skip onboarding)
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│                    HOME DASHBOARD                           │
│                  (Main Hub Screen)                          │
│  - Destination Input (Travel Blank)                         │
│  - Budget Selector                                          │
│  - Interests Grid                                           │
│  - Generate Trip Buttons                                    │
└────────────┬───────────────────────┬────────────────────────┘
             │                       │
             │                       └─> Generate Via ChatGPT
             │                           (Future: Chat Interface)
             │
             v
┌─────────────────────────────────────────────────────────────┐
│                    TRIP GENERATION                          │
│                   (Loading Screen)                          │
│  - AI Processing Animation                                  │
│  - Travel Tips Display                                      │
│  - Progress Indicator                                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│                    TRIP RESULTS                             │
│              (Option Selection Screen)                      │
│  - Best Value Trip Card                                     │
│  - Cheapest Trip Card                                       │
│  - Nicest Trip Card                                         │
│  - [Future: Fastest, AI Wildcard]                           │
└────────┬───────────────┬─────────────────┬──────────────────┘
         │               │                 │
         │               v                 │
         │    ┌─────────────────────┐      │
         │    │  TRIP COMPARISON    │      │
         │    │  (Side-by-Side)     │      │
         │    └─────────────────────┘      │
         │                                 │
         └─────────────┬───────────────────┘
                       │ (Select Trip)
                       v
┌─────────────────────────────────────────────────────────────┐
│              INTERACTIVE TIMELINE BUILDER                   │
│                 (Flagship Feature)                          │
│  - Drag & Drop Blocks                                       │
│  - Resize Duration                                          │
│  - Real-time Cost Updates                                   │
│  - Summary Panel                                            │
└───┬─────────┬──────────┬──────────┬────────────┬────────────┘
    │         │          │          │            │
    │         │          │          │            └─> Export/Share
    │         │          │          │                ├─ PDF Export
    │         │          │          │                ├─ Share Link
    │         │          │          │                ├─ WhatsApp
    │         │          │          │                └─ Calendar
    │         │          │          │
    │         │          │          └─> Map View
    │         │          │              (Linked/Synced)
    │         │          │
    │         │          └─> Block Edit Modal
    │         │              ├─ Edit Details
    │         │              ├─ View Alternatives
    │         │              └─ Add Notes
    │         │
    │         └─> Add New Block
    │             ├─ Search Activities
    │             ├─ Search Transport
    │             └─ Search Accommodation
    │
    └─> Save Trip
        └─> My Trips List
```

---

## Bottom Navigation (Persistent)

```
┌─────────────────────────────────────────────────────────────┐
│  [Home]  [My Trips]  [Deals]  [Map]  [Profile]              │
└────┬──────────┬────────┬───────┬───────────┬────────────────┘
     │          │        │       │           │
     │          │        │       │           └─> PROFILE
     │          │        │       │               ├─ User Settings
     │          │        │       │               ├─ Preferences
     │          │        │       │               ├─ Saved Deals
     │          │        │       │               └─ Logout
     │          │        │       │
     │          │        │       └─> MAP VIEW (Global)
     │          │        │           ├─ All Saved Trips
     │          │        │           ├─ Deal Locations
     │          │        │           └─ Explore Destinations
     │          │        │
     │          │        └─> DEALS DISCOVERY
     │          │            ├─ Filter by Category
     │          │            ├─ Sort Options
     │          │            ├─ Deal Detail Modal
     │          │            └─> Add to Trip
     │          │                └─> Timeline Builder
     │          │
     │          └─> MY TRIPS (Trip Tracker)
     │              ├─ All Saved Trips
     │              ├─ Filter/Sort
     │              └─ Select Trip
     │                  └─> Trip Detail View
     │                      ├─ Timeline Builder
     │                      ├─ Map View
     │                      ├─ Edit Trip
     │                      ├─ Duplicate Trip
     │                      └─ Delete Trip
     │
     └─> HOME DASHBOARD (as above)
```

---

## Crazy Cheap Mode Flow

```
┌─────────────────────────────────────────────────────────────┐
│            ANY SCREEN (Standard Mode)                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ (Toggle Crazy Cheap Mode)
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│               CRAZY CHEAP MODE ACTIVATED                    │
│              (UI Theme Switches to Red/Black)               │
│              (Sound Effect Plays)                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│            CRAZY CHEAP INPUT SCREEN                         │
│          (Simplified, Gamified Interface)                   │
│  - Where are you now?  [Large Input]                        │
│  - How many days?      [Number Picker]                      │
│  - Max budget?         [Optional]                           │
│  - [GENERATE CHEAP TRIPS] (Big Red Button)                  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│          CRAZY CHEAP GENERATION                             │
│        (Loading with Gamified Animation)                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         v
┌─────────────────────────────────────────────────────────────┐
│           3 ULTRA-CHEAP TRIP OPTIONS                        │
│  Option 1: Relocation Vehicle Route                         │
│  Option 2: Bus + Hostel Route                               │
│  Option 3: Camping + Near-Zero Route                        │
└────────────────────────┬────────────────────────────────────┘
                         │ (Select Option)
                         v
┌─────────────────────────────────────────────────────────────┐
│            CRAZY CHEAP MAP VIEW                             │
│          (Red/Black Themed Interface)                       │
│  - Route Visualization                                      │
│  - "Where will you stay" Panel                              │
│  - "When will you go" Panel                                 │
│  - Price Trend Graph                                        │
│  - Cheapest Options Highlighted                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ├─> View Timeline (themed)
                         ├─> Adjust Dates
                         ├─> Change Accommodation
                         ├─> Save Trip
                         │
                         └─> (Toggle OFF Crazy Cheap Mode)
                             └─> Return to Standard Mode
                                 (Data Preserved)
```

---

## Secondary Flows

### Onboarding Flow (First-Time Users)
```
Splash Screen
    │
    └─> Sign Up / Login
        │
        └─> Onboarding Step 1: Home Location
            │
            └─> Onboarding Step 2: Travel Preferences
                (Solo, Couple, Family, etc.)
                │
                └─> Onboarding Step 3: Budget Range
                    (Budget, Mid-range, Luxury)
                    │
                    └─> Onboarding Step 4: Interests
                        (Food, Nature, Adventure, etc.)
                        │
                        └─> Complete Onboarding
                            │
                            └─> Home Dashboard
```

### Trip Editing Flow
```
My Trips List
    │
    └─> Select Trip
        │
        └─> Trip Detail View
            │
            ├─> Edit Trip Info
            │   ├─ Change Dates
            │   ├─ Adjust Budget
            │   └─ Update Interests
            │
            ├─> Edit Timeline
            │   └─> Timeline Builder (Full Edit Mode)
            │       ├─ Add Blocks
            │       ├─ Remove Blocks
            │       ├─ Reorder Blocks
            │       └─ Resize Blocks
            │
            ├─> View Alternatives
            │   └─> Alternative Options Modal
            │       ├─ Different Flights
            │       ├─ Different Hotels
            │       └─ Different Activities
            │
            └─> Save Changes
                └─> Updated Trip in My Trips
```

### Deal Integration Flow
```
Deals Discovery Screen
    │
    ├─> Browse Deals (Grid)
    │   │
    │   └─> Filter by Category
    │       ├─ Flights
    │       ├─ Hotels
    │       ├─ Cars/RVs
    │       └─ Activities
    │
    └─> Select Deal
        │
        └─> Deal Detail Modal
            │
            ├─> Book Now (External Link - Affiliate)
            │   └─> Opens booking site in new tab
            │
            └─> Add to Trip
                │
                ├─> Select Existing Trip
                │   └─> Timeline Builder (Deal Added)
                │
                └─> Create New Trip with Deal
                    └─> Trip Generation (Pre-filled)
```

### Sharing Flow
```
Trip Detail View / Timeline Builder
    │
    └─> Share Button
        │
        └─> Share Options Modal
            │
            ├─> Copy Link
            │   └─> Public URL Generated
            │       └─> Opens in Read-Only View
            │
            ├─> Export PDF
            │   └─> PDF Generated
            │       ├─ Itinerary Details
            │       ├─ Map View
            │       └─ Booking Links
            │
            ├─> Export to Calendar
            │   └─> .ics File Downloaded
            │       └─> Import to Google/Apple Calendar
            │
            └─> Share via Social
                ├─ WhatsApp
                ├─ Facebook
                ├─ Twitter
                └─ Email
```

---

## Modal / Overlay Flows

### Timeline Block Edit Modal
```
Timeline Builder
    │
    └─> Tap on Block
        │
        └─> Block Edit Modal (Overlay)
            │
            ├─> Edit Basic Info
            │   ├─ Change Time
            │   ├─ Change Duration
            │   └─ Update Cost
            │
            ├─> View Details
            │   ├─ Full Description
            │   ├─ Booking Link
            │   └─ Location Info
            │
            ├─> View Alternatives
            │   └─> Alternative Options List
            │       └─> Swap Option
            │           └─> Timeline Updates
            │
            ├─> Add Notes
            │   └─> Text Input
            │
            ├─> Delete Block
            │   └─> Confirmation Dialog
            │       └─> Timeline Recalculates
            │
            └─> Close Modal
                └─> Return to Timeline
```

### Add New Block Flow
```
Timeline Builder
    │
    └─> "+" Add Block Button
        │
        └─> Block Type Selector Modal
            │
            ├─> Flight
            │   └─> Flight Search
            │       ├─ Origin/Destination
            │       ├─ Dates
            │       └─> Search Results
            │           └─> Select Flight
            │               └─> Added to Timeline
            │
            ├─> Accommodation
            │   └─> Hotel/Hostel Search
            │       └─> Results
            │           └─> Select & Add
            │
            ├─> Activity
            │   └─> Activity Search
            │       ├─ Nearby Activities
            │       ├─ By Category
            │       └─> Select & Add
            │
            ├─> Transport (Drive/Train/Bus)
            │   └─> Transport Options
            │       └─> Select & Add
            │
            └─> Custom Block
                └─> Manual Entry Form
                    └─> Create & Add
```

---

## Error & Edge Case Flows

### No Results Found
```
Trip Generation
    │
    └─> API Returns No Results
        │
        └─> Empty State Screen
            │
            ├─> Suggestion: Adjust Budget
            ├─> Suggestion: Change Dates
            ├─> Suggestion: Different Destination
            │
            └─> "Try Again" Button
                └─> Return to Home Dashboard
```

### Offline Mode
```
Any Screen
    │
    └─> Network Disconnected
        │
        └─> Offline Banner Displayed
            │
            ├─> Read-Only Mode (Cached Trips)
            │   └─> View Saved Trips
            │       └─> Limited Functionality
            │
            └─> Connection Restored
                └─> Sync Changes
                    └─> Full Functionality Resumed
```

### Session Timeout
```
Inactive Session (30 min)
    │
    └─> Session Expires
        │
        └─> Login Prompt Modal
            │
            ├─> Re-authenticate
            │   └─> Resume Session (Same Screen)
            │
            └─> Cancel
                └─> Return to Splash Screen
```

---

## Deep Link Flows

### Shared Trip Link
```
External Click (Share Link)
    │
    └─> App Opens to Trip Detail (Read-Only)
        │
        ├─> User Logged Out
        │   └─> View Trip (Public View)
        │       │
        │       └─> "Copy This Trip" Button
        │           └─> Login/Sign Up Required
        │               └─> Trip Copied to User Account
        │
        └─> User Logged In
            └─> View Trip (Public View)
                └─> "Copy This Trip" Button
                    └─> Trip Copied to My Trips
```

### Deal Notification
```
Push Notification (Deal Alert)
    │
    └─> App Opens to Deal Detail
        │
        └─> Deal Detail Modal
            │
            ├─> Book Now (Affiliate Link)
            │
            └─> Add to Trip
                └─> (As per standard flow)
```

---

## Permission Flows

### Location Access
```
First Trip Generation
    │
    └─> Request Location Permission
        │
        ├─> Permission Granted
        │   └─> Auto-fill Current Location
        │       └─> Proceed with Generation
        │
        └─> Permission Denied
            └─> Manual Location Entry
                └─> Proceed with Generation
```

### Notification Access
```
After First Trip Created
    │
    └─> Request Notification Permission
        │
        ├─> Permission Granted
        │   └─> Enable Deal Alerts
        │       └─> Settings Updated
        │
        └─> Permission Denied
            └─> Disable Notifications
                └─> Can Enable Later in Settings
```

---

## Settings & Profile Flows

### Profile Management
```
Profile Screen (from Bottom Nav)
    │
    ├─> Edit Profile
    │   ├─ Change Name
    │   ├─ Update Email
    │   ├─ Change Password
    │   └─ Profile Photo
    │
    ├─> Travel Preferences
    │   ├─ Update Home Location
    │   ├─ Change Budget Range
    │   ├─ Modify Interests
    │   └─ Travel Style
    │
    ├─> Notification Settings
    │   ├─ Deal Alerts (On/Off)
    │   ├─ Price Drop Alerts
    │   └─ Trip Reminders
    │
    ├─> Saved Items
    │   ├─ Saved Deals
    │   ├─ Favorite Destinations
    │   └─ Saved Searches
    │
    ├─> App Settings
    │   ├─ Currency
    │   ├─ Language
    │   ├─ Theme (Light/Dark)
    │   └─ Crazy Cheap Mode Default
    │
    ├─> Help & Support
    │   ├─ FAQ
    │   ├─ Contact Support
    │   └─ Tutorial/Onboarding
    │
    └─> Logout
        └─> Confirmation Dialog
            └─> Return to Splash Screen
```

---

## Summary: Key Navigation Patterns

### 1. **Bottom Navigation** (Primary)
   - Always visible (except splash/onboarding)
   - 5 main sections: Home, My Trips, Deals, Map, Profile

### 2. **Modal Overlays** (Secondary)
   - Editing flows
   - Detail views
   - Quick actions
   - Don't lose context

### 3. **Progressive Disclosure**
   - Start simple (Home Dashboard)
   - Reveal complexity as needed (Timeline)
   - Advanced features in menus

### 4. **Contextual Actions**
   - Swipe gestures (delete, favorite)
   - Long-press (context menu)
   - Quick access buttons

### 5. **State Preservation**
   - Auto-save drafts
   - Resume editing
   - Maintain scroll position

---

## Implementation Notes

- All screen transitions should be smooth (300ms)
- Back button should work intuitively (browser/hardware)
- Deep links should preserve state
- Offline mode should gracefully degrade
- Loading states should show progress, not block UI
- Errors should offer clear next steps

This flow map should be used alongside the UI Structure document and Development Roadmap for a complete picture of the application architecture.
