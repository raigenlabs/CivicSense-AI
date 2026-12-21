# CivicSense AI

### Civic intelligence for understanding public policy, evaluating eligibility, and verifying document integrity.

CivicSense AI brings policy discovery, AI-assisted explanations, rule-based eligibility evaluation, multilingual assistance, and document-integrity checks into one civic information platform. It is designed to help people move from complex public information to clear, practical next steps—while keeping important decisions and verification signals inspectable.

> **Understand → Evaluate → Verify → Act**
>
> Turn policy information into accessible guidance, evaluate profile details against explicit scheme criteria, inspect document fingerprints, and surface practical application information.

---

## At a glance

- **Policy intelligence:** Explore policy and welfare-scheme information, compare key details, and get contextual answers.
- **Specialized AI agents:** Route civic questions through focused policy, eligibility, verification, translation, and general-assistance capabilities.
- **Deterministic eligibility evaluation:** Apply explicit policy rules to profile attributes and return scores, matching factors, and unmet requirements.
- **Multimodal document assistance:** Process uploaded document content and use AI assistance to summarize or interpret civic documents.
- **Cryptographic integrity checks:** Calculate SHA-256 fingerprints and compare them with the application's policy-hash ledger.
- **Citizen and officer experiences:** Provide citizen-facing discovery and assistance alongside role-restricted policy administration and analytics views.
- **Regional-language access:** Translate simplified guidance into English, Hindi, Marathi, Gujarati, Tamil, and Telugu.

---

## Platform architecture

The application is organized around a React client, an Express API gateway, domain services, and external AI and identity integrations.

```mermaid
flowchart TB
    subgraph Client["Client application"]
        UI["React + TypeScript UI"]
        Views["Policy feed · AI chat · Eligibility · Trust · Officer views"]
        UI --> Views
    end

    subgraph API["Express API gateway"]
        Auth["Authentication & role checks"]
        Routes["API route namespaces"]
        Auth --> Routes
    end

    subgraph Services["Domain services"]
        Policy["Policy service"]
        Eligibility["Deterministic eligibility engine"]
        Coordinator["AI coordinator"]
        Trust["Document integrity & ledger service"]
        Notifications["Notifications"]
        Analytics["Analytics"]
    end

    subgraph Integrations["External integrations"]
        Gemini["Google Gemini API"]
        Firebase["Firebase Admin Auth"]
        Polygon["Polygon contract interface / network configuration"]
    end

    Views --> Auth
    Routes --> Policy
    Routes --> Eligibility
    Routes --> Coordinator
    Routes --> Trust
    Routes --> Notifications
    Routes --> Analytics
    Auth <--> Firebase
    Coordinator <--> Gemini
    Coordinator --> Policy
    Coordinator --> Eligibility
    Coordinator --> Trust
    Coordinator --> Notifications
    Trust -. "contract integration boundary" .-> Polygon
```

### Request and agent orchestration

The AI coordinator classifies the incoming request, checks whether it is within the platform's civic scope, identifies relevant policy context, and selects the appropriate processing path. Specialized agents keep policy explanation, eligibility reasoning, verification, translation, and general civic assistance separate.

```mermaid
flowchart TD
    Q["Citizen query / uploaded document"] --> Scope["Scope classifier"]
    Scope -->|Out of scope| Safe["Civic-scope response"]
    Scope -->|In scope| Coordinator["CoordinatorAgent"]
    Coordinator --> Intent{"Request context"}
    Intent -->|Policy question| Policy["PolicyAgent"]
    Intent -->|Eligibility question| Rules["Eligibility service"]
    Intent -->|Eligibility explanation| EligibilityAgent["EligibilityAgent"]
    Intent -->|Document integrity| Verification["VerificationAgent"]
    Intent -->|General civic / document help| General["GeneralCivicAgent"]
    Policy --> Merge["Compose response"]
    Rules --> EligibilityAgent
    EligibilityAgent --> Merge
    Verification --> Merge
    General --> Merge
    Merge --> Translate{"Target language?"}
    Translate -->|Yes| Translation["TranslationAgent"]
    Translate -->|No| Response["Guidance · action steps · official links"]
    Translation --> Response
    Safe --> Response
```

The coordinator uses focused service calls and parallel agent execution where appropriate, then returns a unified response with the agents used and any relevant action steps, official links, eligibility report, or verification card.

---

## Core capabilities

### 1. AI-powered policy understanding

The policy intelligence layer helps make dense scheme and government-policy information easier to navigate.

