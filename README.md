# Project Unheard (`code-relay-ai-for-bharat`)

Mobile-first visitor communication web app for Deaf visitors at a support centre, built with React, TypeScript, and Vite.

## Implemented Visitor Flow (`feat/visitor-flow`)

1. **English / Hindi switching**: Instant interface toggle between English (`en`) and Hindi (`hi`).
2. **Direct opening choices**: Immediate top-level access to **Quick messages**, **Type a message**, and **Sign camera · Demo**, featuring the private-conversation and interpreter cards plus a compact **More messages** section.
3. **Editable review screen**: Single draft status (`Draft — not sent yet`), editable text field, and explicit **Send message** confirmation.
4. **In-memory message exchange**: Outgoing visitor messages alongside short, natural support-worker replies marked with a single **Demo reply** label.
5. **Sign camera demo**: Demonstrates an uncertain recognition state (*"We couldn’t recognize that sign. Nothing was sent."*) with direct fallback buttons for visual prompts and typing.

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
