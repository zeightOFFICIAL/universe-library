# Graph Report - UniverseLibrary  (2026-12-10)

## Corpus Check
- 64 files · ~108,996 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 3, .ttf 3, .sqlite3 1)

## Summary
- 715 nodes · 1538 edges · 48 communities (32 shown, 16 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.88)
- Token cost: 155,702 input · 0 output

## Community Hubs (Navigation)
- Galaxy View Core
- Django Models & Views
- Galaxy Config Tunables
- Solar 3D Page
- Settings & Page Checks
- Logo & Palette Tools
- Landmarks & Structures
- Units & Display Options
- Star Field Tints
- Backdrop & Arms
- Dust & Extinction
- Map Overlays
- Hero Drawings
- Header Panels
- Style Helpers
- Slider & Media Panels
- Orrery Objects
- System Page Scripts
- Labels & Markers
- Camera, Motion & Quality
- DB Panel Builders
- System Page Assembly
- From Earth Layer
- Catalogue Panels
- Project Docs
- Project Concept & Pillars
- Text Styles
- Galaxy Page Architecture
- Map Layers & Accessibility
- Colour & Logo Design
- Content Database
- Open Place & Imagery
- Tokens & Typography
- Button Handlers
- App Config
- GPU Upload & Culling
- Module Entry Point
- Backdrop & Scene Conventions
- Object Style
- Orbit Style
- Spin Style
- Slider Script
- Code of Conduct
- Empty Shell Systems

## God Nodes (most connected - your core abstractions)
1. `GalaxyView` - 62 edges
2. `smoothstep()` - 22 edges
3. `Style` - 21 edges
4. `EventHandlers` - 20 edges
5. `rand` - 20 edges
6. `Layer` - 20 edges
7. `buildGalaxyFromImage()` - 19 edges
8. `get_sql_panel()` - 16 edges
9. `ObjectClass` - 14 edges
10. `BasePanel` - 14 edges

## Surprising Connections (you probably didn't know these)
- `GALAXY_DOCK (intro + Star systems / Objects / Nebulae catalogue panels)` --shares_data_with--> `Catalogue`  [INFERRED]
  sections/Universe.html → static/Scripts/galaxy/panels.js
- `Galaxy ES modules (acyclic import order, no build step)` --references--> `GalaxyView`  [EXTRACTED]
  AGENTS.md → static/Scripts/galaxy/view.js
- `GALAXY_DATA json_script` --shares_data_with--> `GalaxyView`  [INFERRED]
  sections/Universe.html → static/Scripts/galaxy/view.js
- `Galaxy map DB tables (galaxy_placement, deep_sky, planetary_systems, fiction_places, spacecraft, stellar_objects, territories)` --references--> `parse_stars()`  [EXTRACTED]
  AGENTS.md → starsystems/galaxy.py
- `Open place drawn as hero object with leader and detail panel` --references--> `Hero`  [EXTRACTED]
  AGENTS.md → static/Scripts/galaxy/hero.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Galaxy rendering pipeline: backdrop, sampled star field, dust extinction, HDR post** — agents_backdrop_slice_stack, agents_star_field_sampling, agents_dust_extinction, agents_hdr_post_pipeline [EXTRACTED 1.00]
- **Design token system (hues, ramps, roles, LiftKit scale in Tokens.css)** — design_brand_hues, design_oklch_ramps, design_colour_roles, design_liftkit_scale, design_tokens_css [EXTRACTED 1.00]
- **Galaxy page UI regions in Universe.html** — sections_universe_galaxy_dock, sections_universe_galaxy_detail, sections_universe_layer_nav, sections_universe_settings_dialog, sections_universe_controls [EXTRACTED 1.00]

## Communities (48 total, 16 thin omitted)

### Community 0 - "Galaxy View Core"
Cohesion: 0.07
Nodes (7): HDR + bloom post-processing pipeline with lens flare, sectorName(), PostPipeline, formatDistance(), motionAllowed(), formatLy(), GalaxyView

### Community 1 - "Django Models & Views"
Cohesion: 0.06
Nodes (48): get_sql_system_id(), get_sql_system_links(), get_sql_systems_thumbnail(), deep_sky(), fictional_places(), galaxy_placement(), parse_stars(), planetary_systems() (+40 more)

### Community 2 - "Galaxy Config Tunables"
Cohesion: 0.08
Nodes (44): ARM_PITCH, DATA, DEEP_SKY_LABEL_DISTANCE, DEEP_SKY_STYLE, EXTINCTION_RED, EXTREME, FOV, GALACTIC_PLANE (+36 more)

### Community 3 - "Solar 3D Page"
Cohesion: 0.05
Nodes (41): belt, beltGeometry, bodies, buttons, camera, canvas, center, clouds (+33 more)

### Community 4 - "Settings & Page Checks"
Cohesion: 0.08
Nodes (8): page_data(), main(), galaxy_importmap(), galaxy_preloads(), _hash(), _modules(), versioned(), vstatic()

