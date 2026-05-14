# expo-genealogy-tree

Expo / React Native family tree / genealogy POC. Cross-platform sibling to `flutter-genealogy-tree`. Same goal: manage a family tree, track lineage, import data from CSV / XLS / GEDCOM, share with relatives.

## Features

- Family tree visualisation - zoomable, multi-generation
- Person profiles with relationships (parent / spouse / child / sibling)
- Import:
  - CSV with custom column mapping
  - XLS / XLSX via `xlsx`
  - GEDCOM 5.5.1 (Ancestry / MyHeritage / FamilySearch standard)
- Export to CSV + GEDCOM
- Share-with-relatives invites (read-only, Supabase RLS)
- Offline-first via AsyncStorage / WatermelonDB-ready

## Architecture

```
src/
  importers/
    csv-importer.ts        # column mapping + validation
    xls-importer.ts        # xlsx -> rows -> csv importer
    gedcom-parser.ts       # GEDCOM 5.5.1 parser
  tree/
    relationship-graph.ts  # parent/child/spouse graph
    tree-layout.ts         # generation-based layout
  store/
    tree-store.ts          # Zustand store
  screens/
    TreeScreen.tsx         # zoomable tree
    ImportScreen.tsx       # CSV/XLS/GEDCOM picker
    ShareScreen.tsx        # invite relatives
```

## Why GEDCOM matters

It is the standard interchange format for genealogy. Supporting it means users bring data in from Ancestry / MyHeritage / FamilySearch and can take it out again. CSV-only would be vendor-lock-in.

## Stack

- Expo SDK 51, React Native 0.74, TypeScript
- Zustand for state
- AsyncStorage for offline persistence
- `papaparse` for CSV
- `xlsx` for XLS / XLSX
- Custom GEDCOM parser
- `react-native-gesture-handler` + `react-native-reanimated` for pinch / pan
