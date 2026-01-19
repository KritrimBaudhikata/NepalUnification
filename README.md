# Nepal Unification Campaign Map

An interactive historical map web application showcasing the unification campaign of Nepal (1779-1831 B.S. / 1723-1775 A.D.) led by Prithvi Narayan Shah. Built with Vue 3, TypeScript, Leaflet, and Tailwind CSS.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### Core Functionality
- **Interactive Timeline Slider**: Navigate through years 1779-1831 B.S. (1723-1775 A.D.) with 20+ major historical events
  - Autoplay with seasonal progression (Spring, Summer, Monsoon, Autumn, Winter)
  - Fast-forward mode for early years (1779-1794 B.S.)
  - Pauses 8 seconds at event seasons, 1.5 seconds at non-event seasons
  - Real-time map animations synchronized with timeline

- **Bilingual Support**: Full Nepali (नेपाली) and English language support
  - All UI elements, landmarks, events, and dates translated
  - Bikram Sambat (B.S.) date formatting with language-specific display

- **Strategic Landmarks**: 16+ historical sites with detailed information
  - Gorkha Durbar, Nuwakot, Makwanpur, Kirtipur, Sindhuli Gadhi, Kathmandu Valley (Kathmandu, Patan, Bhaktapur), and more
  - Dynamic PNG images that scale with zoom level
  - Landmark grouping at low zoom levels
  - Custom modal with detailed information on click/hover

- **Campaign Routes & Animations**: Visualize military campaign paths
  - Animated army marches along routes
  - Battle scene indicators
  - Leader movement tracking
  - Supply lines and blockade routes
  - GSAP-powered smooth animations

- **State Power Meter**: Track power levels of various states
  - Household-based power calculations
  - Real-time updates based on timeline year
  - Visual power bars for Gorkha, Malla kingdoms, Chaubise, Baisi states

- **Statistics Dashboard**: Track conquest progress
  - Total landmarks count
  - Conquered landmarks by timeline year
  - Breakdown by landmark type
  - Progress percentage visualization

- **Map Features**:
  - Leaflet-based interactive map with terrain visualization
  - Zoom controls with dynamic marker scaling
  - Search functionality for landmarks
  - Map layer toggles (terrain, borders, etc.)
  - Auto-focus on events during autoplay
  - User can manually move map even during autoplay

- **Historical Content**:
  - 11+ personality profiles (Prithvi Narayan Shah, Kalu Pande, Vamsharaj Pande, etc.)
  - Dibyopadesh quotes at relevant landmarks
  - Historical stories and narratives
  - Economic warfare data (trade blockades, land reform, etc.)
  - Alliance network visualization (Chepe River Treaty, Salyan marriage, etc.)

## 🛠️ Tech Stack

- **Frontend Framework**: Vue 3 with Composition API and `<script setup>`
- **Language**: TypeScript for type safety
- **State Management**: Pinia
- **Mapping Library**: Leaflet
- **Styling**: Tailwind CSS v3
- **Animation Library**: GSAP (GreenSock Animation Platform)
- **Build Tool**: Vite
- **Icons**: Heroicons + Custom PNG assets
- **Utilities**: 
  - `@vueuse/core` - Vue composition utilities
  - `howler` - Audio management
  - `chart.js` - Data visualization
  - `turf.js` - Geospatial analysis

## 📁 Project Structure

