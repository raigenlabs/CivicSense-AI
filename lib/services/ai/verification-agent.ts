/**
 * CivicSense AI - Verification Agent
 * Orchestrates document hash verification against Polygon Blockchain ledger and returns Trust Dashboard report
 */

import { verifyTextDocument, verifyPolicyHash } from '../blockchain.service';
import { BlockchainVerificationCard } from '../../../src/types';

export async function processDocumentVerification(textOrHash: string, policyIdHint?: string): Promise<BlockchainVerificationCard> {
  const isHash = /^[a-fA-F0-9]{64}$/.test(textOrHash.trim());

  if (isHash) {
    return verifyPolicyHash(textOrHash.trim(), policyIdHint);
  } else {
    return verifyTextDocument(textOrHash, policyIdHint);
  }
}
