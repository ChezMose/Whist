# Persistence

- All completed games are stored locally via **expo-sqlite**.
- In-progress game state is held in the Zustand store (`store/gameStore.ts`); it should survive app restarts (persist to AsyncStorage or SQLite).
- No remote sync — fully offline.
