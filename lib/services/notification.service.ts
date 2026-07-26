/**
 * CivicSense AI - Notification Service
 * Seeds and delivers scheme updates, deadline alerts, and eligibility matches
 */

import { AppNotification } from '../../src/types';

let notificationsStore: AppNotification[] = [
  {
    id: 'notif-01',
    title: 'New Scheme Recommendation',
    message: 'Based on your profile (Farmer in Maharashtra), you are 100% eligible for PM-KISAN ₹6,000 yearly benefit.',
    type: 'SCHEME_MATCH',
    policyId: 'pm-kisan',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'notif-02',
    title: 'Upcoming Application Deadline',
    message: 'PM-Surya Ghar solar subsidy application window for Q3 is closing soon. Apply now for up to ₹78,000 grant.',
    type: 'DEADLINE_ALERT',
    policyId: 'pm-solar-ghar',
    read: false,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  },
  {
    id: 'notif-03',
    title: 'Blockchain Verification Passed',
    message: 'Ayushman Bharat policy text version 1.0 verified on Polygon POS Smart Contract with zero tamper signature.',
    type: 'VERIFICATION_ALERT',
    policyId: 'ayushman-bharat',
    read: true,
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

export async function getUserNotifications(): Promise<AppNotification[]> {
  return notificationsStore;
}

export async function markNotificationAsRead(id: string): Promise<boolean> {
  const notif = notificationsStore.find(n => n.id === id);
  if (notif) {
    notif.read = true;
    return true;
  }
  return false;
}

export async function createNotification(data: Omit<AppNotification, 'id' | 'read' | 'createdAt'>): Promise<AppNotification> {
  const newNotif: AppNotification = {
    ...data,
    id: `notif-${Date.now()}`,
    read: false,
    createdAt: new Date().toISOString()
  };
  notificationsStore.unshift(newNotif);
  return newNotif;
}
