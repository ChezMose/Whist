# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Whist** is a personal Android app (APK) for tracking scores of the card game Whist played IRL. Whist is a trick-taking card game. Built with React Native + TypeScript using the Expo managed workflow.

Core features:
- Point counting UI during a game session
- Local persistence of game history (results, scores, players)

## Tech Stack

- **React Native** 0.81 with **TypeScript**
- **Expo** managed workflow, SDK 54 (Expo CLI 54.0.25)
- **Node** 24.x
- **AsyncStorage** or **expo-sqlite** for local data persistence
- **GitHub Actions** to build and publish the APK (`.github/workflows/release.yml`, on `v*` tags)
- **@expo/ngrok** 4.1.3, required by `npx expo start --tunnel`

The app runs on a physical Android device through Expo Go (not an emulator), so Expo Go must be SDK 54 compatible.

## Commands

```bash
# Install dependencies
npm install

# Start the dev server (Expo Go or emulator)
npx expo start

# Start with a clear cache
npx expo start --clear

# Type checking
npx tsc --noEmit

# Lint
npx eslint . --ext .ts,.tsx
```

Release APKs are built by GitHub Actions when a `vX.Y.Z` tag is pushed; the `/release` command does that. See [specs/technical/command-lines.md](specs/technical/command-lines.md).

## Architecture

```
app/                  # Expo Router screens (file-based routing)
  (tabs)/             # Bottom-tab navigator
    index.tsx         # Active game / score counting screen
    history.tsx       # Past games list
  game/[id].tsx       # Detail view for a past game
components/           # Reusable UI pieces (ScoreBoard, PlayerRow, …)
store/                # State management (Zustand or React Context)
  gameStore.ts        # Current game state (players, scores, rounds)
storage/              # AsyncStorage / SQLite wrappers
  games.ts            # CRUD for persisted game records
types/                # Shared TypeScript types (Game, Player, Round, …)
```

### Data flow

1. The user starts a game (players, initial config) → written into `gameStore`.
2. Each round, points are entered in the scoring UI → store updates in memory.
3. On game end, the final record is serialised and persisted via `storage/games.ts`.
4. The history screen reads directly from storage.

### Local storage strategy

Use **expo-sqlite** (via `expo-sqlite/next` for the new async API) for structured game records — it handles queries and migrations more cleanly than AsyncStorage as data grows. AsyncStorage is fine for simple key/value preferences (theme, default player names).

## Memory

`.claude/memory/MEMORY.md` holds the rules for this project. Read that index at the start of a session, and a memory file when its line looks relevant to the task.

## Specifications

Specs are in the [specs/](specs/) folder. Read them before implementing any feature.

## User interaction triggers

- When the user says anything matching "release a new version" (or close variants like "new build", "new APK", "publish a new version", "I built a new version"), immediately invoke the `/release` skill without waiting for further instruction.
