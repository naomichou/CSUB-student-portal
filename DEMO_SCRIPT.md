# CSUB Student Portal — IBM watsonx Orchestrate Demo Script
### Sofia Reyes · First-Generation Student · Political Science, Junior
---

## Overview

This demo walks through the **CSUB MyCSUB Student Portal** integrated with **IBM watsonx Orchestrate**. It highlights how Orchestrate is embedded directly inside the university's existing web experience — not a separate tool — and showcases its NLP/RAG capabilities, multi-department awareness, and real-time backend integrations.

**Demo persona:** Sofia Reyes (`sofia.reyes@csub.edu`), a junior Political Science student and first-generation college student at California State University, Bakersfield.

---

## Scene 1 — Login & Website Integration

**Page:** `index.html` (Sign In)

> **Talking Point:** Start by pointing out the login page itself.

- Navigate to the CSUB Student Portal login screen.
- Credentials are pre-filled: **`sofia.reyes@csub.edu`** / **`Runner123!`**
- Click **Sign In**.

> **Talking Point — Website Integration:**
> "Notice what happens the moment this page loads — before we even log in. The IBM watsonx Orchestrate chat widget appears in the bottom-right corner of the page. It's not a pop-up or a redirect to a separate help portal. Orchestrate is embedded directly into the university's existing website via a single JavaScript snippet (`chat.js`) that injects the `wxoLoader`. Every page — login, dashboard, registration, financial aid — has the assistant ready to help, in context, right where the student already is.
>
> This is the power of Orchestrate's **web chat embed**: zero-friction deployment onto any existing site."

---

## Scene 2 — Meet Sofia's Personalized Assistant

**Page:** `dashboard.html`

> **Talking Point — Personalization & NLP:**
> "Once Sofia logs in, she lands on her personalized dashboard. Her profile is pulled live from the CSUB backend — name, GPA (3.52), enrolled credits, courses for Fall 2026. The Orchestrate assistant in the corner knows exactly who she is. It isn't a generic chatbot — it's been configured with Sofia's student context: she's a first-generation student, a junior in Political Science, and she has specific academic calendar needs."

**Action:** Open the chat widget.

**Assistant greeting (scripted):**
> *"Hi Sofia! I'm your CSUB student assistant, here to help with registration, financial aid, academic dates, and more. What can I help you with today?"*

---

### 2a — Academic Calendar Awareness (NLP / RAG)

**Still on:** `dashboard.html`

**Demo Input (type into chat):**
> *"When does the Fall semester start?"*

**Expected Assistant Response:**
> *"The Fall 2026 semester at CSUB begins on **August 25, 2026**. Instruction begins that Monday, and the add/drop deadline is September 5th. Is there anything else about the academic calendar I can help with?"*

> **Talking Point — RAG:**
> "This is Orchestrate's **Retrieval-Augmented Generation** in action. The assistant didn't just answer from a static FAQ — it retrieved the current academic calendar from CSUB's knowledge base, grounded its answer in that real data, and returned a precise, contextual response. No hallucinations, no generic answers. This is NLP meeting live institutional data."

---

## Scene 3 — Course Registration

**Page:** Navigate to `register.html` via "Register for a Course" button on the dashboard.

> **Talking Point — Multi-Department Support:**
> "Sofia wants to add a course for Fall 2026. The registration page shows available courses pulled live from the CSUB course catalog API. This is Orchestrate's backend integration at work — the assistant and the portal are both connected to the same real-time data layer."

**Action:** Browse the available course cards. Select a course (e.g., **POLS 3350 — Constitutional Law**, or whatever is shown as available). Click the confirmation bar to register.

- The confirmation bar appears: `Selected: [Course Code] — [Course Title] · X units · Cost: $XXX`
- Click **Confirm Registration**.
- The page shows a success banner and auto-redirects to `dashboard.html` after 2 seconds.

**Back on Dashboard:**
- Point out the **"New" gold badge** on the newly added course row (highlighted in yellow).
- Point out the success banner: *"You have been successfully registered for [Course Name]."*

> **Talking Point:**
> "Sofia's course list has been updated in real time. The new course is flagged visually. This change is reflected across the entire portal — registration, financial aid, and escalation all share this state."

---

## Scene 4 — Ask Orchestrate About Updated Course Information

**Still on:** `dashboard.html`

**Demo Input (type into chat):**
> *"What courses am I registered for this semester?"*

**Expected Assistant Response:**
> *"You're currently enrolled in the following Fall 2026 courses, Sofia:*
> - *POLS 2000 — Introduction to Political Theory (3 units)*
> - *POLS 3100 — American Government & Politics (3 units)*
> - *ENGL 3010 — Writing in the Disciplines (3 units)*
> - *HIST 2020 — U.S. History Since 1865 (3 units)*
> - **[Newly added course] (3 units) — Just registered ✓**
>
> *That brings you to 15 units this semester. Would you like to check how this affects your financial aid?"*

> **Talking Point — Backend / Third-Party Integration:**
> "The assistant just read Sofia's live registration record from the CSUB student API — the same data powering the dashboard table. Orchestrate connects to backend systems and third-party data sources natively. The assistant isn't reading a cached snapshot; it's querying the live student record. That's the integration flexibility Orchestrate is built for."

---

## Scene 5 — Financial Aid Follow-Up

**Action:** Click the assistant's suggested follow-up, or navigate to `financial-aid.html`.

**Page:** `financial-aid.html`

> **Talking Point:**
> "Now let's follow that thread. Sofia just added a course — what does that mean for her bill?"

