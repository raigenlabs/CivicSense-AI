/**
 * CivicSense AI - Analytics Service
 * Logs and aggregates citizen activity events for the Government Officer & Admin Dashboard
 */

import { AnalyticsEvent, AnalyticsKPIs } from '../../src/types';

let analyticsEventsStore: AnalyticsEvent[] = [
  {
    id: 'evt-101',
    eventType: 'policy_view',
    policyId: 'pm-kisan',
    policyTitle: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    timestamp: new Date(Date.now() - 300000).toISOString()
  },
  {
    id: 'evt-102',
    eventType: 'chat_query',
    policyId: 'ayushman-bharat',
    policyTitle: 'Ayushman Bharat - PM-JAY',
    metadata: { query: 'What medical surgeries are covered?' },
    timestamp: new Date(Date.now() - 600000).toISOString()
  },
  {
    id: 'evt-103',
    eventType: 'eligibility_check',
    policyId: 'pm-mudra',
    policyTitle: 'PM Mudra Loan Scheme',
    metadata: { score: 100, result: 'Fully Eligible' },
    timestamp: new Date(Date.now() - 900000).toISOString()
  },
  {
    id: 'evt-104',
    eventType: 'doc_verify',
    policyId: 'pm-kisan',
    policyTitle: 'PM-KISAN Policy PDF',
    metadata: { status: 'VERIFIED', blockNumber: 18452095 },
    timestamp: new Date(Date.now() - 1200000).toISOString()
  }
];

export async function logAnalyticsEvent(
  eventType: AnalyticsEvent['eventType'],
  policyId?: string,
  policyTitle?: string,
  userId?: string,
  metadata?: Record<string, unknown>
): Promise<AnalyticsEvent> {
  const newEvt: AnalyticsEvent = {
    id: `evt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    eventType,
    policyId,
    policyTitle,
    userId,
    metadata,
    timestamp: new Date().toISOString()
  };
  analyticsEventsStore.unshift(newEvt);
  return newEvt;
}

export async function getAnalyticsKPIs(): Promise<AnalyticsKPIs> {
  const views = analyticsEventsStore.filter(e => e.eventType === 'policy_view').length + 1420;
  const chats = analyticsEventsStore.filter(e => e.eventType === 'chat_query').length + 980;
  const checks = analyticsEventsStore.filter(e => e.eventType === 'eligibility_check').length + 650;
  const verifications = analyticsEventsStore.filter(e => e.eventType === 'doc_verify').length + 320;

  return {
    totalPolicyViews: views,
    totalAIChats: chats,
    totalEligibilityChecks: checks,
    totalVerifiedDocuments: verifications,
    popularSchemes: [
      { name: 'PM-KISAN (Agriculture)', count: 420 },
      { name: 'Ayushman Bharat (Health)', count: 380 },
      { name: 'PM-Surya Ghar (Solar Energy)', count: 310 },
      { name: 'PM Mudra Loan (Business)', count: 240 },
      { name: 'PMAY-U 2.0 (Housing)', count: 180 }
    ],
    stateWiseUsage: [
      { state: 'Maharashtra', count: 540 },
      { state: 'Uttar Pradesh', count: 480 },
      { state: 'Karnataka', count: 390 },
      { state: 'Gujarat', count: 320 },
      { state: 'Delhi NCR', count: 210 }
    ],
    topQueryTopics: [
      { topic: 'Eligibility & Income Limits', percentage: 42 },
      { topic: 'Required Application Documents', percentage: 28 },
      { topic: 'Document Authenticity & Ledger Check', percentage: 18 },
      { topic: 'Subsidies & Disbursement Timeline', percentage: 12 }
    ],
    recentEvents: analyticsEventsStore.slice(0, 10)
  };
}
