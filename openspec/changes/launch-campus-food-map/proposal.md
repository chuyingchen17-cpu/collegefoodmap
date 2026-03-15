# Proposal: Launch Campus Food Map

## Summary

Build a web application named "Campus Food Map" for a university alliance with 3-5 campuses. The product helps students quickly discover nearby restaurants, compare options, and decide where to eat based on distance, price, mood, popularity, and time constraints.

## Problem

Students around university towns face a repeated decision problem:

- food information is scattered across maps, review platforms, and social posts
- generic recommendation apps do not optimize for student budgets and campus walking radius
- students often decide under time pressure between classes, at night, or in groups
- many nearby merchants have low digital visibility despite serving the real campus population

## Goals

- Aggregate local food choices into one student-friendly map experience
- Reduce "what should we eat" decision time to under 30 seconds for common scenarios
- Highlight campus-specific browsing such as "near north gate" or "best under 25 RMB"
- Present a visually memorable product that stands out in demos and project reviews

## Non-Goals

- Real-time delivery ordering
- Full merchant onboarding system
- Large-scale social network features
- Formal payment integration

## Target Users

- undergraduate and graduate students
- exchange students unfamiliar with the area
- student groups deciding together
- campus visitors looking for reliable nearby food

## Core Experience

Users open the site, choose a campus or alliance-wide view, see nearby restaurants on a map, and filter by cuisine, budget, walking time, atmosphere, and dining scenario. Each restaurant card shows the key facts needed for a quick decision.

## Standout Innovations

### 1. Decision Mode

Instead of only browsing a list, users can answer a lightweight prompt such as:

- "I have 30 RMB and 40 minutes"
- "Late-night food after self-study"
- "Need a place for 4 friends near campus south gate"

The system returns a ranked short list with reasons.

### 2. Food Mood Lens

Users can explore restaurants by emotional or situational tags:

- comfort meal
- spicy stress relief
- date-friendly
- solo recharge
- group gathering
- quick between classes

This creates a differentiated layer beyond standard cuisine filters.

### 3. Campus Heat Timeline

The map visualizes recommended visit windows:

- breakfast rush
- lunch peak
- dinner peak
- late-night active

This makes the product feel dynamic even without full live data.

### 4. Budget Path

Students can set a budget and see what is realistically reachable within walking distance from a selected campus gate or dorm area. This combines distance and affordability in one view.

## Success Metrics

- user can find suitable food with 3 or fewer interactions from the homepage
- first-screen content makes the unique student focus obvious
- each campus has enough seeded restaurant data to make the map useful
- demo audience can identify at least 2 clearly differentiated innovations from ordinary food apps

## Risks

- insufficient initial merchant data can weaken the browsing experience
- overdesigning recommendation logic may slow delivery
- map-heavy UI can feel cluttered on mobile if layering is not managed carefully

## Mitigation

- seed a curated dataset for 30-80 restaurants across campuses
- keep recommendation logic heuristic-based for v1
- use a mobile-first split between map focus and card focus
