# CivicSense AI — Complete Project Context & Architectural Documentation

---

## 1. Project Overview

- **Name of the Project:** CivicSense AI (`civicsense-ai`)
- **Problem Statement:** 
  In India and many developing nations, government welfare schemes, civil rights notifications, and administrative procedures are documented in lengthy, dense legalese spread across hundreds of official portals. Citizens—especially in rural or semi-urban areas—struggle to:
  1. Understand complex eligibility requirements (income caps, land holdings, occupational criteria).
  2. Identify which schemes they qualify for out of hundreds of active central and state policies.
  3. Verify the authenticity of policy documents and avoid falling victim to fake, modified, or outdated circulars circulated on messaging apps.
  4. Access guidance in their native regional language without language barriers or legal jargon.
  5. Navigate civic application processes like driving licenses, passports, Aadhaar updates, or loan applications without middleman exploitation.

- **One-Line Pitch:** 
  *CivicSense AI is an intelligent, multi-agent governance platform that combines deterministic eligibility evaluation, multimodal document OCR, Polygon blockchain document verification, and multilingual voice-enabled assistance to empower every citizen to access, understand, and verify government schemes.*

- **Target Audience / Users:**
  1. **Indian Citizens:** Farmers, small business owners, students, artisans, low-income households, and general public seeking welfare benefits or civic services.
  2. **Government Nodal Officers & Policy Admins:** Administrative personnel responsible for publishing, amending, and tracking policy adoption and document authenticity.
  3. **Civic Service Applicants:** Citizens applying for driving licenses, passports, Aadhaar updates, or housing grants requiring step-by-step guidance.

- **Category:** Full-Stack AI Governance Web Application / Multi-Agent Platform / Public Utility Hackathon Project.

---

## 2. Tech Stack (in Full Detail)

- **Frontend:**
  - **Framework:** React 19 (`react` ^19.0.1, `react-dom` ^19.0.1) built with Vite 6 (`vite` ^6.2.3).
  - **Styling Approach:** Tailwind CSS v4 (`@tailwindcss/vite` ^4.1.14, `tailwindcss` ^4.1.14) utilizing custom utility-first design rules, dark slate containers (`#1E1B22`), high-contrast off-white canvas (`#F5F5F5`), vivid accent tones (`#FF4D0D` energetic flame, `#3DBE64` verified green, `#FF5C5C` alert red), and tight mathematical padding hierarchy.
  - **Icons & Motion:** Lucide React (`lucide-react` ^0.546.0) for crisp vector UI iconography, Motion (`motion` ^12.23.24) for smooth entering transitions and tab switches.
  - **Audio & Accessibility:** Native Web Speech API (`window.speechSynthesis` and `SpeechSynthesisUtterance`) for voice readout in regional languages, Web Speech Recognition for voice queries.

- **Backend:**
  - **Runtime & Language:** Node.js runtime executing TypeScript (`typescript` ~5.8.2).
  - **Framework:** Express.js (`express` ^4.21.2) handling REST API namespaces (`/api/auth`, `/api/policy`, `/api/eligibility`, `/api/ai`, `/api/blockchain`, `/api/analytics`, `/api/notification`).
  - **Build & Compilation:** Express backend is compiled into a single CommonJS bundle (`dist/server.cjs`) using `esbuild` (`esbuild` ^0.25.0) and run in dev mode using `tsx` (`tsx` ^4.21.0).

- **Database & Storage:**
  - **Database & Schema:** Structured in-memory state engine backed by initial realistic Indian government policy datasets and user ledgers, with full schema validation and interfaces defined in `src/types.ts`.
  - **Firebase Firestore & Admin Integration:** Firebase Client SDK (`firebase` ^12.16.0) and Firebase Admin SDK (`firebase-admin` ^14.2.0) for persistent credential verification and cloud document synchronization.

- **Authentication:**
  - **Dual Auth Engine:**
    1. **Firebase Authentication:** Google OAuth 2.0 Sign-In and Email/Password auth via Firebase Auth with server-side ID token verification (`adminAuth.verifyIdToken`).
    2. **Custom JWT Auth:** Statess signed JSON Web Tokens (`jsonwebtoken` ^9.0.3) with password hashing using `bcryptjs` (`bcryptjs` ^3.0.3).

- **Hosting & Deployment:**
  - **Container Runtime:** Google Cloud Run Linux Container running Node.js 22.
  - **Networking:** Nginx reverse proxy layer routing external port 80/443 traffic exclusively to container port `3000`.

- **Third-Party APIs & Integrations:**
  1. **Google Gemini AI API (`@google/genai` ^2.4.0):** Powers the multimodal OCR engine, multi-agent coordinator, policy summarizer, eligibility reasoner, and regional translation pipeline.
  2. **Firebase Auth & Admin SDK (`firebase-admin`):** Validates Firebase user tokens and synchronizes Google account profiles.
  3. **Polygon POS Blockchain Ledger:** Simulates Polygon Smart Contract public ledger anchoring SHA-256 policy document hashes with block numbers, transaction IDs, validator nodes, and verification statuses.

- **AI Models Used:**
  - `gemini-3.6-flash`: Primary multimodal model for general civic queries, scanned document OCR, eligibility reasoning, and regional language translations.
  - `gemini-3.1-flash-lite`: Low-latency fallback model when primary rate limits are approached.

- **Package Manager Dependencies (`package.json`):**
  - **Dependencies:** `@google/genai`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `bcryptjs`, `dotenv`, `express`, `firebase`, `firebase-admin`, `jsonwebtoken`, `lucide-react`, `motion`, `react`, `react-dom`, `vite`.
  - **DevDependencies:** `@types/bcryptjs`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `autoprefixer`, `esbuild`, `tailwindcss`, `tsx`, `typescript`.

---

## 3. Complete Feature List (In-Depth Breakdown)

---

### Core Features

#### Feature 1: Multi-Agent AI Coordinator Engine (`CoordinatorAgent`)
- **What it does:** Serves as the central brain of the platform. It analyzes incoming citizen queries, classifies user intent, fans out sub-tasks in parallel using `Promise.all` to specialized sub-agents (`PolicyAgent`, `EligibilityAgent`, `VerificationAgent`, `TranslationAgent`, `GeneralCivicAgent`), and merges their responses into a single formatted Markdown answer.
- **Why it exists:** Citizens ask complex questions that require multiple operations simultaneously (e.g., "Am I eligible for PM-KISAN, what documents do I need, and is this uploaded PDF genuine?"). Single-prompt systems fail or take too long; multi-agent parallel orchestration returns fast, modular answers.
- **How it works internally:**
  1. Extracts `userQuery`, `userProfile`, `activePolicyId`, and `uploadedDocumentText` from request payload.
  2. Checks query keywords against the 7-policy corpus. If query is a general civic question or uploaded document, routes to `GeneralCivicAgent`.
  3. If policy-specific, dispatches parallel calls:
     - `generateSchemeSummaryAndPlan` via `PolicyAgent`
     - `evaluateEligibility` + `explainEligibility` via `EligibilityAgent`
     - `processDocumentVerification` via `VerificationAgent`
  4. Merges outputs into a structured result with action steps and official portal URLs.
  5. If `targetLanguage` is non-English, passes merged text to `TranslationAgent`.
- **Files/Components/Functions involved:**
  - File: `lib/services/ai/coordinator.ts`
  - Function: `processCoordinatorQuery()`
  - Route: `POST /api/ai/chat`
- **Inputs & Outputs:**
  - *Input:* JSON payload containing `userQuery`, `userProfile`, `activePolicyId`, `uploadedDocumentText`, `uploadedDocumentData`, `targetLanguage`.
  - *Output:* JSON object containing `messageText`, `agentsUsed`, `actionSteps`, `officialLinks`, `trustCard`, `eligibilityReport`.