- Summarizes policy information in citizen-friendly language.
- Answers contextual questions using policy details and scheme metadata.
- Produces practical application steps and surfaces official portal links where available.
- Supports general civic questions and uploaded-document assistance through a dedicated general civic agent.
- Uses a scope classifier to keep the assistant focused on civic, policy, eligibility, and official-document topics.

### 2. Deterministic eligibility evaluation

Eligibility computation is handled by a rule-based service rather than delegated to free-form language-model reasoning.

The engine evaluates available profile attributes against configured policy criteria, including:

- Annual income thresholds
- Minimum and maximum age
- Occupation restrictions
- State or regional availability
- Category requirements
- Required application documents

It returns a structured result containing a score tier, matching factors, unmet requirements, and document requirements. The AI eligibility agent can then explain that result in accessible language.

**Separation of responsibilities:** the rule engine computes the result; the language model explains it. The explanation layer is not the source of the eligibility score.

### 3. Document intelligence and integrity verification

CivicSense AI combines document understanding with a cryptographic fingerprint workflow.

- Accepts document text, file data, or an existing SHA-256 hash for verification workflows.
- Classifies supported document types using file metadata and text signals.
- Computes a SHA-256 fingerprint for the submitted content.
- Compares the fingerprint with entries in the application's policy-hash ledger.
- Returns a structured verification card with status, hash, policy context, and available version information.
- Maintains verification logs and policy-version history within the service layer.

#### Verification lifecycle

```mermaid
flowchart LR
    Input["Policy PDF · Circular · Notice · Text"] --> Classify["Document classification"]
    Classify --> Hash["SHA-256 fingerprint"]
    Hash --> Lookup["Policy hash ledger lookup"]
    Lookup --> Compare["Fingerprint & version comparison"]
    Compare --> State{"Verification outcome"}
    State -->|Current registered match| Latest["LATEST_OFFICIAL"]
    State -->|Known historical match| Older["OLDER_OFFICIAL"]
    State -->|Known policy, different hash| Tampered["TAMPERED"]
    State -->|No matching registration| Unknown["NOT_REGISTERED / NOT_FOUND"]
    Latest --> Report["Verification card & audit details"]
    Older --> Report
    Tampered --> Report
    Unknown --> Report
```

| Status | Interpretation |
| --- | --- |
| `LATEST_OFFICIAL` | Fingerprint matches the latest registered policy version. |
| `OLDER_OFFICIAL` | Fingerprint matches a known historical version. |
| `TAMPERED` | A policy is identified, but the submitted fingerprint does not match the registered version. |
| `NOT_REGISTERED` / `NOT_FOUND` | No applicable registered fingerprint was found, or the document is not supported for this verification path. |

**Implementation boundary:** SHA-256 computation and comparison are implemented in the repository. The current ledger service is an in-memory implementation seeded with demonstration entries; the Polygon contract module provides network configuration and contract-interface scaffolding. The current code should not be interpreted as proof that live Polygon Mainnet transactions are being submitted or that ledger entries are independently immutable on-chain.

### 4. Policy discovery and recommendations

- Browse and search the policy corpus by query and category.
- View policy details, benefits, required documents, deadlines, and application steps.
- Retrieve profile-based policy recommendations.
- Compare eligibility outcomes across the available policy catalogue.

### 5. Citizen and officer workflows

The application includes distinct experiences for citizens and authorized administrative roles.

**Citizen workflows**
- Discover policies and scheme information.
- Ask questions through the AI assistant.
- Review eligibility results and missing requirements.
- Submit documents for supported integrity checks.
- Receive policy, scheme-match, and deadline notifications.

**Officer and administrator workflows**
- Manage policy records through role-protected API routes.
- Register policy fingerprints through the ledger service.
- Review analytics covering policy views, AI queries, eligibility checks, and document verification activity.

Role checks are enforced in the Express API for protected policy-management operations.

### 6. Multilingual and accessible interaction

Simplified policy responses can be translated into:

- English
- Hindi
- Marathi
- Gujarati
- Tamil
- Telugu

The client also includes voice-oriented interaction capabilities through browser speech APIs.

---

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 6 |
| UI and motion | Tailwind CSS 4, Lucide React, Motion |
| Backend | Node.js, Express 4, TypeScript, tsx, esbuild |
| AI | Google Gemini API via `@google/genai` |
| Identity | Firebase Admin Authentication, JWT, bcryptjs |
| Integrity | Node.js crypto, SHA-256 |
| Blockchain integration boundary | Polygon network configuration and contract ABI interface |
| Browser capabilities | Web Speech APIs |

