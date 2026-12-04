# Project Unheard (`code-relay-ai-for-bharat`)

Mobile-first visitor communication web app for Deaf visitors at a support centre, built with React, TypeScript, and Vite.

## Implemented Visitor Flow (`feat/visitor-flow`)

1. **English / Hindi switching**: Instant interface toggle between English (`en`) and Hindi (`hi`).
2. **Visual prompt cards & custom typing**: Large illustrated cards (including *"I’d like to speak with you alone"* and *"I need an interpreter."*) alongside a custom text composer.
3. **Editable review screen**: Every prompt, typed message, or camera draft opens in an editable review view; nothing is sent until the visitor presses **Send message**.
4. **In-memory message exchange**: Displays outgoing visitor messages alongside clearly labeled simulated support-worker replies.
5. **Sign camera demo**: Demonstrates an uncertain low-confidence recognition result that never auto-sends and lets the visitor edit the tentative draft, type their own message, or switch to visual prompts.

## Teammate Integration Points

- **Message relay (`src/types/communication.ts` -> `SupportRelayAdapter`)**: Replace `src/services/mockRelayService.ts` with a real staff-desk API or WebSocket client and pass it to `<App relayAdapter={...} />`.
- **Sign recognition camera (`src/types/communication.ts` -> `SignCameraAdapter`)**: Replace `src/services/mockSignCameraService.ts` with live ISL / MediaPipe inference and pass it to `<App cameraAdapter={...} />`.

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```