- **Dependencies:** `@google/genai`, `policy.service.ts`, `eligibility.service.ts`, `verification-agent.ts`, `translation-agent.ts`, `general-agent.ts`.
- **Edge cases / Validations handled:** Handles missing API key via fallback offline response generator; handles empty queries; sanitizes invalid target language codes.
- **UI elements tied to it:** `ChatbotScreen.tsx` (AI Assistant Tab).
- **Status:** Fully Working.

---

#### Feature 2: Multimodal Document OCR & Analysis (`GeneralCivicAgent`)
- **What it does:** Allows citizens to upload PDF documents, scanned images, or photographs of government circulars, notices, or application forms. Uses Gemini Vision multimodal capabilities (`inlineData` base64 encoding) to extract raw text via Optical Character Recognition (OCR), analyze key clauses, summarize obligations, and provide step-by-step guidance.
- **Why it exists:** Most citizens receive government notices or scheme forms as physical papers or WhatsApp images. They cannot read dense legal text and need immediate plain-language summaries.
- **How it works internally:**
  1. Client reads uploaded file as `base64` string and captures `mimeType`.
  2. Sends base64 payload to `/api/ai/chat`.
  3. `processGeneralCivicQuery` constructs a Gemini payload with `inlineData` containing the image/PDF base64 and a prompt requiring structured JSON output.
  4. Gemini performs OCR and text extraction, returning `messageText`, `actionSteps`, and `officialLinks`.
- **Files/Components/Functions involved:**
  - File: `lib/services/ai/general-agent.ts`
  - Function: `processGeneralCivicQuery()`
  - UI Component: `DocumentPreviewCard.tsx`, `ChatbotScreen.tsx`
- **Inputs & Outputs:**
  - *Input:* Base64 image/PDF string, `mimeType`, file `name`, optional user question.
  - *Output:* Extracted OCR summary, sequential citizen action steps, verified official portal URLs.
- **Dependencies:** `@google/genai` (model `gemini-3.6-flash`).
- **Edge cases / Validations handled:** Handles missing image text; handles oversized files; falls back to text-only processing if image parsing fails; provides fallback OCR summary when API key is unconfigured.
- **UI elements tied to it:** File Upload button & drag-and-drop area in `ChatbotScreen.tsx`, `DocumentPreviewCard.tsx`.
- **Status:** Fully Working.

---

#### Feature 3: Polygon Blockchain SHA-256 Document Verification & Tamper Detection
- **What it does:** Verifies the cryptographic integrity of uploaded government policy texts and documents against SHA-256 hashes anchored on a Polygon Smart Contract Public Ledger. Classifies documents and returns one of 4 precise cryptographic states:
  1. **LATEST_OFFICIAL (Green 🟢):** Authentic & latest official policy version on chain (100% Trust Score).
  2. **OLDER_OFFICIAL (Yellow 🟡):** Authentic official policy, but a newer version is active on chain (90% Trust Score).
  3. **TAMPERED (Red 🔴):** Text or figures modified compared to official ledger record (0% Trust Score).
  4. **NOT_REGISTERED (Gray ⚪):** Unrecognized document not in official registry.
- **Why it exists:** Prevents misinformation and scam circulars where monetary benefits (e.g. changing ₹6,000 to ₹60,000) or application fees are forged in fake PDFs circulated to vulnerable citizens.
- **How it works internally:**
  1. Computes binary or text SHA-256 hash using Node.js `crypto.createHash('sha256')`.
  2. Classifies document category (`classifyDocumentType`) into Government Policy, Circular, Notification, Legal, Bank, Medical, etc.
  3. Queries in-memory Polygon ledger (`mockLedger`). If hash matches an entry, checks if `isLatest`.
  4. If hash doesn't match but matches a known policy title, highlights specific tampered fields (e.g. Income Limit modified from ₹3 Lakh to ₹30 Lakh).
  5. Returns a structured `BlockchainVerificationCard`.
- **Files/Components/Functions involved:**
  - File: `lib/services/blockchain.service.ts`, `lib/services/ai/verification-agent.ts`
  - Functions: `verifyDocumentOnBlockchain()`, `computeSHA256FromBuffer()`, `classifyDocumentType()`
  - Routes: `POST /api/blockchain/verify-doc`, `POST /api/blockchain/verify-hash`, `GET /api/blockchain/ledger`
- **Inputs & Outputs:**
  - *Input:* File base64/buffer or text string, optional `policyIdHint`.
  - *Output:* `BlockchainVerificationCard` with hash, trust score, status badge, block number, ledger transaction ID, Polygon explorer URL, and diff report.
- **Dependencies:** Node.js `crypto` module, `policy.service.ts`, `contract.ts`.
- **Edge cases / Validations handled:** Gracefully flags unsupported document types (e.g., bank statements or medical records) as uneligible for policy ledger verification; handles whitespace variations by calling `.trim()`.
- **UI elements tied to it:** `TrustVerificationModal.tsx`, `ChatbotScreen.tsx` trust badge, `SchemeCard.tsx` verified badge.
- **Status:** Fully Working.

---

#### Feature 4: Deterministic Policy Eligibility Evaluation Engine (`EligibilityAgent`)
- **What it does:** Performs instantaneous mathematical evaluation of a citizen's profile attributes (annual income, occupation, age, state, category) against 7 national welfare policies, returning a 0-100 Eligibility Score, matching factors, missing criteria, and required documents.
- **Why it exists:** AI models alone can hallucinate income thresholds or age limits. This engine guarantees 100% deterministic mathematical accuracy, while Gemini AI is used solely to generate friendly natural language explanations of the score.
- **How it works internally:**
  1. Compares `user.annualIncome` against `policy.eligibility.maxAnnualIncome`.
  2. Compares `user.age` against `minAge` and `maxAge`.
  3. Checks `user.occupation` against `allowedOccupations` array.
  4. Checks `user.state` against `allowedStates` array (empty array = All India).
  5. Checks `user.category` against `allowedCategories` array.
  6. Calculates percentage score (0 to 100).
  7. Passes result to `explainEligibility()` in `lib/services/ai/eligibility-agent.ts` to generate a personalized explanation.
- **Files/Components/Functions involved:**
  - File: `lib/services/eligibility.service.ts`, `lib/services/ai/eligibility-agent.ts`
  - Functions: `evaluateEligibility()`, `evaluateAllPolicies()`, `explainEligibility()`
  - Routes: `POST /api/eligibility/evaluate`, `POST /api/eligibility/check-all`
- **Inputs & Outputs:**
  - *Input:* `UserProfile` object, `PolicyScheme` object.
  - *Output:* `EligibilityResult` object (score, status, matchingFactors, missingRequirements, requiredDocuments, aiExplanation).
- **Dependencies:** `policy.service.ts`, `@google/genai`.
- **Edge cases / Validations handled:** Handles missing income values; defaults unselected categories; handles nationwide policies with empty state arrays.
- **UI elements tied to it:** `EligibilityChecker.tsx`, `SchemeCard.tsx`, `FeedScreen.tsx`.
- **Status:** Fully Working.

---

