# Design: Launch Campus Food Map

## Product Direction

The app should feel like a campus-native guide rather than a generic food directory. The visual language should be energetic, editorial, and youthful, using campus zoning, bold typography, and map overlays to create a sense of discovery.

## Information Architecture

### Main Views

1. Landing page
2. Map explorer
3. Restaurant detail view
4. Decision mode panel
5. Favorites / saved picks

### Main Navigation

- Home
- Explore Map
- Decision Mode
- Hot Right Now
- Favorites

## User Flows

### Flow A: Fast solo decision

1. User opens homepage.
2. User selects campus.
3. User chooses a preset such as "quick lunch" or "late-night snack".
4. App highlights the best nearby choices on the map and in cards.
5. User opens a restaurant detail card with route, price, and tags.

### Flow B: Group dining decision

1. User opens Decision Mode.
2. User sets group size, budget, and walking tolerance.
3. App returns a ranked set of places suitable for groups.
4. User shares or saves the shortlist.

### Flow C: Exploratory browsing

1. User enters map explorer.
2. User toggles mood tags and heat timeline.
3. App re-ranks visible restaurants and updates highlighted clusters.

## UX Principles

- Prioritize fast decision-making over deep review reading
- Keep map and list synchronized at all times
- Make budget and walking time visible without opening details
- Use scenario-based language instead of platform-style jargon
- Preserve delight through dynamic map overlays and campus-specific content

## Data Model

### Campus

- id
- name
- shortName
- locationCenter
- gates or landmark points
- themeColor

### Restaurant

- id
- name
- campusId
- latitude
- longitude
- address
- cuisines
- averagePrice
- rating
- tags
- moodTags
- openHours
- peakWindows
- bestFor
- image
- shortDescription

### User Preference Session

- selectedCampus
- budget
- walkingMinutes
- groupSize
- scenario
- mood
- savedRestaurants

## Recommendation Logic

V1 should use transparent heuristics instead of opaque AI scoring.

Example weighted factors:

- budget fit: 30%
- walking distance fit: 25%
- scenario and mood match: 20%
- popularity or rating: 15%
- current time relevance: 10%

The app should explain recommendation results in plain language such as:

- "Within 8 minutes from East Gate"
- "Most suitable under 25 RMB"
- "Good for 4-person dinner"
- "Popular during late-night hours"

## Visual Design Direction

### Tone

- bold
- playful
- map-editorial
- student-centric

### UI Ideas

- campus zones rendered as soft color fields behind the map
- restaurant cards styled like collectible food badges
- timeline strip for breakfast/lunch/dinner/late-night
- "decision chips" with natural language presets
- animated route pulse from campus gate to restaurant

### Anti-Patterns

- generic admin-dashboard look
- plain marker-only map with no contextual overlays
- overly dense filtering panels on small screens

## Technical Approach

### Frontend

- React or Next.js for fast component development
- responsive map UI with a browser-friendly map library such as Leaflet or Mapbox GL JS
- component-driven architecture for cards, filters, overlays, and decision panel

### Data

- local seed dataset in JSON for v1
- optional later migration to hosted database
- static image assets and curated labels

### State

- client-side state for filters, map focus, and saved places
- optional local storage for favorites and recent campus choices

## MVP Scope

### Must Have

- multi-campus selector
- map + list synchronized browsing
- cuisine, budget, and distance filtering
- restaurant detail cards
- scenario-based quick recommendation presets
- mobile-responsive layout

### Should Have

- mood tags
- heat timeline
- favorites

### Nice to Have

- shareable shortlist link
- compare mode for 2-3 restaurants
- crowd-sourced student notes

## Demo Strategy

For presentation, the first 60 seconds should clearly demonstrate:

1. multi-campus browsing
2. decision mode solving a real student dilemma
3. a visually distinctive map layer or timeline interaction

This sequence makes the product differentiation obvious even with seed data.