---

## Getting started

### Requirements

- Node.js 18 or later
- npm 9 or later
- A Gemini API key for live AI-powered features
- Firebase project configuration if using Firebase authentication

### 1. Clone the repository

```bash
git clone https://github.com/raigenlabs/CivicSense-AI.git
cd CivicSense-AI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Create a `.env` file in the project root:

```env
# Required for Gemini-powered AI services
GEMINI_API_KEY=your_gemini_api_key

# Optional: custom JWT signing secret for the local authentication flow
JWT_SECRET=replace_with_a_long_random_secret

# Optional: Express port (the current server implementation defaults to 3000)
PORT=3000
```

Firebase Admin initialization currently reads the project ID from the repository's `firebase-applet-config.json`. Configure that file for your Firebase project when enabling Firebase authentication. Do not commit private service-account credentials or secrets.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Build and run for production

```bash
npm run build
npm run start
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express server with the Vite development middleware. |
| `npm run build` | Build the frontend and bundle the server. |
| `npm run start` | Start the bundled production server. |
| `npm run lint` | Run the TypeScript compiler in no-emit mode. |

---

## Repository layout

```text
CivicSense-AI/
├── src/
│   ├── components/          # React UI modules
│   ├── lib/                 # Client-side utilities and integrations
│   ├── App.tsx              # Application composition
│   ├── main.tsx             # Client entry point
│   └── types.ts             # Shared domain and API types
├── lib/
│   └── services/
│       ├── ai/              # Coordinator and specialized AI agents
│       ├── blockchain/      # Polygon network and contract interface
│       ├── ai/              # Policy, eligibility, translation and verification agents
│       ├── analytics.service.ts
│       ├── auth.service.ts
│       ├── blockchain.service.ts
│       ├── eligibility.service.ts
│       ├── notification.service.ts
│       └── policy.service.ts
├── server.ts                # Express API gateway and Vite middleware
├── package.json             # Dependencies and project scripts
└── README.md
```

---

## API surface

The Express server groups application endpoints by domain:

| Namespace | Responsibility |
| --- | --- |
| `/api/auth` | Registration, login, Google/Firebase session handling, profile operations |
| `/api/policy` | Policy listing, search, details, recommendations, and role-protected management |
| `/api/ai` | Coordinated civic assistant requests |
| `/api/eligibility` | Single-policy and catalogue-wide eligibility evaluation, scenario simulation |
| `/api/blockchain` | Document verification, ledger history, verification logs, hash registration |
| `/api/notification` | Notification retrieval and read state |
| `/api/analytics` | Activity logging and officer-facing analytics |

The API uses JSON request and response bodies. Protected routes accept bearer tokens; role-restricted policy operations require an authorized officer or administrator role.

---

## Security and trust considerations

- **Server-side AI integration:** Gemini requests are made by backend services, keeping the API key out of client-side code.
- **Password handling:** Passwords are hashed with bcryptjs in the local authentication service.
- **Token-based sessions:** JWT verification and Firebase ID-token verification are handled server-side.
- **Role-based authorization:** Officer and administrator checks protect policy-management routes.
- **Data minimization in the trust layer:** The integrity workflow relies on document fingerprints for matching; raw document contents do not need to be written to a public blockchain.
- **Explicit verification boundaries:** A locally computed hash or in-memory ledger match is not, by itself, a guarantee of government provenance or a live on-chain attestation.

For production deployments, configure strong secrets, review authentication and authorization policies, replace demonstration/in-memory stores with durable infrastructure, and connect the trust service to a deployed contract and independently verifiable transaction flow before describing records as on-chain verified.

---

## Current implementation notes

Some services in this repository are prototype-oriented and use in-memory data structures, including policy records, user records, notifications, analytics events, and the document ledger. These stores are useful for local development and demonstrations but do not provide durable persistence across process restarts.

The Polygon integration currently includes network/contract interface scaffolding; live Mainnet transaction submission is not implemented by the current in-memory ledger flow. Eligibility results are deterministic relative to the configured rules and profile data, and should not be treated as official government determinations.

---

## Contributing

Contributions are welcome. For substantial changes, open an issue first to discuss the proposed approach. Keep domain logic in the relevant service modules, preserve the separation between deterministic rule evaluation and AI-generated explanations, and document any new environment variables or external integrations.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request with a clear description of the change.

---

## License

See the [LICENSE](LICENSE) file for license terms.
