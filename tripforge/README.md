# TripForge

**Plan smarter. Travel cheaper. Live wilder.**

An AI-powered travel planning application with interactive timeline editing and ultra-budget "Crazy Cheap Mode".

## Features

- 🤖 **AI Trip Generation** - Create personalized itineraries with GPT-4
- 📅 **Interactive Timeline** - Drag-and-drop trip planning with real-time cost updates
- 💰 **Crazy Cheap Mode** - Ultra-budget trip options with relocation vehicles and hostels
- 🗺️ **Map Integration** - Visualize your route and destinations
- 🔑 **API Key Management** - Configure all services from settings page

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- API Keys (configure in Settings page):
  - OpenAI API Key (required for AI generation)
  - Google Maps API Key (required for maps)
  - Skyscanner, Kiwi, Booking.com keys (optional for deals)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/tripforge.git
cd tripforge
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

### Configuration

1. Navigate to `/settings` in the app
2. Enter your API keys
3. Click "Save Configuration"
4. Start planning trips from `/dashboard`

## Project Structure

```
tripforge/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Main dashboard
│   ├── settings/          # Settings page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   └── ui/               # UI component library
├── lib/                  # Utilities and configuration
│   ├── supabase/         # Supabase client
│   └── utils.ts          # Helper functions
└── types/                # TypeScript type definitions
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: Custom component library
- **Database**: Supabase (planned)
- **AI**: OpenAI GPT-4
- **Maps**: Google Maps API
- **State**: Zustand
- **Drag & Drop**: dnd-kit

## Roadmap

### Phase 1 (MVP) ✅
- [x] Project setup
- [x] Settings page with API key management
- [x] Dashboard with trip generation form
- [x] Basic UI component library
- [ ] AI trip generation
- [ ] Interactive timeline component

### Phase 2
- [ ] Map view integration
- [ ] Trip tracker (saved trips)
- [ ] Deal scraper engine
- [ ] Monetization integration

### Phase 3
- [ ] Crazy Cheap Mode UI
- [ ] Ultra-budget algorithm
- [ ] Price trend visualization

### Phase 4
- [ ] Weather integration
- [ ] Export to PDF
- [ ] Share trips
- [ ] Mobile app

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check
```

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: [github.com/yourusername/tripforge/issues](https://github.com/yourusername/tripforge/issues)
- Documentation: See `/docs` folder

## Acknowledgments

- OpenAI for GPT API
- Next.js team for the amazing framework
- All travel API providers

---

Built with ❤️ by the TripForge team