### Community 5 - "Logo & Palette Tools"
Cohesion: 0.11
Nodes (23): arm(), geometry(), hex_rgb(), path(), render(), smoothstep(), sparkle(), svg_defs() (+15 more)

### Community 6 - "Landmarks & Structures"
Cohesion: 0.20
Nodes (25): BULGE, SURROUNDINGS_DENSITY, ARTISTIC, buildDeepSky(), buildGalaxies(), buildStellarObjects(), galaxyPhoto(), OBJECT_LOOK (+17 more)

### Community 7 - "Units & Display Options"
Cohesion: 0.09
Nodes (28): DEFAULTS, DISPLAY, DISPLAY_DEFAULTS, DISPLAY_OPTIONS, displayListeners, formatGravity(), formatHorizon(), formatLuminosity() (+20 more)

### Community 8 - "Star Field Tints"
Cohesion: 0.12
Nodes (23): ARM_INNER_EDGE, ARM_OUTER_EDGE, CIRRUS_BLUE, CIRRUS_VIOLET, HALO_TINT, HAZE_ALPHA, INTER_ARM_TINT, STAR_ALPHA (+15 more)

### Community 9 - "Backdrop & Arms"
Cohesion: 0.16
Nodes (19): BACKDROP_FRAGMENT, BACKDROP_MATRIX, BACKDROP_VERTEX, EMPTY_DUST, ARMS, BACKDROP, BAR_ANGLE, GALAXY_TINT (+11 more)

### Community 10 - "Dust & Extinction"
Cohesion: 0.14
Nodes (15): ARM_K, DUST_COLOR, DUST_COLOR_GLSL, SUN, diskTransmission(), DUST, DUST_SAMPLE, DUST_SEGMENT (+7 more)

### Community 11 - "Map Overlays"
Cohesion: 0.13
Nodes (18): buildBearings(), buildDistanceRings(), buildSectors(), DIRECTION, DISTANCE_RING_COUNT, lineMaterial(), ringStep(), SECTOR (+10 more)

### Community 12 - "Hero Drawings"
Cohesion: 0.16
Nodes (9): ART_RAMP, artColor(), Hero, PHOTO_KINDS, PHOTO_LOADER, QUAD, starScale(), UP (+1 more)

### Community 13 - "Header Panels"
Cohesion: 0.18
Nodes (3): CombinedHeaderPanel, HeaderTextPanel, EventHandlers

### Community 14 - "Style Helpers"
Cohesion: 0.11
Nodes (6): Style, Box, Image, Misc, Tables, Video

### Community 15 - "Slider & Media Panels"
Cohesion: 0.17
Nodes (6): BasePanel, PanelSlider, SimpleImagePanel, SimpleMusicSlider, SimpleTable, SimpleVideoPanel

### Community 17 - "System Page Scripts"
Cohesion: 0.27
Nodes (12): closeSidepanel(), closeSystempanel(), hideAllObjects(), movePanel(), objClicked(), onHoverEnterAddClass(), onHoverLeaveRemoveClass(), onHoverSidepanelTitle() (+4 more)

### Community 18 - "Labels & Markers"
Cohesion: 0.20
Nodes (4): Label declutter, fading and LABEL_SPOTS sticks, LABEL_REACH, LABEL_SPOTS, Marker

### Community 19 - "Camera, Motion & Quality"
Cohesion: 0.18
Nodes (9): Camera controls (pan/orbit mapping, PIVOT, VIEW_SHIFT, solved START shots), Quality tiers (lite, full, extreme), Glass and glow depth: single panel surface, no drop shadows, Motion tokens and rules (nothing moves on its own, reduced motion), Travelling edge (conic gradient border on masked ::after), GalaxyControls, angle dial, controls legend and UI toggle, GALAXY_DOCK (intro + Star systems / Objects / Nebulae catalogue panels), GALAXY_SETTINGS dialog (units, map, detail) (+1 more)

### Community 20 - "DB Panel Builders"
Cohesion: 0.27
Nodes (6): get_sql_object(), get_sql_panel(), get_sql_system(), CombinedSimplePanel, SimpleTextPanel, TopHeaderTextPanel

### Community 22 - "From Earth Layer"
Cohesion: 0.22
Nodes (9): ARECIBO, ARECIBO_LY, buildHistory(), circle(), HISTORY_RINGS, NOW, RADIO_BUBBLE_LY, updateHistory() (+1 more)

### Community 23 - "Catalogue Panels"
Cohesion: 0.36
Nodes (3): Catalogue, ensureOneOpen(), OPEN_GROUP

### Community 24 - "Project Docs"
Cohesion: 0.25
Nodes (6): AGENTS.md (agent guide), graphify knowledge-graph usage rules, DESIGN.md (visual system), Checklist for any visual change, README.md (outdated project overview), Universe page as SwiperJS card deck (legacy)