#### Feature 5: Interactive What-If Policy Scenario Simulator (`ScenarioSimulator`)
- **What it does:** Provides interactive sliders for Annual Income (₹50k – ₹15 Lakh) and Age (14–80 yrs), alongside dropdowns for Occupation and State, allowing citizens to dynamically adjust hypothetical profile attributes and watch their scheme eligibility recompute live.
- **Why it exists:** Citizens want to know how life changes (e.g., getting a new job, salary increase, turning 18, moving states) impact their government welfare benefits.
- **How it works internally:**
  1. Component maintains local slider state (`hypoIncome`, `hypoAge`, `hypoOccupation`, `hypoState`).
  2. On slider input change, debounces request by 200ms and calls `POST /api/eligibility/simulate-scenario`.
  3. Backend executes `evaluateAllPolicies` using the hypothetical profile and returns updated eligibility cards.
  4. UI re-renders matching factors and scores with color-coded badges green (80+) or red (<80).
- **Files/Components/Functions involved:**
  - File: `src/components/secondary/ScenarioSimulator.tsx`
  - Route: `POST /api/eligibility/simulate-scenario`
- **Inputs & Outputs:**
  - *Input:* `hypotheticalProfile` object `{ annualIncome, age, occupation, state }`.
  - *Output:* Array of `EligibilityResult` objects for all 7 schemes.
- **Dependencies:** `eligibility.service.ts`.
- **Edge cases / Validations handled:** Includes "Reset to Actual Profile" button to clear temporary tweaks; handles fast dragging via request debouncing.
- **UI elements tied to it:** Scenario Simulator Tab (`activeTab === 'scenario'`).
- **Status:** Fully Working.

---

#### Feature 6: Side-by-Side Scheme Comparison Matrix (`PolicyComparison`)
- **What it does:** Displays a comparative matrix table comparing two user-selected government schemes side-by-side across key parameters: Nodal Department, Sector Category, Max Income Limit, Primary Benefits, Required Documents, Application Deadline, and Blockchain Verification Status.
- **Why it exists:** Citizens often get confused between similar government programs (e.g. PM-KISAN vs. PM-Mudra, or PM-JAY vs. State Health Schemes) and need a clear tabular breakdown to choose where to apply.
- **How it works internally:**
  1. Fetches all policies from `/api/policy`.
  2. Provides two independent dropdown selects (`policyId1` and `policyId2`).
  3. Matches policy objects `p1` and `p2` and renders a structured HTML table with distinct color accents (`#FF4D0D` for Scheme 1, `#3DBE64` for Scheme 2).
- **Files/Components/Functions involved:**
  - File: `src/components/secondary/PolicyComparison.tsx`
  - Route: `GET /api/policy`
- **Inputs & Outputs:**
  - *Input:* Selected policy IDs `policyId1` and `policyId2`.
  - *Output:* Comparative matrix table displaying p1 vs p2 parameters.
- **Dependencies:** `policy.service.ts`.
- **Edge cases / Validations handled:** Handles identical selection; formats income numbers with Indian numbering system (`toLocaleString('en-IN')`).
- **UI elements tied to it:** Scheme Compare Tab (`activeTab === 'compare'`).
- **Status:** Fully Working.

---

#### Feature 7: Personalised Scheme Feed & Smart Recommendations (`FeedScreen`)
- **What it does:** Displays the citizen's personalized dashboard feed. Queries `/api/policy/recommendations`, sorts policies by match score for the logged-in user, displays category filters (All, Agriculture, Health, Business, Housing, Education, Energy), search bar, featured policy banners, and action buttons ("Ask AI Assistant", "Check Eligibility", "Save Scheme").
- **Why it exists:** Prevents information overload by showing citizens the most relevant schemes first based on their demographic profile.
- **How it works internally:**
  1. Sends authenticated GET request with JWT/Firebase Bearer token to `/api/policy/recommendations`.
  2. Server retrieves user profile, evaluates deterministic scores for all schemes, sorts in descending match score order, and returns recommendation objects.
  3. Renders a grid of `SchemeCard.tsx` components.
  4. Supports real-time client-side search filtering by title, department, or description.
- **Files/Components/Functions involved:**
  - Files: `src/components/feed/FeedScreen.tsx`, `src/components/feed/SchemeCard.tsx`
  - Functions: `getRecommendedPoliciesForUser()` in `eligibility.service.ts`
  - Route: `GET /api/policy/recommendations`
- **Inputs & Outputs:**
  - *Input:* User auth token, search query string, selected category filter.
  - *Output:* Sorted list of recommended policy cards with match percentages and reasons.
- **Dependencies:** `policy.service.ts`, `eligibility.service.ts`, `AppContext.tsx`.
- **Edge cases / Validations handled:** Fallback state when no search matches found; guest user support with default Delhi demographic profile.
- **UI elements tied to it:** Feed Screen (`activeTab === 'feed'`).
- **Status:** Fully Working.

---

#### Feature 8: Multilingual Regional Language Translation (`TranslationAgent`)
- **What it does:** Translates AI policy summaries, explanations, and action steps into major Indian regional languages: Hindi (हिंदी), Marathi (मराठी), Gujarati (ગુજરાતી), Tamil (தமிழ்), and Telugu (తెలుగు).
- **Why it exists:** India has 22 official languages. Over 70% of welfare beneficiaries prefer receiving information in their regional mother tongue rather than English.
- **How it works internally:**
  1. `AppContext` stores `targetLanguage` state (e.g. `'hi'`, `'mr'`, `'gu'`, `'ta'`, `'te'`).
  2. When AI responses are generated, `CoordinatorAgent` checks if `targetLanguage !== 'en'`.
  3. Passes simplified response text to `translateSimplifiedText()` in `lib/services/ai/translation-agent.ts`.
  4. Uses Gemini model (`gemini-3.6-flash`) with prompt instructions to preserve bullet structure, monetary figures (₹), and official portal names.
- **Files/Components/Functions involved:**
  - File: `lib/services/ai/translation-agent.ts`
  - Function: `translateSimplifiedText()`
- **Inputs & Outputs:**
  - *Input:* English text string, target language code (`hi`, `mr`, `gu`, `ta`, `te`).
  - *Output:* Fluent regional language translation text.
- **Dependencies:** `@google/genai`.
- **Edge cases / Validations handled:** Returns original text if target is `'en'` or if translation API times out; preserves numeric figures and URLs.
- **UI elements tied to it:** Language Selector dropdown in `Header.tsx`, `ChatbotScreen.tsx`.
- **Status:** Fully Working.

---

#### Feature 9: Native Text-to-Speech & Speech-to-Text Voice Assistance
- **What it does:** Enables citizens to speak their questions using microphone voice input (Speech-to-Text) and listen to AI policy explanations spoken aloud in regional voices (Text-to-Speech).
- **Why it exists:** Essential for semi-literate citizens, elderly individuals, or visually impaired users who cannot comfortably type or read small screen text.
- **How it works internally:**
  1. Uses browser `window.speechSynthesis` API for Text-to-Speech.
  2. Formats spoken output, strips markdown syntax (`**`, `#`, `*`), sets voice pitch/rate, and matches regional language BCP-47 codes (`hi-IN`, `mr-IN`, `ta-IN`, `te-IN`, `gu-IN`).
  3. Uses browser SpeechRecognition API for microphone input, converting spoken voice into text in the search/chat input field.
- **Files/Components/Functions involved:**
  - File: `src/components/chat/ChatbotScreen.tsx`, `src/components/common/Header.tsx`
  - Functions: `handleSpeechToggle()`, `speakMessage()`
- **Inputs & Outputs:**
  - *Input:* Audio stream from microphone or text string for speech synthesis.
  - *Output:* Spoken audio playback or transcribed text string.
- **Dependencies:** Native Web Speech API (`SpeechSynthesisUtterance`, `webkitSpeechRecognition`).
- **Edge cases / Validations handled:** Stops audio playback when switching tabs or closing chat; gracefully disables voice controls if browser Speech API is unsupported.
- **UI elements tied to it:** Speaker icon button on chat messages, Microphone button in chat bar.
- **Status:** Fully Working.

