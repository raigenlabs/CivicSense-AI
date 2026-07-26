# CivicSense AI 🏛️
### *AI-Powered Civic Intelligence, Policy Transparency & Polygon Blockchain Verification System*

CivicSense AI is a next-generation civic engagement and policy trust platform designed to bridge the gap between citizens and government administration. By combining generative AI policy analysis with **Polygon Mainnet Blockchain SHA-256 cryptographic verification**, CivicSense AI combats policy misinformation, simplifies complex schemes, and empowers citizens with verifiable government data.

---

## 🌟 Key Features

### 1. ⛓️ Blockchain Verification System (Government Trust Layer)
- **SHA-256 Cryptographic Fingerprinting**: Calculates deterministic 256-bit hashes for official government policy PDFs and documents.
- **Polygon Mainnet Smart Contract Ledger**: Queries on-chain smart contracts to compare computed file fingerprints against anchored official records.
- **Tamper Detection & Differential Analysis**: Instantly highlights manipulated monetary values, modified terms, or unverified circulars with zero false positives.
- **Version Lineage Tracking**: Traces policy updates across official gazette releases (e.g., V1 → V2 → V3).
- **Public Audit Reports & Explorer Metadata**: Provides complete transaction logs, gas metrics, block height inspection, and Polygonscan links.

### 2. 📰 Civic Feed & Policy Intelligence
- **Official Policy Scheme Explorer**: Search, filter, and review verified welfare schemes (e.g., PM-KISAN, Ayushman Bharat, Skill India).
- **Interactive Scheme Comparison**: Side-by-side analysis of scheme eligibility, financial assistance, required documents, and application procedures.
- **Officer Updates & Official Releases**: Direct announcements from verified government departments.

### 3. 🤖 AI Civic Assistant
- **Natural Language Policy Querying**: Ask questions about scheme eligibility, documentation needs, and application timelines in plain language.
- **Multilingual Support**: Breaks down dense legalese into accessible summaries across multiple regional languages.
- **Eligibility Advisor**: Evaluates user criteria against active schemes to recommend applicable benefits.

### 4. 📢 Citizen Reporting & Officer Portal
- **Community Grievance Logging**: Citizens can report civic issues, track resolution progress, and view community feedback.
- **Officer Administrative Dashboard**: Role-based access for administrative officers to publish official updates, verify documents, and address reports.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Core**: React 18, TypeScript, Vite
- **Styling & UI**: Tailwind CSS, Lucide React Icons, Motion (`motion/react`)
- **Backend & Cloud Persistence**: Express.js server, Firebase Firestore, Firebase Authentication
- **Trust & Cryptography Layer**: Web Crypto API (SHA-256), Polygon POS Blockchain Smart Contract Interface

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation & Local Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-org/civicsense-ai.git
   cd civicsense-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Start Production Server**:
   ```bash
   npm run start
   ```

---

## 📁 Project Structure

```
civicsense-ai/
├── src/
│   ├── components/
│   │   ├── common/           # Navigation, Header, Layouts
│   │   ├── trust/            # Blockchain verification sub-components
│   │   ├── secondary/        # Verification workspace & secondary views
│   │   └── ...
│   ├── lib/                  # Utilities & Firebase configuration
│   ├── types.ts              # Global TypeScript interfaces & data models
│   ├── App.tsx               # Primary application container
│   └── main.tsx              # React entry point
├── server.ts                 # Express application server
├── package.json              # Dependency manifests and scripts
└── README.md                 # Project documentation
```

---

## 🔒 Security & Policy Authenticity

CivicSense AI treats policy authenticity as a core infrastructure requirement:
- **Zero-Trust File Inspection**: Files uploaded for verification are hashed client-side before ledger cross-referencing.
- **Immutable Ledger**: Polygon smart contracts ensure government notices cannot be altered post-issuance without detection.
- **Data Privacy**: No private user credentials or personal documents are stored publicly on the blockchain ledger.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
