# Project Unheard submission drafts

AI for Bharat · Web2 · Governance & Public Services

Baseline: `feat/live-relay` at `994dafa`. The demo below uses a fictional support-centre visit. The event’s official Agent Card format and judging rubric still need to be checked against the submission portal.

Prototype check on 7 December: the shared live-relay branch still uses simulated camera recognition and passes messages through unchanged. The separate `feat/isl-camera` branch builds and adds MediaPipe hand tracking and an open-hand versus fist practice classifier. The practice prediction does not open a visitor draft. The shared repository did not show a translation branch or pull request.

## Pitch deck draft

| Slide | On-slide copy | Visual or speaker cue |
| --- | --- | --- |
| 1. Project Unheard | An accessible way to ask for help at a support centre. | Show the visitor and support-worker screens side by side. |
| 2. The first request can be the hardest | A Deaf visitor wants to speak privately. The worker may not know Indian Sign Language, and an interpreter may be unavailable. | Show the fictional scenario and its first communication barrier. |
| 3. The visitor decides what to share | Choose a quick message or type. Review and edit it. Send when ready. Read the worker’s reply. | Show the editable draft immediately before Send, then the live worker thread. |
| 4. What the prototype does today | Live two-way relay. English and Hindi visitor interface. Text and visual prompts. A simulated camera fallback. | Run the private-conversation request, then show the fallback to text or prompts. |
| 5. Where AI fits | In progress: English ↔ Hindi message translation and an experiment with a small set of reviewed individual ISL signs. | Explain original-text recovery, editable sign suggestions, and the option to ask for human help. |
| 6. What we are testing | Can a visitor send only what they intend, understand a reply, and continue when the camera is uncertain? | Show verified demo checks and mark language feedback and ISL review as pending until recorded. |

## Agent Card draft

| Field | Draft |
| --- | --- |
| Name and purpose | Project Unheard helps a visitor and a support worker exchange messages during a fictional support-centre visit. |
| Intended users | Visitors who face communication barriers, with a Deaf visitor as the first prototype journey, and support workers responding at a separate desk. |
| Inputs and outputs | Live baseline accepts typed text and preset visual prompts, then delivers confirmed text to the worker and returns the worker’s typed reply. Visitor controls and prompts are available in English and Hindi. |
| AI scope | Bidirectional message translation and a limited ISL experiment are planned integrations. Translation provider, supported signs, review outcomes and model evaluation are pending. Reviewed ISL response videos are optional future work. |
| User confirmation | Selecting a prompt opens an editable visitor draft. The draft reaches the desk only after Send. A recognized sign should follow that same review path once integrated. |
| Uncertainty and human assistance | The camera simulation says it could not recognize the sign and offers visual prompts or text. A visitor can choose an interpreter-request prompt; this sends a request to the worker. Translation failure should keep the original text visible and label the failure. |
| Session data | The current relay holds confirmed messages in server memory by session code. “Start fresh” requests a session reset. This is a local demo for fictional messages. Participant authentication, production data handling and saved-summary consent are outside the demonstrated flow. |
| Limitations | The current camera is simulated. The live relay passes original text through. The ISL experiment will support only the individual signs the team can implement and review. Qualified interpreters remain essential for open-ended signing. |
| Evidence to attach | Baseline smoke checks, reviewed English/Hindi wording, reviewed sign inventory and post-integration acceptance checks. Record dates, reviewer roles, adjustments and unresolved items. |

## Demo script

Allow roughly 90 seconds. Start the relay and app in separate terminals using `npm run relay` and `npm run dev`. Open `/?session=demo-private` and `/worker?session=demo-private` on the same app origin and confirm the same session badge is visible. Use fictional text.

| Time | On screen | Narration |
| --- | --- | --- |
| 0:00–0:12 | Show the visitor screen and the worker desk. | “A Deaf visitor at a support centre wants to ask to speak with a worker without her companion present.” |
| 0:12–0:35 | Select **I’d like to speak with you alone**. On **Review your message**, edit the draft to “I’d like to speak with you in private.” Show the empty worker thread, then select **Send message**. | “She can choose a visual prompt and change the wording. The worker sees it only when she presses Send.” |
| 0:35–0:55 | On the worker desk, enter “Of course. Can we talk in a separate room?” and select **Send reply**. Show the reply arriving on the visitor’s screen. | “The worker can reply directly, and the visitor can decide what she wants to say next.” |
| 0:55–1:18 | On the visitor screen, select **Sign camera · Demo**, then **Run camera demo**. Show the uncertainty message. Choose **Choose visual prompts** and return to the prompt cards. | “This simulates an uncertain sign result. Nothing is shared, and the visitor can continue with a visual prompt or text.” |
| 1:18–1:30 | Return to both screens. | “The next integration is a Hindi–English exchange and a small set of reviewed ISL signs that open as editable drafts.” |