```
src/
├── components/
│   ├── Map/              # Map-related components
│   │   ├── MapContainer.vue      # Main map component
│   │   ├── TimelineAnimations.vue # Timeline-synced animations
│   │   ├── MapRoutes.vue         # Route visualization
│   │   ├── MapLayers.vue         # Layer controls
│   │   ├── InfluenceHeatmap.vue  # Influence visualization
│   │   ├── AllianceNetwork.vue  # Alliance network
│   │   ├── FogOfWar.vue          # Exploration mode
│   │   └── CulturalZones.vue    # Cultural zones overlay
│   ├── UI/               # UI components
│   │   ├── Header.vue
│   │   ├── Timeline.vue          # Timeline slider
│   │   ├── Sidebar.vue
│   │   ├── StatePowerMeter.vue
│   │   ├── StatsPanel.vue
│   │   ├── SearchBar.vue
│   │   └── ...
│   ├── Modals/           # Modal dialogs
│   │   ├── HeroProfile.vue
│   │   └── LandmarkDetailModal.vue
│   └── Overlays/         # Map overlays
│       ├── GlobalContext.vue
│       └── SiegeIndicator.vue
├── composables/          # Reusable composition functions
│   ├── useBSDates.ts     # Bikram Sambat date utilities
│   └── useLandmarks.ts   # Landmark filtering logic
├── stores/               # Pinia stores
│   └── mapStore.ts       # Global state management
├── types/                # TypeScript type definitions
│   ├── index.ts
│   ├── landmark.ts
│   ├── route.ts
│   ├── state.ts
│   └── ...
├── data/                 # Data files
│   ├── landmarks.ts      # Landmark data
│   ├── timelineEvents.ts # Historical events
│   ├── routes.ts         # Campaign routes
│   ├── personalities.ts  # Historical figures
│   ├── states.ts         # State power data
│   ├── alliances.ts     # Alliance data
│   ├── i18n.ts          # Internationalization
│   └── ...
└── assets/              # Static assets
    ├── icons/
    │   ├── landmarks/   # Landmark PNG images
    │   └── people/      # Personality portraits
    └── styles/          # Style assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/KritrimBaudhikata/NepalUnification.git
cd NepalUnification/gorkha-map-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

The production build will be in the `dist/` directory.

## 📝 Key Features Explained

### Timeline System
- **Year Range**: 1779-1831 B.S. (1723-1775 A.D.)
- **Seasonal Progression**: Events are organized by seasons (Spring, Summer, Monsoon, Autumn, Winter)
- **Autoplay**: Automatically advances through timeline with configurable pause durations
- **Fast-forward**: Early years (1779-1794 B.S.) advance at 0.5 seconds per year

### Map Animations
- **Army Marches**: Animated markers showing Gorkhali army movements along campaign routes
- **Battle Scenes**: Visual indicators at battle locations
- **Leader Tracking**: Shows Prithvi Narayan Shah's location during major events
- **Conquest Indicators**: Pulsing markers at newly conquered territories
- **Route Visualization**: Animated polylines showing campaign paths

### Data Structure

#### Landmarks
Each landmark includes:
- Coordinates (latitude, longitude)
- Bilingual names and descriptions
- Conquest year (B.S.) for timeline filtering
- Type classification (Capital, Strategic Fort, Holy Site, etc.)
- Historical stories
- Associated personalities
- Dibyopadesh quotes (where applicable)

#### Timeline Events
Events include:
- Year and month (B.S.)
- Event type (battle, victory, coronation, etc.)
- Associated landmark
- Bilingual descriptions
- Historical significance

## 🎨 Styling

The application uses a historical parchment/ink theme:
- **Color Palette**: Parchment (#f2ede4), Ink (#2b1f1c), Gold (#c5a059), Wood (#3e2723)
- **Fonts**: 
  - Cinzel (headings)
  - Spectral (body text)
  - Mukta (UI elements)
- **Aesthetic**: Antique map style with aged textures

## 🌐 Browser Support

- Modern browsers with ES2020+ support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Leaflet requires modern browser features

## 📦 Deployment

### Build Output
The `dist/` directory contains the production build:
- Optimized and minified JavaScript
- Compressed CSS
- Optimized images
- Static HTML

### Deployment Options
- **Static Hosting**: Deploy `dist/` to Netlify, Vercel, GitHub Pages, etc.
- **CDN**: Serve through Cloudflare, AWS CloudFront, etc.
- **Traditional Web Server**: Apache, Nginx, etc.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Historical data based on verified sources
- Leaflet for mapping capabilities
- Vue.js community for excellent documentation
- All contributors and historical researchers

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Note**: This is an educational project showcasing the historical unification campaign of Nepal. Historical dates and events have been verified against reliable sources, but users should consult primary historical texts for academic research.
