# For User: What I Need From You

This document outlines what I need from you to complete and enhance the Gorkha Map application.

## ✅ Already Complete

The following features are fully implemented and working:
- Core map with Leaflet integration
- **Timeline slider (1779-1831 B.S.) with 20+ major historical events**
  - Events show date, event name, and significance
  - All events for a year are displayed (not just one)
  - Autoplay pauses 10 seconds at event years, 2 seconds at non-event years
  - Includes: Birth, coronation, battles, victories, defeats, diplomacy, economic events, death
  - **NEW**: First & Second Nuwakot attacks, Siraanchowk defenses, Chepe River Treaty, One Rupee Campaign, Trade Blockade
- Search and filter functionality
- Statistics panel
- Map layers toggles
- State power meters (updated with household-based power levels)
- Influence heatmap
- Alliance network visualization (Chepe River Treaty, Salyan marriage, Chaubise/Baisi alliances)
- Fog of war mode
- Hero profiles (personality modals) - **EXPANDED**: 11 personalities including Kalu Pande, Vamsharaj Pande, Shiva Ram Singh Basnyat, Kehar Singh Basnyat, Ramakrishna Kunwar, Bishe Nagarchi, Chandra Pravawati, Kulananda Dhakal
- Dibyopadesh quotes in popups
- Seasonal indicators
- Cultural zones overlay
- Global context display
- Siege/blockade indicators
- Audio controls (UI ready)
- Full bilingual support (Nepali/English) - **COMPLETE**: All text translated, including landmark types and date formats
- All landmarks always visible (status changes shown visually)
- **NEW LANDMARKS**: Hariharpur Gadhi, Dahachowk, Siraanchowk
- **DETAILED ROUTES**: Northern Corridor, Southern Gateway, Eastern Expansion, Ring of Forts with tactical notes
- **ENHANCED STORIES**: Gorkha Kheer story, Nuwakot disguise tactics, Sindhuli honeybees/wasps, Kirtipur punishment, Indrajatra entry
- **ECONOMIC WARFARE DATA**: Trade blockades, protectionism, land reform, mining, One Rupee Campaign

## 📋 What I Need From You

### 1. **Historical Data & Accuracy** (High Priority)

#### Landmark Data
- [x] **COMPLETED**: Added 3 new landmarks (Hariharpur Gadhi, Dahachowk, Siraanchowk)
- [x] **COMPLETED**: Enhanced stories for existing landmarks:
  - Gorkha Durbar: Kheer story with Baba Gorakhnath
  - Nuwakot: Disguise story (farmers), night attack details
  - Sindhuli Gadhi: Honeybees/wasps ambush, boulder tactics
  - Kirtipur: Controversial punishment story
  - Kathmandu: Indrajatra festival entry
  - Bhaktapur: Enhanced "Mit" diplomacy story
  - Makwanpur: Nawab of Bengal defeat details
- [ ] Verify all landmark coordinates are historically accurate
- [x] **VERIFIED**: Conquest years updated with verified BS to CE conversions
- [ ] Add more historical stories if you have additional details

