# Implementation Plan - Minimalist Fitness & Habit App

Create a modern, dark-themed mobile-responsive web application inspired by 'Arise'. The app features a high-energy AI coach, habit tracking, fitness management, and daily progress visualization.

## Scope Summary
- **Visuals:** Dark mode (black/deep gray) with neon green (#CCFF00) and blue accents. Minimalist, high-contrast UI.
- **Dashboard:** Circular progress ring, interactive water tracker, and streak counter.
- **Fitness:** Exercise/workout planner (sets, reps) with a countdown timer.
- **Habits & Journaling:** Daily checklist and a gratitude journal (3-item entry).
- **AI Coach:** Interactive chat interface with high-energy personality for motivation and workout suggestions.

## Non-Goals
- Persistent backend (No Supabase/Database). Data persists in `localStorage` only.
- Real-time multiplayer or social features.
- Actual workout video content or streaming.

## Assumptions
- The "mobile application" is a mobile-responsive React web app.
- AI logic will be simulated using a sophisticated local response system or a mock LLM interface to ensure immediate functionality without external API keys (unless provided).
- UI components will use the existing Shadcn collection in `src/components/ui`.

## Affected Areas
- **Frontend Components:** New screens for Dashboard, Fitness, Habit Hub, and AI Coach.
- **State Management:** Local React state and `localStorage` for persisting progress, water intake, streaks, and journal entries.
- **Styling:** Custom Tailwind/CSS configuration for neon accents and dark theme.

## Ordered Phases

### Phase 1: Foundation & Theme Setup
- Configure global CSS for the "Arise" aesthetic (dark background, neon accents).
- Setup Layout with bottom navigation bar (4 tabs).
- **Owner:** `frontend_engineer`

### Phase 2: Dashboard (Daily Progress)
- Implement `Dashboard` component.
- SVG-based circular progress ring (animated).
- Water intake tracker (grid of icons, tap to increment).
- Streak logic (based on local storage timestamps).
- **Owner:** `frontend_engineer`

### Phase 3: Fitness & Workout Tracker
- Implement `WorkoutTracker` component.
- CRUD for exercises (Name, Sets, Reps).
- Built-in `CountdownTimer` component for rest periods.
- **Owner:** `frontend_engineer`

### Phase 4: Habit Hub & Gratitude Journal
- Implement `HabitHub` component.
- Checklist for habits (Study, Meditation, Reading).
- `GratitudeJournal` sub-section with 3 text inputs and "Log" history.
- **Owner:** `frontend_engineer`

### Phase 5: AI Personal Coach (Chatbot)
- Implement `AICoach` chat interface.
- Local "AI" engine with predefined high-energy responses and dynamic routine generation logic.
- **Owner:** `frontend_engineer`

### Phase 6: Refinement & Data Persistence
- Connect all components to `localStorage` for a "real app" feel.
- Polish animations and transitions.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application structure, theme, and all functional screens.
2. quick_fix_engineer — Polish UI, fix any layout bugs, and ensure seamless local storage persistence.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4, 5
- **Scope:** 
    - Setup `src/App.tsx` with a bottom tab navigation system (Dashboard, Fitness, Habits, Coach).
    - Style the app with `bg-black`, `text-white`, and neon accents (`#CCFF00` green, `#00F0FF` blue).
    - Create `Dashboard` with a circular progress bar and water tracker.
    - Create `WorkoutTracker` with exercise list and a rest timer.
    - Create `HabitHub` with a checklist and a 3-field Gratitude Journal.
    - Create `AICoach` chat UI with a high-energy personality response system.
- **Files:** `src/App.tsx`, `src/index.css`, `src/components/` (new files)
- **Acceptance criteria:** All 4 tabs are navigable. Progress ring updates when tasks are checked. Water tracker increments on click. Timer works. Chat produces high-energy motivational text.

### 2. quick_fix_engineer
- **Phases:** 6
- **Scope:** 
    - Ensure all state (water, habits, workouts) persists in `localStorage`.
    - Fix any CSS overflow issues on small mobile screens.
    - Add subtle transitions between tabs.
- **Files:** `src/App.tsx`, `src/components/...`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** Refreshing the page does not lose the day's progress. UI looks perfect on mobile view.