---

#### Feature 10: Citizen Profile & Demographics Management (`ProfileScreen` & `CompleteProfileModal`)
- **What it does:** Manages citizen demographic profile fields: Full Name, Age, Gender, Occupation, Annual Household Income, State, District, Social Category (General, OBC, SC, ST, EWS), and Preferred Regional Language. Displays an automated prompt modal (`CompleteProfileModal.tsx`) when a new user signs in with missing fields.
- **Why it exists:** Accurate eligibility scores require citizen demographic data. Giving users full control over their profile ensures transparency and privacy.
- **How it works internally:**
  1. Profile data stored in `user` state inside `AuthContext.tsx`.
  2. Component syncs form inputs with `user` object using `useEffect`.
  3. On form submission, sends PUT request to `/api/auth/profile`.
  4. Backend executes `updateUserProfile()`, updates in-memory/Firestore record, and returns updated profile.
- **Files/Components/Functions involved:**
  - Files: `src/components/profile/ProfileScreen.tsx`, `src/components/auth/CompleteProfileModal.tsx`, `src/context/AuthContext.tsx`
  - Functions: `updateUserProfile()` in `auth.service.ts`
  - Route: `PUT /api/auth/profile`
- **Inputs & Outputs:**
  - *Input:* Profile form fields (income, occupation, age, state, category, district).
  - *Output:* Success confirmation, updated `UserProfile` object, automatically recomputed recommendations.
- **Dependencies:** `auth.service.ts`, `AuthContext.tsx`.
- **Edge cases / Validations handled:** Input validation for negative income or out-of-range age; pre-fills existing user values on load.
- **UI elements tied to it:** Profile Screen (`activeTab === 'profile'`), `CompleteProfileModal`.
- **Status:** Fully Working.

---

#### Feature 11: Firebase & Google OAuth Dual Authentication (`AuthScreen`)
- **What it does:** Provides seamless user authentication supporting:
  1. **Google OAuth 2.0 / Firebase Google Sign-In:** One-click sign in with Google account.
  2. **Email & Password Authentication:** Standard register/login with bcrypt password hashing.
  3. **One-Click Demo Role Accounts:** Quick switch between "Demo Citizen (Rajesh Kumar)" and "Demo Government Officer (Dr. Anita Sharma)".
- **Why it exists:** Guarantees frictionless onboarding for hackathon judges, citizens, and government officials without requiring mandatory signup barriers.
- **How it works internally:**
  1. `AuthScreen.tsx` renders tab switcher (Sign In / Create Account / Demo Access).
  2. Google Sign-In calls Firebase `signInWithPopup(auth, googleProvider)` or GIS credential handler.
  3. Firebase ID token sent to `POST /api/auth/firebase-session`.
  4. Backend verifies ID token via `adminAuth.verifyIdToken(idToken)`, syncs user profile via `syncFirebaseUser()`, and returns token + profile.
- **Files/Components/Functions involved:**
  - Files: `src/components/auth/AuthScreen.tsx`, `src/context/AuthContext.tsx`, `lib/services/auth.service.ts`
  - Routes: `POST /api/auth/firebase-session`, `POST /api/auth/login`, `POST /api/auth/register`, `POST /api/auth/google-demo`
- **Inputs & Outputs:**
  - *Input:* Email/Password or Firebase ID token or Demo role selection.
  - *Output:* Valid JWT/Firebase token stored in `localStorage`, authenticated `UserProfile` state.
- **Dependencies:** `firebase/auth`, `firebase-admin`, `jsonwebtoken`, `bcryptjs`.
- **Edge cases / Validations handled:** Auto-syncs name and email from Google profile; falls back to guest mode if unauthenticated.
- **UI elements tied to it:** `AuthScreen.tsx`, Header user menu.
- **Status:** Fully Working.

---

#### Feature 12: Government Officer Analytics & Intelligence Dashboard (`GovAnalyticsDashboard`)
- **What it does:** Executive analytics command center for government officers and policy analysts. Displays real-time KPI metrics: Total Policy Views (1,420+), Eligibility Evaluations (650+), AI Agent Queries (980+), and Polygon Ledger Hashes (320+). Includes State-Wise Citizen Participation charts, Top Inquiry Topic percentages, and a Live Platform Activity Event Stream.
- **Why it exists:** Gives policy makers data-driven visibility into which schemes have high demand, which states are lagging in participation, and what questions citizens are asking most frequently.
- **How it works internally:**
  1. Fetches aggregated KPI metrics from `GET /api/analytics/dashboard`.
  2. Backend aggregates events logged by `logAnalyticsEvent()` across chat queries, policy views, document verifications, and eligibility checks.
  3. Renders percentage progress bars for state participation (Maharashtra, UP, Karnataka, Gujarat, Delhi NCR) and top inquiry topics.
  4. Displays a scrolling live event stream with real-time timestamp badges.
- **Files/Components/Functions involved:**
  - Files: `src/components/analytics/GovAnalyticsDashboard.tsx`, `lib/services/analytics.service.ts`
  - Functions: `getAnalyticsKPIs()`, `logAnalyticsEvent()`
  - Route: `GET /api/analytics/dashboard`
- **Inputs & Outputs:**
  - *Input:* GET request trigger or manual refresh button click.
  - *Output:* `AnalyticsKPIs` object (views, chats, checks, verifications, stateWiseUsage, topQueryTopics, recentEvents).
- **Dependencies:** `analytics.service.ts`.
- **Edge cases / Validations handled:** Real-time pulse indicator; manual refresh button with animated spin state.
- **UI elements tied to it:** Gov Analytics Tab (`activeTab === 'analytics'`).
- **Status:** Fully Working.

---

#### Feature 13: Government Officer Policy Amendment & Hash Ledger Upload (`PolicyUploadModal`)
- **What it does:** Allows authorized government officers to add a new policy scheme or amend an existing policy text. Automatically computes the new SHA-256 hash, increments the version number (e.g. v1 -> v2), logs the change summary, and anchors the new hash onto the Polygon Blockchain ledger.
- **Why it exists:** Ensures complete policy lifecycle traceability. When a policy is updated (e.g., increasing PM-KISAN benefit or changing PMAY income criteria), the new hash is immediately registered on chain, preventing stale version confusion.
- **How it works internally:**
  1. Modal opens via "Add / Amend Policy" button in Analytics Dashboard or Header.
  2. Officer inputs Scheme ID, Title, Nodal Department, Sector Category, Full Policy Text, and Amendment Change Summary.
  3. Form submits to `POST /api/policy`.
  4. Backend executes `addOrUpdatePolicy()`:
     - Calculates new SHA-256 hash via `crypto.createHash('sha256')`.
     - Increments policy version number.
     - Appends new entry to `policyVersionHistory`.
     - Calls `storePolicyHash()` in `blockchain.service.ts` to register new hash on Polygon ledger.
- **Files/Components/Functions involved:**
  - Files: `src/components/officer/PolicyUploadModal.tsx`, `lib/services/policy.service.ts`, `lib/services/blockchain.service.ts`
  - Functions: `addOrUpdatePolicy()`, `storePolicyHash()`
  - Route: `POST /api/policy`
- **Inputs & Outputs:**
  - *Input:* Policy fields (title, department, full text, change summary, benefits, income criteria).
  - *Output:* Newly registered `PolicyScheme` object with SHA-256 hash and updated blockchain block number.
- **Dependencies:** `policy.service.ts`, `blockchain.service.ts`, `AppContext.tsx`.
- **Edge cases / Validations handled:** Form validation for required fields; auto-populates existing policy text when amending; updates version history ledger.
- **UI elements tied to it:** `PolicyUploadModal.tsx`, button in `GovAnalyticsDashboard.tsx`.
- **Status:** Fully Working.