Point out the **added course notice banner** at the top of the page:
> *"Note: Your estimated cost includes [Course Name] ([X] units) recently added to your schedule."*

### 5a — Original vs. Updated Cost Breakdown

Point to the **Tuition Cost Breakdown** table:

| Item | Amount |
|---|---|
| Base Tuition (Flat Rate) | $3,587 |
| **[New Course] (3 units × $276)** | **$828** |
| **Total Estimated Cost** | **$4,415** |
| Total Aid Awarded | $8,200 |
| **Estimated Balance After Aid** | **-$3,785** |

> **Talking Point:**
> "The original tuition was flat-rate, covering Sofia's existing courses. The moment she registered for the new course, the financial aid page automatically recalculated — showing her the incremental cost of the added unit load and her new estimated total. Old cost: ~$3,587. New cost: ~$4,415. Orchestrate's backend integration surfaces this instantly without Sofia needing to call anyone."

**Demo Input (type into chat):**
> *"How much will my new course add to my total tuition?"*

**Expected Assistant Response:**
> *"Adding [Course Name] (3 units) increases your estimated semester cost by **$828** (3 units × $276/unit). Your updated estimated total is **$4,415**, which is still fully covered by your aid package — your estimated balance after aid is **-$3,785**. However, your disbursement status is currently pending review. Would you like me to help you connect with a Financial Aid Advisor?"*

---

### 5b — Aid Status Unavailable → Escalation to Phone

Point to the **"Financial Aid Status: Pending Review"** warning banner on the page:

> *"Your financial aid package is currently under review. Disbursement status is not available at this time. Please contact the Financial Aid office for assistance."*

**Demo Input (type into chat):**
> *"What's the status of my financial aid disbursement?"*

**Expected Assistant Response:**
> *"Sofia, I've checked your current aid package — you have Cal Grant B, Federal Pell Grant, and the CSUB First Gen Scholarship on file totaling $8,200. Unfortunately, your disbursement status is currently marked as **Pending Review** and I'm not able to retrieve a confirmed timeline from the system at this time.*
>
> *The best next step is to speak directly with a Financial Aid Advisor who can see the full review status in real time. I'll connect you now — your case has been pre-loaded with your registration history and aid details so you won't need to repeat yourself."*

**Action:** Click **"Connect with a Financial Aid Advisor"** — navigates to `escalation.html`.

---

## Scene 6 — Escalation to Phone (Human Handoff)

**Page:** `escalation.html`

> **Talking Point — Omnichannel Escalation:**
> "This is the escalation page — Orchestrate's graceful handoff from digital to voice. Notice the **4-step progress tracker** at the top: Signed In ✓ → Course Registered ✓ → Aid Reviewed ✓ → Connecting to Advisor (active). The student's entire journey has been tracked."

Point out key elements:

1. **Phone Number Display** — `(661) 654-2160`, CSUB Financial Aid Office, Mon–Fri 8AM–5PM
2. **Case Reference Number** — Auto-generated (e.g., `FA-20261201-8847`). "Sofia gives this number when she calls — the advisor picks up already knowing her situation."
3. **Agent Context Summary** — Pre-filled brief showing:
   - Student Name & ID
   - Major: Political Science (B.A.) — Junior
   - Inquiry Type: Financial Aid Disbursement Status
   - Recently Registered: [New Course]
   - Estimated Semester Cost: $4,415
   - Aid Package: Cal Grant B + Federal Pell Grant + CSUB First Gen Scholarship
   - Issue Summary: *"Aid disbursement status unavailable — currently pending review. Student needs clarification on timeline."*

> **Talking Point — Orchestrate's Full-Journey Intelligence:**
> "Every single piece of context from Sofia's session — her registration, her cost change, the reason she escalated — has been automatically compiled and passed to the human advisor. The financial aid agent answers the phone already briefed. No hold time while they look up her record. No Sofia repeating herself. This is what Orchestrate means by **seamless omnichannel continuity**."

---

## Orchestrate Capabilities Recap

| Capability | Where You Saw It |
|---|---|
| **Web Chat Embed / Website Integration** | Chat widget on every page, injected via a single JS snippet — no page rebuilds |
| **NLP & Conversational AI** | Natural language questions about calendar dates, course lists, aid status |
| **Retrieval-Augmented Generation (RAG)** | Academic calendar lookup grounded in live CSUB data, not static answers |
| **Backend / Third-Party API Integration** | Live student record, course catalog, financial aid data all queried in real time |
| **Multi-Department Support** | One assistant spans Registrar (courses), Financial Aid, Academic Calendar, and Advising |
| **Personalization** | Responses tailored to Sofia — her major, year, first-gen status, enrolled courses |
| **Context Persistence Across Pages** | Added course state flows seamlessly from Registration → Dashboard → Financial Aid |
| **Graceful Escalation & Human Handoff** | Auto-generated case brief pre-loads the human advisor — zero context loss |
| **Omnichannel Continuity (Digital → Voice)** | Chat session context transferred to phone interaction with a structured case summary |
| **Flexibility & Configurability** | Same platform, same agent — can be tuned per department, per persona, per institution |

---

## Demo Flow Summary

```
index.html         →   dashboard.html   →   register.html   →   dashboard.html
 Login + Widget         Calendar Q&A        Add new course        See updated list
                        (NLP / RAG)         (live API)            (new course badge)
                             ↓
                      financial-aid.html   →   financial-aid.html   →   escalation.html
                       Cost breakdown           Aid status Q&A          Phone handoff
                       (original vs new)        (disbursement ?)        (pre-filled brief)
```

---

*IBM watsonx Orchestrate · CSUB Student Portal Demo · Confidential*
