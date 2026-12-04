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

## Local Development & Previewing States

```bash
npm install
npm run relay   # Starts the minimal in-memory live relay on http://127.0.0.1:8787
npm run dev     # Or npm run build && npm run preview (proxies /api to 127.0.0.1:8787)
```

### Live Two-Tab Session
With `npm run relay` and `npm run preview` (or `npm run dev`) running, open both tabs on the same session ID (e.g. `desk-1`):
- Visitor: `/?session=desk-1`
- Support Worker Desk: `/worker?session=desk-1`

### Standalone Mock Previews
Append `?relay=` to `/` (without `?session=`) to test mock send/reply failure states using `createMockRelayService`:

- Normal reply (default): `/`
- Immediate send failure (stays on Review with draft preserved): `/?relay=send-error`
- Immediate send failure once, then succeeds on retry: `/?relay=send-error-once`
- Failed reply after send starts (outgoing message stays visible, delivery unconfirmed): `/?relay=reply-error`
- First reply fails, second reply succeeds (for multi-message testing): `/?relay=reply-error-once`
- Slow reply (2.4s delay, for multi-message and session-reset testing): `/?relay=slow-reply`