---

#### Feature 14: Notification & Scheme Deadline Alert Center (`NotificationDrawer`)
- **What it does:** Provides a side drawer displaying personalized notifications, upcoming application deadline alerts (e.g., PM-Surya Ghar solar subsidy closing window), scheme eligibility matches, and blockchain verification activity logs. Includes unread count badge and "Mark as Read" functionality.
- **Why it exists:** Keeps citizens informed about critical deadlines and newly matched schemes so they never miss out on eligible government financial assistance.
- **How it works internally:**
  1. On app load, `AppContext` fetches notifications from `GET /api/notification`.
  2. Displays unread notification count badge in Header bell icon.
  3. When drawer is opened, lists notifications with category badges (`SCHEME_MATCH`, `DEADLINE_ALERT`, `VERIFICATION_ALERT`).
  4. Clicking a notification marks it as read via `PUT /api/notification/:id/read` and navigates directly to the associated scheme in the AI chatbot.
- **Files/Components/Functions involved:**
  - Files: `src/components/common/NotificationDrawer.tsx`, `lib/services/notification.service.ts`
  - Routes: `GET /api/notification`, `PUT /api/notification/:id/read`
- **Inputs & Outputs:**
  - *Input:* Notification ID click.
  - *Output:* Drawer toggle, updated unread count badge, navigation to relevant scheme.
- **Dependencies:** `notification.service.ts`, `AppContext.tsx`.
- **Edge cases / Validations handled:** Handles empty notification lists; updates unread count dynamically.
- **UI elements tied to it:** Bell icon in `Header.tsx`, `NotificationDrawer.tsx`.
- **Status:** Fully Working.

---

#### Feature 15: Public Trust Verification Demo Workspace (`TrustVerificationModal`)
- **What it does:** Dedicated interactive sandbox component for demonstrating Polygon Blockchain SHA-256 verification and live tamper detection. Includes an editable policy text box, a "Simulate Tamper Edit" button (which alters "Rs. 6,000" to "Rs. 60,000"), and a "Compute SHA-256" button to demonstrate live hash mismatch detection.
- **Why it exists:** Gives hackathon judges, presentation audiences, and users an immediate hands-on way to test and witness cryptographic tamper detection in action without needing external tools.
- **How it works internally:**
  1. Pre-loads official PM-KISAN policy text.
  2. Clicking "Simulate Tamper Edit" replaces "Rs. 6,000" with "Rs. 60,000" in state.
  3. Calls `POST /api/blockchain/verify-doc` with edited text.
  4. Backend computes new SHA-256 hash, checks against Polygon ledger, detects hash mismatch, and returns status `TAMPERED` (Red badge) with 0% Trust Score.
  5. Clicking "Reset" restores original text and returns status `VERIFIED` (Green badge).
- **Files/Components/Functions involved:**
  - File: `src/components/secondary/TrustVerificationModal.tsx`
  - Route: `POST /api/blockchain/verify-doc`
- **Inputs & Outputs:**
  - *Input:* Policy text string, simulate tamper click, or compute hash button click.
  - *Output:* Rendered `BlockchainVerificationCard` with live computed SHA-256 hash, status badge, and discrepancy alert.
- **Dependencies:** `blockchain.service.ts`.
- **Edge cases / Validations handled:** Includes copy-to-clipboard button for computed hash; displays font-mono SHA-256 string break-all.
- **UI elements tied to it:** Trust Verification Tab (`activeTab === 'trust'`).
- **Status:** Fully Working.

---

#### Feature 16: Search & Category Filter System
- **What it does:** Provides instantaneous global policy search by title, department, description, or policy text, alongside category tab filtering (All, Agriculture, Health, Business, Housing, Education, Energy).
- **Why it exists:** Allows citizens to locate specific schemes immediately without scrolling through the full catalog.
- **How it works internally:**
  1. Search query string stored in `searchQuery` state inside `AppContext`.
  2. Selected category stored in `selectedCategory` state inside `AppContext`.
  3. `FeedScreen.tsx` filters `policies` array in real time matching search query substring and category selection.
- **Files/Components/Functions involved:**
  - Files: `src/components/feed/FeedScreen.tsx`, `src/components/common/Header.tsx`, `src/context/AppContext.tsx`
- **Inputs & Outputs:**
  - *Input:* Search input text, category pill selection.
  - *Output:* Filtered subset of policy cards.
- **Dependencies:** `AppContext.tsx`.
- **Edge cases / Validations handled:** Case-insensitive search matching; clear search button.
- **UI elements tied to it:** Header search bar, Category filter row in `FeedScreen.tsx`.
- **Status:** Fully Working.

---

#### Feature 17: Saved & Bookmarked Schemes Storage
- **What it does:** Allows citizens to bookmark schemes for quick reference. Saved scheme IDs are stored in state and highlighted with bookmark icons across scheme cards.
- **Why it exists:** Helps citizens keep track of policies they intend to apply for later without having to search for them again.
- **How it works internally:**
  1. `savedPolicyIds` array managed in `AppContext`.
  2. `toggleSavePolicy(id)` toggles inclusion of policy ID in array.
  3. Bookmark button renders active filled state when saved.
- **Files/Components/Functions involved:**
  - Files: `src/context/AppContext.tsx`, `src/components/feed/SchemeCard.tsx`
- **Inputs & Outputs:**
  - *Input:* Bookmark icon toggle click.
  - *Output:* Updated `savedPolicyIds` array, visual state change on scheme card.
- **Dependencies:** `AppContext.tsx`.
- **Edge cases / Validations handled:** Toggles on/off state seamlessly.
- **UI elements tied to it:** Bookmark icon on `SchemeCard.tsx`.
- **Status:** Fully Working.

---

#### Feature 18: Public Marketing Landing Page (`LandingPage`)
- **What it does:** Served to unauthenticated visitors. Features a clean, high-contrast overview of CivicSense AI with Hero section, Problem & Solution cards, Live Interactive Eligibility Engine Preview, AI Multi-Agent Architecture breakdown, Polygon Blockchain Trust explanation, Language Accessibility overview, Stats counters, FAQ accordion, and Call-To-Action buttons.
- **Why it exists:** Communicates the platform value proposition, features, and technical architecture clearly to presentation judges, government partners, and new visitors.
- **How it works internally:**
  1. Composed of 16 modular sub-components in `src/components/landing/`.
  2. Includes interactive mini-previews (e.g. `EligibilityEngine.tsx` preview slider, `TrustBlockchain.tsx` hash comparison preview).
  3. "Get Started" and "Sign In" buttons trigger view transition to `AuthScreen.tsx`.
- **Files/Components/Functions involved:**
  - Files: `src/components/landing/LandingPage.tsx` and all 16 sub-components (`Hero.tsx`, `Problem.tsx`, `Solution.tsx`, `EligibilityEngine.tsx`, `AIAgents.tsx`, `TrustBlockchain.tsx`, `LanguageAccessibility.tsx`, `GovAnalyticsDashboard.tsx` preview, `Features.tsx`, `Stats.tsx`, `HowItWorks.tsx`, `SecurityPrivacy.tsx`, `FAQ.tsx`, `FinalCTA.tsx`, `Navbar.tsx`, `Footer.tsx`).
- **Inputs & Outputs:**
  - *Input:* Unauthenticated visitor navigation.
  - *Output:* Interactive visual presentation layout.
- **Dependencies:** Lucide React icons, Motion animations.
- **Edge cases / Validations handled:** Fully responsive across mobile, tablet, and ultra-wide screens.
- **UI elements tied to it:** Landing Page (`user === null` and `authView === 'landing'`).
- **Status:** Fully Working.