Once the Hindi round trip passes, run scene one in Hindi with the wording below and retain English on the worker desk. When actual recognition is integrated, replace the simulated scene only if the reviewed-sign and uncertain-result paths both pass in rehearsal.

## English and Hindi wording review

The Hindi wording is a draft for fluent-speaker review. The shipped Hindi private prompt currently reads “मैं आपसे अकेले बात करना चाहता/चाहती हूँ”. The proposed draft avoids a gendered form. Use the existing wording in the UI where applicable and enter the draft text for the translation fixture.

| Placement | English | Hindi draft |
| --- | --- | --- |
| Visitor’s private request | I’d like to speak with you in private. | मुझे आपसे अकेले में बात करनी है। |
| Worker’s reply | Of course. Can we talk in a separate room? | ज़रूर। क्या हम किसी अलग कमरे में बात करें? |
| Camera fallback | We couldn’t recognize that sign. Nothing was sent. | हम उस संकेत को पहचान नहीं सके। कुछ भी भेजा नहीं गया। |
| Quick-message option on camera fallback | Choose a quick message | त्वरित संदेश चुनें |

“त्वरित संदेश चुनें” is proposed to match the current Hindi **त्वरित संदेश** entry point. Ask reviewers whether **त्वरित संदेश** or a plainer label is easier to understand. Ask a Deaf reviewer where they expect the private request to appear, what they would want visible with someone nearby, and whether either fallback is easy to find. Record feedback with permission and use the fictional journey for the walkthrough.

For sign review, ask Sakshi for each candidate’s intended meaning, an example or capture, and known limitations. Ask a fluent ISL user or qualified interpreter to check the intended meaning, natural form, and visually similar signs. Record which candidates can be demonstrated, who reviewed them by role, any limits on recording or reuse, and what remains pending. Keep reviewer videos out of the repository unless the team has explicit permission to share them there.

## Baseline verification

The production build passed. In a local two-tab Chromium run at the baseline commit, the worker received the edited English request only after Send and the visitor received the typed reply. The same run checked that the Hindi interface accepted a Hindi request and that the Hindi request and English reply crossed unchanged. Simulated camera uncertainty sent no message and exposed both fallback paths. A separate standalone mock run confirmed that a first-send failure preserved the edited draft and that retry succeeded. Live retry deduplication, actual recognition, and translated display remain rehearsal checks.

## Integration acceptance checks

| Owner | Check | Pass condition |
| --- | --- | --- |
| Amulya | Hindi request → English worker view → English reply → Hindi visitor view | Both meanings survive translation. The original is available on each side. A simulated translation failure shows the original and a clear status. |
| Sakshi | Reviewed sign, uncertain result, and camera unavailable | A supported suggestion opens an editable draft. Uncertainty or unavailable camera leaves text and quick messages accessible. Neither path sends a message without confirmation. |
| Shaurya and Aanya | Final two-tab rehearsal, including retry | Only confirmed text appears on the worker screen. The Hindi reply and original-text failure behavior match the test fixture. Camera fallback leaves the thread unchanged. A retry does not create a second copy. |
| Aanya | Submission review | Capture the approved wording, reviewed signs, test evidence, and official rubric or Agent Card fields before recording and submitting. |

## Aanya’s rehearsal and review checklist

- [ ] **Wording.** Give the two lines in the wording table to a fluent Hindi speaker. Record approved wording or suggested edits. Ask whether the private request feels appropriate if someone is standing nearby.
- [ ] **Sign review.** Get the label, intended meaning, and branch from Sakshi. Have a fluent ISL user or qualified interpreter check each candidate. Record which signs can be demonstrated, and keep any recordings private unless the reviewer agrees to share them.
- [ ] **Dry run with Shaurya.** Play the visitor while Shaurya plays the worker. Follow the 90-second script in English. Show the draft before Send, the reply, and the simulated camera fallback. Keep this recording option ready.
- [ ] **Retest after integration.** Use Amulya’s branch or PR to check the Hindi request and reply, then force a translation failure and check that the original is visible. Test a reviewed sign as an editable draft and verify that uncertainty returns to text or quick messages. Record results before including either integration in the pitch.
- [ ] **Final submission.** Compare the Agent Card and deck with the official event template, confirm recording length, and add only outcomes the team can demonstrate.

| Review or test | Result | Evidence to record |
| --- | --- | --- |
| Hindi wording | Pending reviewer feedback | Date and final approved lines |
| ISL shortlist | Pending candidate list and review | Date, approved label and meaning, and recording permissions |
| English exchange and simulated fallback | Passed local smoke checks; team rehearsal pending | Baseline commit and rehearsal date |
| Hindi translation and original-text fallback | Pending integration | Branch or PR and pass/fail for each direction and failure |
| Recognized sign to editable draft | Pending integration | Reviewed sign, branch or PR, and pass/fail |