#### Timeline Events
- [x] Timeline range verified (1779-1831 B.S. = Prithvi Narayan Shah's lifetime)
- [x] **COMPLETED**: Added 20+ major timeline events with specific dates (BS year, month, day)
  - Birth (1779 Poush 27)
  - Father's defeat at Nuwakot (1794)
  - Friendship with Bhaktapur (1797)
  - Coronation (1799 Chaitra 25)
  - **Chepe River Treaty (1800)** - NEW
  - **One Rupee Campaign (1801)** - NEW
  - **First Nuwakot Attack (1794)** - NEW
  - **Second Nuwakot Attack (1800)** - NEW
  - Nuwakot victory (1801 Asoj 15) - Updated to mention third attempt
  - **First Siraanchowk Defense (1803)** - NEW
  - **Second Siraanchowk Defense (1811)** - NEW
  - First Kirtipur battle (1814 Jestha 19)
  - **Trade Blockade Start (1819)** - NEW
  - Makwanpur victory (1819 Bhadau 9)
  - Battle with Gurgin Khan (1819 Magh 10)
  - Kirtipur victory (1822 Chaitra 3)
  - Sindhuli Gadhi battle (1824 Kartik 24) - **CORRECTED DATE**
  - Kathmandu victory (1825 Asoj 13)
  - Patan victory (1825 Asoj 25)
  - Bhaktapur victory (1826 Mangsir 1)
  - Missionary expulsion (1826 Poush)
  - **Protectionism Policy (1826)** - NEW
  - Dibyopadesh teachings (1831 Mangsir)
  - Death (1831 Magh 1)
- [x] **VERIFIED**: BS to CE date conversions updated based on your verified historical records
- [ ] Add any additional minor events if needed

#### State & Alliance Data
- [x] **COMPLETED**: State power levels updated based on household counts (12,000-20,000+ households)
- [x] **COMPLETED**: Added Palpa (18,000+ households) and Jumla (20,000+ households) states
- [x] **COMPLETED**: Added Chepe River Treaty (1800 BS), Salyan Marriage Alliance
- [x] **COMPLETED**: Updated Chaubise and Baisi alliance data with proper dates
- [ ] Verify any remaining alliance relationships and dates
- [ ] Add diplomatic status changes over time if needed

#### Routes & Campaigns
- [x] **COMPLETED**: Added detailed waypoint routes:
  - Northern Corridor (Gorkha → Siraanchowk → Borlang → Salyantar → Kunchha → Nuwakot)
  - Southern Gateway (Nuwakot → Dahachowk → Chandragiri → Kulekhani → Makwanpur)
  - Eastern Expansion (Kathmandu → Banepa → Dhulikhel → Sindhuli → Chaudandi → Vijaypur)
  - Ring of Forts (Dahachowk to Naldum, Pharping, Shivapuri, Nagarkot)
- [x] **COMPLETED**: Added tactical notes and route types (ridge-line, supply-line, blockade)
- [ ] Verify waypoint coordinates are historically accurate
- [ ] Add any missing intermediate waypoints

### 2. **Icon Assets** (High Priority)

You mentioned replacing the emoji icons with better graphics. I need:

#### Custom Icons
- [ ] **Landmark Type Icons** (SVG or PNG, recommended size: 32x32px or 64x64px)
  - Capital/Durbar icon
  - Holy Site icon
  - Strategic Fort icon
  - Chaubise state icon
  - Valley cluster icon
  - Other landmark types

- [ ] **UI Icons** (optional - can use icon library, but custom is better)
  - Timeline controls
  - Search icon
  - Layer toggle icons
  - Audio controls

#### Icon Organization
Please organize icons in this structure:
```
src/assets/icons/
├── landmarks/
│   ├── capital.svg (or .png)
│   ├── holy-site.svg
│   ├── strategic-fort.svg
│   └── ...
├── ui/
│   ├── play.svg
│   ├── pause.svg
│   └── ...
└── types/
    ├── gorkha.svg
    ├── chaubise.svg
    └── ...
```

### 3. **Audio Assets** (Medium Priority)

The audio system is ready, but needs sound files:

- [ ] **Background Music** (optional)
  - Historical/atmospheric music
  - Format: MP3 or OGG
  - Should loop seamlessly

- [ ] **Sound Effects** (optional)
  - Map interaction sounds (click, hover)
  - Timeline play/pause sounds
  - Conquest/event sounds
  - Format: MP3 or OGG, short clips

- [ ] **Narration** (optional)
  - Text-to-speech for Dibyopadesh quotes
  - Or pre-recorded audio files
  - Both Nepali and English versions

### 4. **Content & Translations** (Medium Priority)

#### Nepali Translations
- [ ] Review all Nepali text for accuracy
- [ ] Verify proper Devanagari script usage
- [ ] Add more detailed descriptions for landmarks
- [ ] Expand historical stories

#### Historical Content
- [x] **COMPLETED**: Expanded personalities from 3 to 11:
  - Kalu Pande (updated with Chepe River Treaty, Kirtipur advice)
  - Banshu Gurung (Sindhuli Gadhi commander)
  - Shiva Ram Singh Basnyat (First Commander-in-Chief)
  - Kehar Singh Basnyat (Eastern expansion leader)
  - Ramakrishna Kunwar (Rana dynasty ancestor)
  - Bishe Nagarchi (One Rupee Campaign advisor)
  - Chandra Pravawati (Senior Queen, administrator)
  - Kulananda Dhakal (Royal Astrologer)
- [ ] Add more Dibyopadesh quotes if available
- [ ] Add more historical narratives if you have additional stories
- [ ] Add cultural context information

### 5. **Visual Assets** (Low Priority)

- [ ] **Map Tiles** (optional)
  - Custom historical map tiles if you have them
  - Or verify current OpenStreetMap tiles are appropriate

- [ ] **Images** (optional)
  - Historical images for landmark popups
  - Personality portraits
  - Battle scene illustrations

### 6. **Testing & Feedback** (Ongoing)

- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (responsive design)
- [ ] Verify all features work as expected
- [ ] Report any bugs or issues
- [ ] Suggest improvements or new features

## 🚀 How to Provide Assets

### For Icons:
1. Create a folder: `gorkha-map-app/src/assets/icons/`
2. Add your SVG or PNG files
3. Name them according to the landmark type or purpose
4. Let me know the naming convention you prefer

### For Audio:
1. Create a folder: `gorkha-map-app/src/assets/audio/`
2. Add your audio files
3. Name them descriptively (e.g., `background-music.mp3`, `conquest-sound.mp3`)

### For Images:
1. Create a folder: `gorkha-map-app/src/assets/images/`
2. Add your image files
3. Reference them in landmark data if needed

## 📝 Current Status

### ✅ What You've Already Provided (Completed Integration)

**Historical Data & Events:**
- ✅ Verified timeline dates (BS to CE conversions)
- ✅ Detailed event descriptions with significance
- ✅ Nuwakot attack sequence (first, second, third attempt)
- ✅ Siraanchowk defense battles
- ✅ Economic warfare strategies (trade blockade, One Rupee Campaign, etc.)
- ✅ State power levels based on household counts
- ✅ Alliance relationships (Chepe River Treaty, Salyan marriage)
- ✅ Military routes and tactical details
- ✅ Personality information (8 new personalities added)
- ✅ Enhanced landmark stories (Kheer story, disguise tactics, etc.)

**Data Corrections:**
- ✅ Sindhuli Gadhi date corrected (Kartik 24 instead of Asoj)
- ✅ All conquest years verified and updated
- ✅ State power levels recalculated based on household data

### 🔲 What Still Needs Your Input

**Timeline-Synced Map Animations** (High Priority - ✅ Basic Implementation Complete):
- [x] **Basic Animation System**: Created TimelineAnimations component with GSAP library
  - ✅ Animated route paths appear/disappear based on timeline year
  - ✅ Battle markers with pulsing animations for battles/victories/defeats/defenses
  - ✅ Leader position markers (PNS crown icon) at key events
  - ✅ Conquest indicators with pulsing animations
  - ✅ Clickable timeline events that focus map on associated landmarks
- [ ] **Enhanced Military Route Animations**: Need more detailed route data
  - Need: Specific dates when each route was used, direction of movement, speed of movement
  - Need: Which routes were active at which timeline years
  - Need: Animated troop movement along routes (currently static)
- [ ] **Enhanced Battle Animations**: Need more battle details
  - Need: Exact battle dates, participants (PNS, enemy commanders, key personalities)
  - Need: Battle type (siege, ambush, night attack, etc.) for different animation styles
  - Need: Multiple battle phases (preparation, attack, outcome)
- [ ] **Leader/Personality Movements**: Need location timeline data
  - Need: Timeline of PNS's locations (where he was during each major event)
  - Need: Key commanders' movements (Kalu Pande, Vamsharaj Pande, etc.)
  - Need: Animated movement paths between locations
- [ ] **Enemy Army Movements**: Need enemy position data
  - Need: Malla kingdom defensive positions
  - Need: British EIC troop movements (Captain Kinloch's route)
  - Need: Chaubise alliance attack routes (Siraanchowk battles)
- [ ] **Conquest Progression**: Need visual preferences
  - Need: Visual style preferences (pulsing borders, color changes, territory fill animations)
  - Need: Sequence of conquests with exact dates for smoother progression

**Icon Assets** (High Priority - ✅ Partially Complete):
- [x] **Landmark Images**: Added PNG images for 8 landmarks:
  - ✅ Gorkha.png
  - ✅ Chandragiri.png
  - ✅ Kathmandu.png
  - ✅ Patan.png
  - ✅ Bhaktapur.png
  - ✅ Pashupatinath.png
  - ✅ Makwanpurgadhi_nobg.png
  - ✅ SindhuliGadhi.png
- [x] **UI Icons**: Using Heroicons library for:
  - ✅ Play/Pause buttons (Timeline)
  - ✅ Search clear button (XMarkIcon)
  - ✅ Collapse/Expand (ChevronDownIcon/ChevronRightIcon)
- [ ] **Missing Landmark Images**: Need images for remaining landmarks:
  - [ ] Manakamana
  - [ ] Baghbhairav
  - [ ] Lamjung
  - [ ] Nuwakot
  - [ ] Tanahun
  - [ ] Hariharpur Gadhi
  - [ ] Siraanchowk
  - [ ] Other landmarks

**Audio Assets** (Optional):
- [ ] Background music
- [ ] Sound effects
- [ ] Narration files

**Additional Content** (Optional):
- [ ] More Dibyopadesh quotes
- [ ] Additional historical narratives
- [ ] Historical images for popups
- [ ] Personality portraits

**Verification** (Ongoing):
- [ ] Verify waypoint coordinates for routes
- [ ] Verify landmark coordinates are accurate
- [ ] Test on different browsers/devices
- [ ] Report any bugs or issues

### ✅ What's Working Now:
- ✅ All landmarks display at all times (status changes visually)
- ✅ Map height increased (flex-[8] for map, flex-[3] for sidebar)
- ✅ Full Nepali translation (no English text when language is Nepali, including landmark types and dates)
- ✅ Timeline autoplay with smart pausing (10s at events, 2s at non-events)
- ✅ All 20+ timeline events integrated
- ✅ All core features implemented and enhanced

## 💡 Next Steps

1. **Immediate**: Provide icon assets so I can replace emoji icons
2. **Short-term**: Review and verify historical data accuracy
3. **Medium-term**: Add audio assets if desired
4. **Long-term**: Expand content and add more features

## 📧 Questions?

If you have questions about:
- What format assets should be in
- How to organize files
- What specific data is needed
- How features should work

Just ask! I'm here to help make this the best historical map application possible.

---

**Note**: The application is fully functional right now. The items above are enhancements and improvements that will make it even better. You can start using it immediately and add assets/content as you have them available.