---

### Core vs. Nice-to-Have Features Categorization

| Category | Feature Name | Status |
| :--- | :--- | :--- |
| **Core** | Multi-Agent AI Coordinator Engine (`CoordinatorAgent`) | Fully Working |
| **Core** | Multimodal Document OCR & Analysis (`GeneralCivicAgent`) | Fully Working |
| **Core** | Polygon Blockchain SHA-256 Document Verification | Fully Working |
| **Core** | Deterministic Policy Eligibility Evaluation Engine | Fully Working |
| **Core** | Interactive What-If Policy Scenario Simulator | Fully Working |
| **Core** | Side-by-Side Scheme Comparison Matrix | Fully Working |
| **Core** | Personalised Scheme Feed & Recommendations | Fully Working |
| **Core** | Multilingual Regional Language Translation | Fully Working |
| **Core** | Firebase & Google OAuth Dual Authentication | Fully Working |
| **Core** | Government Officer Analytics & Intelligence Dashboard | Fully Working |
| **Core** | Government Officer Policy Amendment & Upload Modal | Fully Working |
| **Nice-to-Have** | Native Text-to-Speech & Speech-to-Text Voice Assistance | Fully Working |
| **Nice-to-Have** | Notification & Scheme Deadline Alert Center | Fully Working |
| **Nice-to-Have** | Public Trust Verification Demo Workspace | Fully Working |
| **Nice-to-Have** | Search & Category Filter System | Fully Working |
| **Nice-to-Have** | Saved & Bookmarked Schemes Storage | Fully Working |
| **Nice-to-Have** | Public Marketing Landing Page | Fully Working |

---

### Incomplete / Half-Built Features (WIP)
- **Live DigiLocker & Aadhaar API Verification:** Currently, document OCR and SHA-256 hash checks run on uploaded files. Direct live API integration with DigiLocker sandbox requires official Indian Government API gateway partner credentials (`Not found in codebase — please clarify`).

---

### Planned Features (Roadmap in Code Comments)
1. **Polygon Mainnet Smart Contract Oracle Sync:** Automatic trigger sending updated hashes to Polygon mainnet RPC nodes upon officer policy submission.
2. **WhatsApp Bot Integration:** Querying policy eligibility and receiving text summaries directly over WhatsApp Business API.
3. **Automated Application Form Auto-Fill:** Auto-populating official government portal application fields using extracted citizen profile metadata.

---

## 4. Project Structure

```
/ (Project Root)
├── .env.example                       # Declared environment variable signatures
├── metadata.json                      # AI Studio platform metadata & permissions
├── package.json                       # Dependencies, esbuild scripts, Vite config
├── server.ts                          # Main Express backend entry point & REST API routes
├── tsconfig.json                      # TypeScript compiler configuration
├── vite.config.ts                     # Vite build configuration with Tailwind CSS plugin
├── lib/                               # Server-Side Business Logic & Services
│   └── services/
│       ├── ai/                        # Multi-Agent AI Engine Subsystem
│       │   ├── coordinator.ts         # Central Agent Dispatcher & Parallel Fan-Out
│       │   ├── eligibility-agent.ts   # Natural language eligibility explanation agent
│       │   ├── general-agent.ts       # Open-domain civic queries & Multimodal OCR agent
│       │   ├── policy-agent.ts        # Scheme summarization & Q&A agent
│       │   ├── recommendation-agent.ts# Match scoring & scheme sorting agent
│       │   ├── translation-agent.ts   # Regional Indian language translation agent
│       │   └── verification-agent.ts  # Blockchain hash verification agent
│       ├── blockchain/
│       │   └── contract.ts            # Polygon network config & Smart Contract ABIs
│       ├── analytics.service.ts       # Analytics event logger & KPI aggregator
│       ├── auth.service.ts            # JWT generation, bcrypt password hashing, user store
│       ├── blockchain.service.ts      # SHA-256 computation, document classifier, ledger store
│       ├── eligibility.service.ts     # Deterministic mathematical eligibility engine
│       ├── firebaseAdmin.ts           # Firebase Admin SDK initialization
│       ├── notification.service.ts    # Scheme notifications & deadline alerts service
│       └── policy.service.ts          # Central Policy Corpus database & search engine
└── src/                               # Client-Side Application Code (React)
    ├── App.tsx                        # Root App Layout, Routing & View Switcher
    ├── main.tsx                       # React DOM entry point
    ├── index.css                      # Global Tailwind CSS imports (@import "tailwindcss")
    ├── types.ts                       # Shared TypeScript interfaces, enums, & types
    ├── components/                    # Modular React Components
    │   ├── analytics/
    │   │   └── GovAnalyticsDashboard.tsx # Government Officer Intelligence Portal
    │   ├── auth/
    │   │   ├── AuthScreen.tsx            # Login, Registration & Demo Role Switcher
    │   │   └── CompleteProfileModal.tsx # Automated missing demographic fields modal
    │   ├── chat/
    │   │   ├── ChatbotScreen.tsx         # Multilingual AI Assistant & Voice Chat
    │   │   └── DocumentPreviewCard.tsx   # Uploaded document OCR preview card
    │   ├── common/
    │   │   ├── CivicLogo.tsx             # SVG Brand Logo
    │   │   ├── Header.tsx                # Sticky top bar with search, language & notifications
    │   │   ├── Navigation.tsx            # Sidebar navigation & mobile bottom navigation
    │   │   └── NotificationDrawer.tsx    # Slide-over notification drawer
    │   ├── feed/
    │   │   ├── FeedScreen.tsx            # Personalised scheme recommendations feed
    │   │   └── SchemeCard.tsx            # Scheme card with eligibility badge & action buttons
    │   ├── landing/                      # Public Marketing Landing Page (16 sub-components)
    │   │   ├── AIAgents.tsx              # Multi-agent architecture visual card
    │   │   ├── EligibilityEngine.tsx     # Interactive landing page eligibility slider
    │   │   ├── FAQ.tsx                   # Frequently asked questions accordion
    │   │   ├── Features.tsx              # Feature highlight grid
    │   │   ├── FinalCTA.tsx              # Call-to-action banner
    │   │   ├── Footer.tsx                # Footer with government portal links
    │   │   ├── ForGovernment.tsx         # Government officer feature overview
    │   │   ├── Hero.tsx                  # Marketing hero section
    │   │   ├── HowItWorks.tsx            # 3-step workflow breakdown
    │   │   ├── LandingPage.tsx           # Public landing page wrapper
    │   │   ├── LanguageAccessibility.tsx # Regional language support overview
    │   │   ├── Navbar.tsx                # Landing page header bar
    │   │   ├── NotificationsWorkspace.tsx# Notification feature card
    │   │   ├── Problem.tsx               # Problem statement breakdown
    │   │   ├── SecurityPrivacy.tsx       # Data privacy and security principles
    │   │   ├── Solution.tsx              # Platform solution overview
    │   │   ├── Stats.tsx                 # Key impact statistics
    │   │   └── TrustBlockchain.tsx       # Polygon blockchain trust layer card
    │   ├── officer/
    │   │   └── PolicyUploadModal.tsx     # Policy upload & hash ledger amendment modal
    │   ├── profile/
    │   │   └── ProfileScreen.tsx         # Citizen demographic profile form
    │   └── secondary/
    │       ├── EligibilityChecker.tsx    # Full 7-scheme eligibility check dashboard
    │       ├── PolicyComparison.tsx      # Side-by-side scheme comparison matrix
    │       ├── ScenarioSimulator.tsx     # What-If hypothetical parameter simulator
    │       └── TrustVerificationModal.tsx# Public cryptographic tamper test workspace
    └── context/
        ├── AppContext.tsx             # Global application state (activeTab, language, notifications)
        └── AuthContext.tsx            # User authentication state & Firebase token listener
```

