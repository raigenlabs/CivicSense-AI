/**
 * CivicSense AI - Shared Data Types
 */

export type UserRole = 'CITIZEN' | 'OFFICER' | 'ADMIN';

export interface UserProfile {
  id: string;
  firebaseUid?: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  age?: number;
  gender?: string;
  occupation?: string;
  annualIncome?: number; // In INR per annum
  state?: string;
  district?: string;
  category?: string; // General, OBC, SC, ST, EWS
  preferredLanguage?: string; // en, hi, mr, gu, ta, te
  isFirstLogin?: boolean;
  created_at?: string;
}

export interface EligibilityRules {
  minAge?: number;
  maxAge?: number;
  maxAnnualIncome?: number;
  allowedOccupations?: string[];
  allowedStates?: string[]; // Empty means All India
  allowedCategories?: string[]; // Empty means All
  genderPreference?: string;
  requiredDocuments: string[];
}

export interface PolicyScheme {
  id: string;
  title: string;
  department: string;
  category: string; // Agriculture, Health, Business, Housing, Education, Energy
  shortDescription: string;
  fullPolicyText: string;
  benefits: string[];
  eligibility: EligibilityRules;
  requiredDocuments: string[];
  applicationDeadline: string;
  applicationSteps: string[];
  version: number;
  sha256Hash: string;
  blockchainVerified: boolean;
  featured?: boolean;
  updatedAt: string;
}

export interface PolicyVersion {
  versionId: string;
  policyId: string;
  versionNumber: number;
  sha256Hash: string;
  updatedBy: string;
  updatedAt: string;
  changeSummary: string;
}

export interface EligibilityResult {
  policyId: string;
  policyTitle: string;
  score: number; // 100 = Fully Eligible, 80 = Highly Eligible, 50 = Partially Eligible (Gaps), 20 = Not Eligible
  tierLabel: 'Fully Eligible' | 'Highly Likely' | 'Missing Requirements' | 'Ineligible';
  missingRequirements: string[];
  matchingFactors: string[];
  missingDocuments: string[];
  aiExplanation?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  agentsUsed?: string[]; // e.g. ['PolicyAgent', 'EligibilityAgent']
  trustCard?: BlockchainVerificationCard;
  actionSteps?: string[];
  officialLinks?: { title: string; url: string }[];
  eligibilityReport?: EligibilityResult;
}

export interface AIChatSession {
  id: string;
  userId: string;
  policyId?: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: string;
}

export type VerificationStatus = 'LATEST_OFFICIAL' | 'OLDER_OFFICIAL' | 'TAMPERED' | 'NOT_REGISTERED' | 'VERIFIED' | 'NOT_FOUND';

export interface DocumentClassification {
  docType: 'Government Policy' | 'Government Circular' | 'Scheme Notification' | 'Legal Document' | 'Certificate' | 'Medical Document' | 'Bank Document' | 'Unknown';
  isEligibleForVerification: boolean;
  confidence: number;
}

export interface TamperDifference {
  field: string;
  uploadedValue: string;
  officialValue: string;
}

export interface BlockchainVerificationCard {
  policyId: string;
  policyTitle: string;
  hash: string;
  status: VerificationStatus;
  trustScore: number | null; // 100%, 90%, 0%, or null for unsupported
  statusLabel: string; // e.g. "Official | Latest Version", "Official | Outdated Version", "Verification Failed", "Verification Unavailable"
  timestamp: string;
  blockNumber: number;
  ledgerTxId: string;
  department: string;
  details: string;
  classification?: DocumentClassification;
  versionDetected?: number;
  latestVersion?: number;
  releaseDate?: string;
  aiVersionDiff?: string; // What changed between older version and latest version
  aiDifferences?: TamperDifference[]; // Uploaded vs Official comparison table
  polygonExplorerUrl?: string;
}

export interface VerificationLog {
  id: string;
  hash: string;
  fileName?: string;
  fileSize?: string;
  docType: string;
  status: VerificationStatus;
  timestamp: string;
  versionDetected?: number;
  latestVersionDetected?: number;
  policyDetected?: string;
  trustScore: number | null;
  userId?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'SCHEME_MATCH' | 'DEADLINE_ALERT' | 'POLICY_UPDATE' | 'VERIFICATION_ALERT';
  policyId?: string;
  read: boolean;
  createdAt: string;
}

export interface SavedPolicy {
  id: string;
  userId: string;
  policyId: string;
  savedAt: string;
  notes?: string;
}

export interface AnalyticsKPIs {
  totalPolicyViews: number;
  totalAIChats: number;
  totalEligibilityChecks: number;
  totalVerifiedDocuments: number;
  popularSchemes: { name: string; count: number }[];
  stateWiseUsage: { state: string; count: number }[];
  topQueryTopics: { topic: string; percentage: number }[];
  recentEvents: AnalyticsEvent[];
}

export interface AnalyticsEvent {
  id: string;
  eventType: 'policy_view' | 'chat_query' | 'eligibility_check' | 'doc_verify' | 'policy_upload';
  policyId?: string;
  policyTitle?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
}

export interface APIEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
