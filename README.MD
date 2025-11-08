# R3FLabs

## Project Structure

```
ar-wall-changer/
├── packages/
│   ├── ar-app/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── ARScene.tsx
│   │   │   │   ├── ColorPicker.tsx
│   │   │   │   ├── WallPlane.tsx
│   │   │   │   └── UI/
│   │   │   ├── hooks/
│   │   │   │   ├── useARSession.ts
│   │   │   │   └── useWallDetection.ts
│   │   │   ├── store/
│   │   │   │   └── colorStore.ts
│   │   │   ├── utils/
│   │   │   │   └── arHelpers.ts
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── public/
│   │   │   └── targets.mind (AR marker file)
│   │   └── package.json
│   └── shared/
│       └── (shared utilities if needed)
└── pnpm-workspace.yaml
```