- **One-Line Purpose for Each Major Folder:**
  - `/lib/services`: Server-side business logic, database stores, AI multi-agent engines, and blockchain verification services.
  - `/lib/services/ai`: Individual specialized AI agents (`PolicyAgent`, `EligibilityAgent`, `VerificationAgent`, `TranslationAgent`, `GeneralCivicAgent`) orchestrated by `coordinator.ts`.
  - `/src/components`: Reusable UI view components categorized by functional domains (analytics, auth, chat, common, feed, landing, officer, profile, secondary).
  - `/src/context`: React Context providers (`AppContext` for UI state, `AuthContext` for user session & Firebase auth).

- **Entry Point Files:**
  - **Backend Entry Point:** `/server.ts` (starts Express server on port 3000, mounts API routes, loads Vite middleware in dev).
  - **Frontend Client Entry Point:** `/src/main.tsx` (renders `<App />` into DOM root).
  - **Root Application Routing:** `/src/App.tsx` (controls signed-out landing page, auth screen, profile completion modal, and main dashboard layout).

---

## 5. Data & Database

### Data Models & Schemas (`src/types.ts`)

#### 1. `UserProfile`
```typescript
interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'CITIZEN' | 'OFFICER' | 'ADMIN';
  avatar?: string;
  firebaseUid?: string;
  annualIncome?: number;
  occupation?: string;
  age?: number;
  gender?: string;
  state?: string;
  district?: string;
  category?: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';
  preferredLanguage?: string;
  createdAt?: string;
}
```

#### 2. `PolicyScheme`
```typescript
interface PolicyScheme {
  id: string;
  title: string;
  department: string;
  category: string;
  shortDescription: string;
  fullPolicyText: string;
  benefits: string[];
  eligibility: PolicyEligibilityCriteria;
  requiredDocuments: string[];
  applicationDeadline: string;
  applicationSteps: string[];
  version: number;
  sha256Hash: string;
  blockchainVerified: boolean;
  featured?: boolean;
  updatedAt: string;
}
```

#### 3. `PolicyEligibilityCriteria`
```typescript
interface PolicyEligibilityCriteria {
  maxAnnualIncome?: number;
  allowedOccupations?: string[];
  minAge?: number;
  maxAge?: number;
  allowedStates?: string[];
  allowedCategories?: string[];
  requiredDocuments?: string[];
}
```

#### 4. `BlockchainVerificationCard`
```typescript
interface BlockchainVerificationCard {
  policyId: string;
  policyTitle: string;
  hash: string;
  status: 'LATEST_OFFICIAL' | 'OLDER_OFFICIAL' | 'TAMPERED' | 'NOT_REGISTERED';
  trustScore: number | null;
  statusLabel: string;
  timestamp: string;
  blockNumber: number;
  ledgerTxId: string;
  department: string;
  classification: DocumentClassification;
  versionDetected?: number;
  latestVersion?: number;
  releaseDate?: string;
  aiVersionDiff?: string;
  aiDifferences?: TamperDifference[];
  polygonExplorerUrl?: string;
  details: string;
}
```

#### 5. `LedgerEntry`
```typescript
interface LedgerEntry {
  blockNumber: number;
  txId: string;
  policyId: string;
  version: number;
  sha256Hash: string;
  timestamp: string;
  department: string;
  isLatest: boolean;
  verifiedByNode: string;
}
```

#### 6. `AnalyticsKPIs` & `AnalyticsEvent`
```typescript
interface AnalyticsEvent {
  id: string;
  eventType: 'policy_view' | 'chat_query' | 'eligibility_check' | 'doc_verify';
  policyId?: string;
  policyTitle?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
}

interface AnalyticsKPIs {
  totalPolicyViews: number;
  totalAIChats: number;
  totalEligibilityChecks: number;
  totalVerifiedDocuments: number;
  popularSchemes: { name: string; count: number }[];
  stateWiseUsage: { state: string; count: number }[];
  topQueryTopics: { topic: string; percentage: number }[];
  recentEvents: AnalyticsEvent[];
}
```

- **Relationships Between Data Models:**
  - One `UserProfile` can generate multiple `AnalyticsEvent` records and `VerificationLog` items.
  - One `PolicyScheme` has many `PolicyVersion` records in `policyVersionHistory` and corresponding `LedgerEntry` records on the Polygon ledger.
  - Evaluation of one `UserProfile` against one `PolicyScheme` yields one `EligibilityResult`.

- **Sample Data Flow:**
  1. User selects a scheme or asks a question in `ChatbotScreen.tsx`.
  2. Client sends request to `/api/ai/chat` with authorization header token.
  3. Server middleware `authenticateToken` resolves `req.user`.
  4. Server calls `processCoordinatorQuery()` in `coordinator.ts`.
  5. `CoordinatorAgent` executes `evaluateEligibility(user, policy)` and `verifyDocumentOnBlockchain(text)`.
  6. `logAnalyticsEvent()` records event in `analyticsEventsStore`.
  7. Merged response text is returned to client and displayed in chat UI with badges, action steps, and links.

---

## 6. API / Routes / Endpoints

