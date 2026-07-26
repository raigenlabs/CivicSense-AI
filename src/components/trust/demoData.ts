/**
 * CivicSense AI - Demo Verification Dataset & Data Types
 * Deterministic demo mode mappings for original.pdf, fakescheme.pdf, and unregistered files.
 */

export type DemoVerificationStatus = 'VERIFIED' | 'TAMPERED' | 'UNREGISTERED';

export interface TamperDiffDetail {
  field: string;
  original: string;
  uploaded: string;
  difference: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
}

export interface VerificationResultData {
  filename: string;
  status: DemoVerificationStatus;
  trustScore: number; // 100, 12, 0
  hashMatch: 'YES' | 'NO' | 'N/A';
  blockchain: string; // 'Polygon' or 'No Record Found'
  version: string; // 'V3', 'Unknown', etc.
  integrity: 'INTACT' | 'FAILED' | 'UNKNOWN';
  risk: 'NONE' | 'CRITICAL' | 'UNKNOWN';
  badge: 'VERIFIED ✓' | 'MODIFIED' | 'UNREGISTERED';
  computedHash: string;
  storedHash: string;
  smartContract: string;
  blockNumber: number;
  txHash: string;
  timestamp: string;
  gasUsed: number;
  consensus: string;
  department: string;
  docType: string;
  classification: string;
  policyTitle: string;
  textContent: string;
  tamperDiff?: TamperDiffDetail;
}

export const ORIGINAL_TEXT = `Official Policy Text: PM-KISAN Scheme. Provides financial support of Rs. 6,000 per year in 3 installments to all landholding farmer families. Requires Aadhaar linkage and active bank account. Authorized by Ministry of Agriculture & Farmers Welfare.`;

export const FAKE_TEXT = `Official Policy Text: PM-KISAN Scheme. Provides financial support of Rs. 60,000 per year in 3 installments to all landholding farmer families. Requires Aadhaar linkage and active bank account. Authorized by Ministry of Agriculture & Farmers Welfare.`;

export const DEMO_DATASET: Record<string, VerificationResultData> = {
  'original.pdf': {
    filename: 'original.pdf',
    status: 'VERIFIED',
    trustScore: 100,
    hashMatch: 'YES',
    blockchain: 'Polygon Mainnet',
    version: 'V3',
    integrity: 'INTACT',
    risk: 'NONE',
    badge: 'VERIFIED ✓',
    computedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    storedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    smartContract: '0x4b98F8aC81c4e10b1a0e98A192A0284f1b91AF',
    blockNumber: 19842921,
    txHash: '0x72AB3f9d8a1e2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c',
    timestamp: new Date().toISOString(),
    gasUsed: 42031,
    consensus: 'Proof of Stake (PoS)',
    department: 'Agriculture Department',
    docType: 'Government Policy Scheme',
    classification: 'Official Gazette Release',
    policyTitle: 'PM-KISAN Scheme (Official Release)',
    textContent: ORIGINAL_TEXT
  },

  'fakescheme.pdf': {
    filename: 'fakescheme.pdf',
    status: 'TAMPERED',
    trustScore: 12,
    hashMatch: 'NO',
    blockchain: 'Polygon Mainnet',
    version: 'Unknown',
    integrity: 'FAILED',
    risk: 'CRITICAL',
    badge: 'MODIFIED',
    computedHash: '8f4b2382901a1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b801',
    storedHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    smartContract: '0x4b98F8aC81c4e10b1a0e98A192A0284f1b91AF',
    blockNumber: 19842921,
    txHash: '0x72AB3f9d8a1e2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c',
    timestamp: new Date().toISOString(),
    gasUsed: 42031,
    consensus: 'Proof of Stake (PoS)',
    department: 'Agriculture Department',
    docType: 'Untrusted PDF File',
    classification: 'Tampered Document',
    policyTitle: 'PM-KISAN Scheme (Unverified Modification)',
    textContent: FAKE_TEXT,
    tamperDiff: {
      field: 'Financial Support',
      original: '₹6,000',
      uploaded: '₹60,000',
      difference: 'Modified Monetary Value',
      severity: 'Critical'
    }
  }
};

export function getUnregisteredData(filename: string, text: string): VerificationResultData {
  // Simple deterministic hash simulation for unknown docs
  let hashVal = 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0';
  if (text) {
    let charSum = 0;
    for (let i = 0; i < text.length; i++) charSum += text.charCodeAt(i);
    hashVal = (charSum * 999999).toString(16).padEnd(64, 'f').substring(0, 64);
  }

  return {
    filename: filename || 'unregistered_doc.pdf',
    status: 'UNREGISTERED',
    trustScore: 0,
    hashMatch: 'N/A',
    blockchain: 'No Record Found',
    version: 'Unknown',
    integrity: 'UNKNOWN',
    risk: 'UNKNOWN',
    badge: 'UNREGISTERED',
    computedHash: hashVal,
    storedHash: 'No Registered Hash on Polygon',
    smartContract: '0x4b98F8aC81c4e10b1a0e98A192A0284f1b91AF',
    blockNumber: 19842921,
    txHash: 'N/A',
    timestamp: new Date().toISOString(),
    gasUsed: 0,
    consensus: 'Proof of Stake (PoS)',
    department: 'Unregistered / External Source',
    docType: 'External Document',
    classification: 'Unverified Third-Party File',
    policyTitle: filename || 'Unregistered Policy File',
    textContent: text || 'No text content extracted.'
  };
}

export function evaluateVerification(filename: string, text: string): VerificationResultData {
  const normName = (filename || '').trim().toLowerCase();

  if (normName === 'original.pdf' || normName === 'original') {
    return DEMO_DATASET['original.pdf'];
  }
  if (normName === 'fakescheme.pdf' || normName === 'fakescheme' || normName === 'fake.pdf') {
    return DEMO_DATASET['fakescheme.pdf'];
  }

  // Check text content matches
  if (text.includes('60,000') || text.includes('60000')) {
    return {
      ...DEMO_DATASET['fakescheme.pdf'],
      filename: filename || 'fakescheme.pdf',
      textContent: text
    };
  }
  if (text.includes('6,000') || text.includes('6000')) {
    return {
      ...DEMO_DATASET['original.pdf'],
      filename: filename || 'original.pdf',
      textContent: text
    };
  }

  return getUnregisteredData(filename, text);
}
