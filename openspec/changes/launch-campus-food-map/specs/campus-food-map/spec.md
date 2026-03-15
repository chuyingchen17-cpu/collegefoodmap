# Spec Delta: Campus Food Map

## ADDED Requirements

### Requirement: Multi-Campus Discovery

The system SHALL allow users to browse restaurants across 3-5 universities within one alliance experience.

#### Scenario: Select a campus

- WHEN the user opens the app
- THEN the system SHALL provide a campus selector
- AND the selector SHALL support switching between individual campuses and an alliance-wide view

#### Scenario: Focus restaurants by campus

- WHEN the user selects a specific campus
- THEN the map and restaurant list SHALL prioritize restaurants associated with that campus

### Requirement: Map-Based Restaurant Exploration

The system SHALL provide a synchronized map and list for discovering restaurants.

#### Scenario: Browse restaurants on the map

- WHEN restaurant data is available
- THEN the system SHALL render map markers for restaurants
- AND the system SHALL render matching restaurant cards in a list or bottom sheet

#### Scenario: Keep map and list synchronized

- WHEN the user selects a marker or a restaurant card
- THEN the system SHALL highlight the same restaurant in both views

### Requirement: Student-Focused Filters

The system SHALL support filters aligned with student decision-making.

#### Scenario: Filter by budget and distance

- WHEN the user applies budget or walking-distance filters
- THEN the system SHALL update both the map and restaurant list to reflect matching results only

#### Scenario: Filter by situation

- WHEN the user applies cuisine, open-time, scenario, or mood filters
- THEN the system SHALL re-rank or narrow visible restaurants based on the selected conditions

### Requirement: Decision Mode

The system SHALL offer a guided decision experience for common student dining situations.

#### Scenario: Use quick presets

- WHEN the user selects a preset such as quick lunch, group dinner, or late-night snack
- THEN the system SHALL return a ranked shortlist of suitable restaurants
- AND the system SHALL explain why those restaurants were chosen

#### Scenario: Use custom decision inputs

- WHEN the user provides budget, walking time, and group size
- THEN the system SHALL rank restaurants using transparent heuristic rules

### Requirement: Distinctive Insight Layers

The system SHALL include at least two differentiated insight layers beyond standard food-map filters.

#### Scenario: Explore by food mood

- WHEN the user activates a mood tag
- THEN the system SHALL highlight restaurants associated with that mood

#### Scenario: Explore by time window

- WHEN the user activates the campus heat timeline
- THEN the system SHALL visualize restaurants suited to the selected meal period or peak window

### Requirement: Restaurant Detail Clarity

The system SHALL provide enough structured information for a fast decision without leaving the app.

#### Scenario: Open restaurant details

- WHEN the user opens a restaurant detail view
- THEN the system SHALL show name, cuisine, average price, distance or walking estimate, relevant tags, and a short description

#### Scenario: Explain recommendations

- WHEN a restaurant is presented in a ranked recommendation result
- THEN the system SHALL display at least one human-readable explanation for the ranking

### Requirement: Mobile-First Usability

The system SHALL remain usable on mobile devices, where many students will access it.

#### Scenario: Browse on a small screen

- WHEN the viewport width is reduced to a typical mobile size
- THEN the system SHALL preserve access to map browsing, filters, and restaurant cards without horizontal scrolling

#### Scenario: Handle empty results

- WHEN filters result in zero matches
- THEN the system SHALL provide a recovery path such as clearing filters or broadening constraints