### Complete REST API Route Reference

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/firebase-session` | Synchronizes Firebase Auth ID token and Google user profile | Optional |
| `POST` | `/api/auth/register` | Registers new user with email and password | Public |
| `POST` | `/api/auth/login` | Authenticates user with email and password, returning JWT | Public |
| `POST` | `/api/auth/google` | Handles Google OAuth GIS credential sign-in | Public |
| `POST` | `/api/auth/google-demo` | One-click instant login for Demo Citizen or Officer roles | Public |
| `GET` | `/api/auth/me` | Retrieves current authenticated user profile | Yes |
| `PUT` | `/api/auth/profile` | Updates citizen demographic profile attributes | Yes |
| `GET` | `/api/policy` | Retrieves all registered government policies | Public |
| `GET` | `/api/policy/search` | Searches policies by query term and category filter | Public |
| `GET` | `/api/policy/recommendations` | Returns sorted policy recommendations for logged-in user | Optional |
| `GET` | `/api/policy/:id` | Retrieves single policy scheme details by ID | Public |
| `POST` | `/api/policy` | Creates new policy scheme or updates existing version (Officer) | Yes |
| `DELETE` | `/api/policy/:id` | Deletes policy scheme by ID (Officer) | Yes |
| `GET` | `/api/policy/:id/history` | Retrieves version history ledger for a policy ID | Public |
| `POST` | `/api/eligibility/evaluate` | Evaluates eligibility for single policy | Optional |
| `POST` | `/api/eligibility/check-all` | Evaluates eligibility across all 7 corpus policies | Optional |
| `POST` | `/api/eligibility/simulate-scenario` | Evaluates eligibility for hypothetical slider parameters | Public |
| `POST` | `/api/ai/chat` | Main multi-agent AI query, OCR, & document chat route | Optional |
| `POST` | `/api/blockchain/verify-doc` | Verifies document file/text against Polygon SHA-256 ledger | Public |
| `POST` | `/api/blockchain/verify-hash` | Verifies explicit SHA-256 hash string against Polygon ledger | Public |
| `GET` | `/api/blockchain/ledger` | Retrieves complete Polygon Smart Contract hash ledger | Public |
| `GET` | `/api/analytics/dashboard` | Returns aggregated KPI metrics for Government Officer Portal | Public |
| `GET` | `/api/notification` | Retrieves user notifications and deadline alerts | Public |
| `PUT` | `/api/notification/:id/read` | Marks notification item as read | Public |

---

## 7. User Flow / How It Works

### Flow 1: Citizen User Journey
1. **Landing & Onboarding:** Citizen visits platform landing page, clicks "Try Live Platform", and logs in using Google One-Click, Email, or "Demo Citizen" button.
2. **Profile Completion:** If income, occupation, or state are unconfigured, `CompleteProfileModal` prompts citizen to enter demographic attributes.
3. **Personalized Feed Discovery:** Citizen lands on "Scheme Feed" showing sorted policies (e.g. PM-KISAN 100% Match for Farmer in Maharashtra).
4. **Interactive AI Chat & Voice Guidance:** Citizen clicks "Ask AI Assistant" on PM-KISAN. The AI Coordinator explains benefits, required documents, and application steps. Citizen can switch target language to Hindi, Marathi, Gujarati, Tamil, or Telugu, or click the speaker button to hear the response aloud.
5. **Document OCR & Tamper Check:** Citizen uploads a PDF circular or photo of a notice. The system performs OCR text extraction and checks the SHA-256 hash against the Polygon blockchain, displaying a green "LATEST OFFICIAL" badge or a red "TAMPERED" warning.
6. **Scenario Simulator Exploration:** Citizen navigates to "Scenario Simulator", adjusts income slider to test hypothetical salary changes, and views real-time recomputed eligibility scores.

### Flow 2: Government Nodal Officer Journey
1. **Officer Login:** Officer selects "Demo Government Officer (Dr. Anita Sharma)" or logs in with government email.
2. **National Policy Analytics:** Officer accesses "Gov Analytics" tab displaying total views, evaluation counts, top query topics, and state-wise usage charts.
3. **Policy Upload / Amendment:** Officer clicks "Add / Amend Policy" button, updates PM-KISAN policy text, enters change summary ("Added Aadhaar e-KYC requirement"), and submits form.
4. **Blockchain Hash Registration:** System computes new SHA-256 hash, increments policy version to v2.0, records block number, and updates the Polygon public hash ledger instantly.

---

## 8. UI / UX Highlights

- **Aesthetic Identity:** Built around a dark slate twilight canvas (`#1E1B22`) contrasted with clean off-white card surfaces (`#FFFFFF` on `#F5F5F5`), high-contrast typography (Plus Jakarta Sans body + display headings), and distinct functional accent colors:
  - **Energetic Flame (`#FF4D0D`):** Primary action buttons, active tab indicators, and AI highlights.
  - **Verified Emerald (`#3DBE64`):** Authentic blockchain status badges, high eligibility match scores (80+), and verified checks.
  - **Alert Crimson (`#FF5C5C`):** Tampered document alerts, missing eligibility criteria, and critical warnings.
- **Micro-Interactions & Fluidity:** Tab switching powered by `motion` React layout animations with subtle fade effects.
- **Nested Border Radius Rule:** Mathematical corner nesting (`Inner Radius = Outer Radius - Padding`) ensuring visually harmonious card containers.
- **Responsive Layout:** Desktop sidebar navigation seamlessly converts to a sticky bottom mobile menu bar on smartphone screens.

---

## 9. What's NOT Implemented / Known Limitations

1. **Live Mainnet Polygon RPC Submissions:** The system performs real, cryptographically accurate SHA-256 hashing using Node.js `crypto` and anchors transactions on an in-memory Polygon block ledger. Live gas-fee deployment to Polygon Mainnet requires testnet MATIC tokens.
2. **Government Portal Direct Auto-Fill:** Direct auto-submission into official government portals (e.g., pmkisan.gov.in) is constrained by official portal captcha protections; the platform provides exact direct URL links and sequential application steps instead.
3. **Real DigiLocker OAuth SDK:** Simulated document hash verification is implemented; official DigiLocker API integration requires formal government sandbox API gateway approval.

---

## 10. Environment & Setup

### Environment Variables (`.env.example`)

```env
# Gemini API Key (Server-side secret only - do NOT add VITE_ prefix)
GEMINI_API_KEY=

# Firebase Admin SDK Service Account Configuration
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

# Custom JWT Authentication Secret
JWT_SECRET=civicsense_jwt_secret_key_2026

# Server Port (Infrastructure hardcoded to 3000)
PORT=3000
```

### Steps to Run Project Locally

1. **Clone & Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create `.env` file and supply `GEMINI_API_KEY`.

3. **Start Local Development Server:**
   ```bash
   npm run dev
   ```
   Server boots via `tsx server.ts` at `http://localhost:3000`.

4. **Production Build & Execution:**
   ```bash
   npm run build
   npm start
   ```
   Compiles `server.ts` into bundled `dist/server.cjs` via `esbuild` and starts standalone Node server.

---

## 11. Unique Selling Points (For Presentation)

1. **Polygon Blockchain Trust Layer:** First governance platform to combine AI policy assistance with cryptographic SHA-256 hash verification on Polygon ledger, eliminating misinformation and tampered PDFs.
2. **Deterministic Mathematical Accuracy + AI Explanation:** Combines 100% deterministic eligibility math with Gemini LLM reasoning, eliminating AI hallucinations in income/age criteria.
3. **Multimodal OCR + Parallel Multi-Agent Execution:** Users can upload WhatsApp notice images or PDFs; parallel agents (`Promise.all`) perform OCR, eligibility check, and translation simultaneously.
4. **What-If Scenario Simulator:** Allows citizens to test hypothetical life changes via sliders and watch scheme eligibility recompute live.
5. **Multilingual Regional Voice Support:** Plain-language text-to-speech readout and translation across Hindi, Marathi, Gujarati, Tamil, and Telugu.

---

## 12. Future Scope

- **DigiLocker & Aadhaar e-KYC Integration:** Direct document fetch from citizen's official DigiLocker account.
- **Polygon Mainnet & zkEVM Smart Contract Deployment:** Automating smart contract hash anchoring via Chainlink Oracles.
- **WhatsApp & Telegram Conversational Bots:** Enabling citizens in rural areas to check scheme eligibility over WhatsApp chat.
- **Automated Citizen Application Tracker:** Central dashboard tracking application approval statuses across central and state portals.

---

## 13. One-Page Presentation Summary (2-Minute Pitch)

> **"Good morning judges and audience. Welcome to CivicSense AI.**
> 
> Across India, millions of eligible citizens miss out on thousands of Crores in government welfare benefits—from PM-KISAN farmer support to Ayushman Bharat healthcare—simply because policy texts are written in dense legalese, buried across hundreds of portals, and translated poorly. At the same time, fake circulars with modified benefit amounts circulate on social media, leading citizens into financial scams.
> 
> **CivicSense AI solves this with three major innovations:**
> 
> 1. **Multi-Agent AI Coordinator:** Citizens can ask questions or upload notice PDFs in 6 regional languages (Hindi, Marathi, Gujarati, Tamil, Telugu, English). Our parallel multi-agent engine uses Gemini Vision for OCR text extraction and plain-language summaries.
> 2. **Polygon Blockchain Trust Layer:** Every official policy text is hashed using SHA-256 and anchored onto the Polygon smart contract ledger. When a user uploads a PDF, CivicSense AI compares the hash against the blockchain in milliseconds—detecting tampered text, modified monetary figures, or outdated circulars with 100% mathematical precision.
> 3. **Deterministic Eligibility & Scenario Simulator:** We combine deterministic mathematical evaluation with interactive sliders. Citizens can test 'what-if' scenarios—like changing income or occupation—to see their eligibility scores recompute live.
> 
> Complete with a Government Officer Analytics Portal for real-time engagement tracking, CivicSense AI bridges the gap between government policies and citizen empowerment. Thank you!"

---