### Community 25 - "Project Concept & Pillars"
Cohesion: 0.29
Nodes (7): HTML-string generating Types (SystemType, ObjectType, PanelType, StyleType), Known system-page bugs (Windows-only path, global slideIndex, h3/h2 mismatch), System pages (orrery + info frames), Universe Library (educational Django site), Star system page (three-panel view: navigation, information, visual), Python dependencies (Django 5.2.19, django-compressor, django-libsass, django-sass-processor, python-decouple), System.html (system page template, pre-rendered |safe blocks)

### Community 27 - "Galaxy Page Architecture"
Cohesion: 0.29
Nodes (6): design/check_galaxy.py page-data check, Galaxy ES modules (acyclic import order, no build step), Galaxy view (interactive 3D Milky Way at /), PUBLIC_SITE setting (hides fair-use images), Versioned static URLs (vstatic, galaxy_importmap, galaxy_preloads), Solar.html (Sol 3D solar-neighbourhood page, Solar.js)

### Community 28 - "Map Layers & Accessibility"
Cohesion: 0.29
Nodes (5): Fiction layer (dashed, violet, italic), From Earth layer (light-time rings, radio bubble, Arecibo message), Layer toggles (arms, deepsky, systems, objects, sectors, bearings, rings, earth, fiction), Marker shape language (ring, hollow ring, diamond, dashed fiction), GalaxyLayers toggle row with LayerTip tooltips

### Community 29 - "Colour & Logo Design"
Cohesion: 0.29
Nodes (6): Four brand hues (Starlight Blue, Sunglow Amber, Nebula Violet, Hydrogen Rose) + Space, Colour roles (primary/secondary/tertiary/accent, on-colours, glass), Map colours encoding physics/category (nebula, planetary teal, clusters), OKLCH colour ramps from design/palette.py, Universe Library logo (two-armed spiral with Sun sparkle), GALAXY_LOADER with inline logo spiral SVG

### Community 30 - "Content Database"
Cohesion: 0.33
Nodes (5): System-page content model (systems, objects, panels, value_row), Galaxy map DB tables (galaxy_placement, deep_sky, planetary_systems, fiction_places, spacecraft, stellar_objects, territories), Panel types table (SimpleMusicSlider ... SimpleTable), URL routing registered from DB at import time, GALAXY_DATA json_script

### Community 31 - "Open Place & Imagery"
Cohesion: 0.33
Nodes (4): Dead hotlinked images on Solar and Alpha Centauri, Open place drawn as hero object with leader and detail panel, Posed still-picture camera for open places (compose, returnView), GALAXY_DETAIL panel and GALAXY_LEADER SVG

### Community 32 - "Tokens & Typography"
Cohesion: 0.33
Nodes (5): Token adoption backlog (literal colours, font sizes, JS colours, system pages), LiftKit golden-ratio scale (wholestep 1.618, size tokens), Tokens.css (--ul-* design tokens), Typography (Bahnschrift UI face, LiftKit type ratios), Font and inspiration credits (Ostrovsky, Earthorbiter, Vanadine, Alienleague, CodePens)

### Community 35 - "GPU Upload & Culling"
Cohesion: 0.50
Nodes (3): buildBackdropVolume(), chunkGeometry(), releaseAfterUpload()

### Community 37 - "Backdrop & Scene Conventions"
Cohesion: 0.67
Nodes (3): Backdrop slice stack (R. Hurt artwork), Scene conventions (1 unit = 1,000 ly, 12-degree arm pitch, BAR_ANGLE), Star field sampled from backdrop brightness CDF

## Knowledge Gaps
- **17 isolated node(s):** `Empty shell systems (Polaris, Sirius, Mira, Barnard's Star)`, `URL routing registered from DB at import time`, `Panel types table (SimpleMusicSlider ... SimpleTable)`, `Posed still-picture camera for open places (compose, returnView)`, `Label declutter, fading and LABEL_SPOTS sticks` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 220 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GalaxyView` connect `Galaxy View Core` to `Galaxy Config Tunables`, `GPU Upload & Culling`, `Module Entry Point`, `Landmarks & Structures`, `Galaxy Page Architecture`, `Content Database`?**
  _High betweenness centrality (0.478) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `Style` (e.g. with `ObjectClass` and `CombinedHeaderPanel`) actually correct?**
  _`Style` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Empty shell systems (Polaris, Sirius, Mira, Barnard's Star)`, `URL routing registered from DB at import time`, `Panel types table (SimpleMusicSlider ... SimpleTable)` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Galaxy View Core` be split into smaller, more focused modules?**
  _Cohesion score 0.0715962441314554 - nodes in this community are weakly interconnected._
- **Why does `GALAXY_DATA json_script` connect `Content Database` to `Galaxy View Core`, `Camera, Motion & Quality`?**
  _High betweenness centrality (0.455) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `EventHandlers` (e.g. with `ObjectClass` and `CombinedHeaderPanel`) actually correct?**
  _`EventHandlers` has 11 INFERRED edges - model-reasoned connections that need verification._
- **Should `Django Models & Views` be split into smaller, more focused modules?**
  _Cohesion score 0.05501165501165501 - nodes in this community are weakly interconnected._