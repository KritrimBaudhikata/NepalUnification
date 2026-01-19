# Nepal Unification Campaign Map

An interactive historical map web application showcasing the unification campaign of Nepal (1744-1775) using Vue 3, TypeScript, Leaflet, and Tailwind CSS.

## Features

- **Interactive Timeline**: Navigate through the years 1744-1775 to see the progression of conquests
- **Bilingual Support**: Switch between Nepali (नेपाली) and English
- **Strategic Landmarks**: View historical sites with detailed information
- **Campaign Routes**: Visualize military campaign paths and supply lines
- **Statistics Panel**: Track conquest progress and landmark statistics
- **Map Layers**: Toggle terrain, borders, and other map layers
- **Search Functionality**: Find landmarks quickly
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **Vue 3** with Composition API and `<script setup>`
- **TypeScript** for type safety
- **Pinia** for state management
- **Leaflet** for map rendering
- **Tailwind CSS** for styling
- **Vite** for build tooling

## Project Structure

```
src/
├── components/
│   ├── Map/          # Map-related components
│   ├── UI/           # UI components (Header, Sidebar, etc.)
│   ├── Modals/       # Modal dialogs
│   └── Overlays/     # Map overlays
├── composables/      # Reusable composition functions
├── stores/           # Pinia stores
├── types/            # TypeScript type definitions
├── data/             # Data files (landmarks, routes, i18n)
└── assets/           # Static assets (icons, styles)
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Custom Icons

Place your custom SVG/PNG icons in:
- `src/assets/icons/landmarks/` - For landmark icons
- `src/assets/icons/types/` - For landmark type icons
- `src/assets/icons/ui/` - For UI element icons

The icon system supports:
1. Custom SVG/images from assets
2. Icon libraries (Heroicons)
3. Placeholder fallbacks

## Data Structure

Landmarks, routes, and other data are defined in TypeScript files under `src/data/`. Each landmark includes:
- Coordinates (lat/lng)
- Bilingual names and descriptions
- Conquest year for timeline filtering
- Type classification
- Historical stories (optional)

## Styling

The app uses a parchment/ink historical theme with:
- Custom color palette (parchment, ink, gold, wood)
- Historical fonts (Cinzel, Spectral, Mukta)
- Antique map aesthetic

## Browser Support

Modern browsers with ES2020+ support. Leaflet requires modern browser features.

## License

MIT
