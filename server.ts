/**
 * CivicSense AI - Express API Gateway & Vite Server
 * Implements all 8 route namespaces according to SDD architecture.
 */

import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

// Services
import { adminAuth } from './lib/services/firebaseAdmin';
import {
  registerUser,
  loginUser,
  loginWithGoogle,
  verifyToken,
  findUserById,
  findUserByFirebaseUid,
  syncFirebaseUser,
  updateUserProfile
} from './lib/services/auth.service';
import {
  getAllPolicies,
  getPolicyById,
  searchPolicies,
  addOrUpdatePolicy,
  deletePolicy,
  getPolicyVersionHistory
} from './lib/services/policy.service';
import { processCoordinatorQuery } from './lib/services/ai/coordinator';
import { evaluateEligibility, evaluateAllPolicies } from './lib/services/eligibility.service';
import {
  verifyDocumentOnBlockchain,
  verifyPolicyHash,
  verifyTextDocument,
  getLedgerHistory,
  storePolicyHash,
  getVerificationLogs
} from './lib/services/blockchain.service';
import { getUserNotifications, markNotificationAsRead } from './lib/services/notification.service';
import { logAnalyticsEvent, getAnalyticsKPIs } from './lib/services/analytics.service';
import { getRecommendedPoliciesForUser } from './lib/services/ai/recommendation-agent';
import { translateSimplifiedText } from './lib/services/ai/translation-agent';
import { UserProfile, UserRole } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper auth middleware
interface AuthRequest extends Request {
  user?: { id: string; email: string; name: string; role: UserRole };
}

async function authenticateToken(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    req.user = { id: 'guest', email: 'citizen@civicsense.in', name: 'Citizen User', role: 'CITIZEN' };
    return next();
  }

  try {
    // Try Firebase ID token verification first
    const decoded = await adminAuth.verifyIdToken(token);
    let user = (await findUserByFirebaseUid(decoded.uid)) || (await findUserById(decoded.uid));
    if (!user) {
      const synced = await syncFirebaseUser({
        firebaseUid: decoded.uid,
        email: decoded.email || '',
        name: decoded.name || (decoded.email ? decoded.email.split('@')[0] : 'Google Citizen'),
        picture: decoded.picture
      });
      user = synced.user;
    } else if (decoded.name && user.name !== decoded.name) {
      user.name = decoded.name;
    }
    req.user = { id: user.id, email: user.email, name: user.name, role: user.role };
    return next();
  } catch (err) {
    // Fallback to custom JWT token verification if available
    const decoded = verifyToken(token);
    if (decoded) {
      req.user = decoded;
      return next();
    }
    req.user = { id: 'guest', email: 'citizen@civicsense.in', name: 'Citizen User', role: 'CITIZEN' };
    return next();
  }
}

function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: 'Access denied. Insufficient role permissions.' });
    }
    next();
  };
}

// ==========================================
// 1. AUTH API NAMESPACE (/api/auth)
// ==========================================
app.post('/api/auth/firebase-session', async (req: Request, res: Response) => {
  try {
    const { idToken, name } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, error: 'ID token is required' });
    }
    const decoded = await adminAuth.verifyIdToken(idToken);
    const result = await syncFirebaseUser({
      firebaseUid: decoded.uid,
      email: decoded.email || '',
      name: name || decoded.name || (decoded.email ? decoded.email.split('@')[0] : 'Citizen User'),
      picture: decoded.picture
    });

    await logAnalyticsEvent('chat_query', undefined, undefined, result.user.id, {
      action: 'firebase_session_sync',
      isNewUser: result.isNewUser
    });

    res.json({
      success: true,
      message: result.isNewUser ? 'Firebase user synced (new)' : 'Firebase session authenticated',
      data: {
        user: result.user,
        isNewUser: result.isNewUser,
        token: idToken
      }
    });
  } catch (err: any) {
    console.error('Firebase token verification error:', err);
    res.status(401).json({ success: false, error: err.message || 'Firebase authentication failed' });
  }
});
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const result = await registerUser(req.body);
    res.json({ success: true, message: 'Account created successfully', data: result });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message || 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json({ success: true, message: 'Logged in successfully', data: result });
  } catch (err: any) {
    res.status(401).json({ success: false, error: err.message || 'Login failed' });
  }
});

app.post('/api/auth/google', async (req: Request, res: Response) => {
  try {
    const { credential, email, name, picture, sub } = req.body;
    let userEmail = email;
    let userName = name;
    let userPicture = picture;
    let userSub = sub;

    // If Google JWT Credential was sent from GIS One Tap / Google Button
    if (credential) {
      try {
        const parts = credential.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf-8'));
          userEmail = payload.email || userEmail;
          userName = payload.name || userName;
          userPicture = payload.picture || userPicture;
          userSub = payload.sub || userSub;
        }
      } catch (e) {
        console.error('Failed to parse Google JWT credential:', e);
      }
    }

    if (!userEmail) {
      return res.status(400).json({ success: false, error: 'Email is required for Google Sign In' });
    }

    const result = await loginWithGoogle({
      email: userEmail,
      name: userName || userEmail.split('@')[0],
      picture: userPicture,
      sub: userSub
    });

    await logAnalyticsEvent('chat_query', undefined, undefined, result.user.id, { action: 'google_login', isNewUser: result.isNewUser });

    res.json({
      success: true,
      message: result.isNewUser ? 'Google account created successfully' : 'Google sign-in successful',
      data: result
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Google authentication failed' });
  }
});

app.post('/api/auth/google-demo', async (req: Request, res: Response) => {
  try {
    const demoEmail = req.body.role === 'OFFICER' ? 'officer@gov.in' : 'citizen@civicsense.in';
    const user = await findUserById(demoEmail === 'officer@gov.in' ? 'user-officer-01' : 'user-citizen-01');
    if (user) {
      const { generateToken } = await import('./lib/services/auth.service');
      const token = generateToken(user);
      res.json({ success: true, message: 'Authenticated with Google Demo', data: { user, token } });
    } else {
      res.status(400).json({ success: false, error: 'Demo user not found' });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/auth/me', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await findUserById(req.user!.id);
    if (!user) return res.status(444).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/auth/profile', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const updated = await updateUserProfile(req.user!.id, req.body);
    await logAnalyticsEvent('chat_query', undefined, undefined, req.user!.id, { action: 'profile_update' });
    res.json({ success: true, message: 'Profile updated', data: updated });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// 2. POLICY API NAMESPACE (/api/policy)
// ==========================================
app.get('/api/policy', async (req: Request, res: Response) => {
  try {
    const policies = await getAllPolicies();
    res.json({ success: true, data: policies });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/policy/search', async (req: Request, res: Response) => {
  try {
    const query = (req.query.q as string) || '';
    const category = (req.query.category as string) || '';
    const results = await searchPolicies(query, category);
    res.json({ success: true, data: results });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/policy/recommendations', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await findUserById(req.user!.id);
    const defaultUser: UserProfile = user || {
      id: req.user?.id || 'guest', email: req.user?.email || 'citizen@civicsense.in', name: req.user?.name || 'Citizen User', role: 'CITIZEN',
      annualIncome: 250000, occupation: 'Self-Employed', age: 30, state: 'Delhi'
    };
    const recs = await getRecommendedPoliciesForUser(defaultUser);
    res.json({ success: true, data: recs });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/policy/:id', async (req: Request, res: Response) => {
  try {
    const policy = await getPolicyById(req.params.id);
    if (!policy) return res.status(404).json({ success: false, error: 'Policy not found' });
    await logAnalyticsEvent('policy_view', policy.id, policy.title);
    res.json({ success: true, data: policy });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/policy', authenticateToken, requireRole(['OFFICER', 'ADMIN']), async (req: AuthRequest, res: Response) => {
  try {
    const policy = await addOrUpdatePolicy({
      ...req.body,
      updatedBy: req.user!.name
    });
    await storePolicyHash(policy.id, policy.version, policy.sha256Hash, policy.department);
    await logAnalyticsEvent('policy_upload', policy.id, policy.title, req.user!.id);
    res.json({ success: true, message: 'Policy saved and hash registered on Polygon ledger', data: policy });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.delete('/api/policy/:id', authenticateToken, requireRole(['ADMIN']), async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await deletePolicy(req.params.id);
    res.json({ success: true, message: 'Policy removed', data: { deleted } });
  } catch (err: any) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ==========================================
// 3. AI AGENTS API NAMESPACE (/api/ai)
// ==========================================
app.post('/api/ai/chat', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { userQuery, activePolicyId, uploadedDocumentText, uploadedDocumentData, verificationCard, targetLanguage } = req.body;
    const user = (await findUserById(req.user!.id)) || {
      id: req.user!.id, email: req.user!.email, name: req.user!.name, role: req.user!.role,
      annualIncome: 250000, occupation: 'Self-Employed', age: 30, state: 'Delhi'
    };

    const result = await processCoordinatorQuery({
      userQuery: userQuery || '',
      userProfile: user,
      activePolicyId,
      uploadedDocumentText,
      uploadedDocumentData,
      verificationCard,
      targetLanguage
    });

    await logAnalyticsEvent('chat_query', activePolicyId, undefined, req.user!.id, {
      query: userQuery,
      agents: result.agentsUsed
    });

    res.json({ success: true, data: result });
  } catch (err: any) {
    console.error('AI Chat endpoint error:', err);
    res.status(500).json({ success: false, error: err.message || 'AI processing error' });
  }
});

// ==========================================
// 4. ELIGIBILITY API NAMESPACE (/api/eligibility)
// ==========================================
app.post('/api/eligibility/check', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { policyId } = req.body;
    const policy = await getPolicyById(policyId);
    if (!policy) return res.status(404).json({ success: false, error: 'Policy not found' });
    const user = (await findUserById(req.user!.id)) || {
      id: req.user!.id, email: req.user!.email, name: req.user!.name, role: req.user!.role,
      annualIncome: 250000, occupation: 'Self-Employed', age: 30, state: 'Delhi'
    };

    const evalRes = await evaluateEligibility(user, policy);
    await logAnalyticsEvent('eligibility_check', policy.id, policy.title, req.user!.id, { score: evalRes.score });
    res.json({ success: true, data: evalRes });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/eligibility/check-all', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = (await findUserById(req.user!.id)) || {
      id: req.user!.id, email: req.user!.email, name: req.user!.name, role: req.user!.role,
      annualIncome: 250000, occupation: 'Self-Employed', age: 30, state: 'Delhi'
    };

    const results = await evaluateAllPolicies(user);
    res.json({ success: true, data: results });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/eligibility/simulate-scenario', async (req: Request, res: Response) => {
  try {
    const { hypotheticalProfile } = req.body;
    const tempUser: UserProfile = {
      id: 'temp-sim',
      email: 'sim@civicsense.in',
      name: hypotheticalProfile.name || 'Hypothetical Citizen',
      role: 'CITIZEN',
      age: hypotheticalProfile.age || 30,
      annualIncome: hypotheticalProfile.annualIncome || 200000,
      occupation: hypotheticalProfile.occupation || 'Farmer',
      state: hypotheticalProfile.state || 'Maharashtra',
      category: hypotheticalProfile.category || 'General'
    };

    const results = await evaluateAllPolicies(tempUser);
    res.json({ success: true, data: results });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 5. BLOCKCHAIN API NAMESPACE (/api/blockchain)
// ==========================================
app.post('/api/blockchain/verify-doc', async (req: Request, res: Response) => {
  try {
    const { fileBase64, fileName, fileSize, textContent, policyIdHint, textOrHash, policyId } = req.body;

    let card;
    if (fileBase64 || fileName || fileSize || textContent) {
      card = await verifyDocumentOnBlockchain({
        fileBufferOrBase64: fileBase64,
        textContent: textContent || textOrHash,
        fileName,
        fileSize,
        policyIdHint: policyIdHint || policyId
      });
    } else if (/^[a-fA-F0-9]{64}$/.test((textOrHash || '').trim())) {
      card = await verifyPolicyHash(textOrHash.trim(), policyId);
    } else {
      card = await verifyTextDocument(textOrHash || '', policyId);
    }

    await logAnalyticsEvent('doc_verify', card.policyId, card.policyTitle, undefined, {
      status: card.status,
      trustScore: card.trustScore,
      docType: card.classification?.docType
    });

    res.json({ success: true, data: card });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/blockchain/history/:policyId', async (req: Request, res: Response) => {
  try {
    const history = await getLedgerHistory(req.params.policyId);
    res.json({ success: true, data: history });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/blockchain/logs', async (req: Request, res: Response) => {
  try {
    const logs = await getVerificationLogs();
    res.json({ success: true, data: logs });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/blockchain/register', authenticateToken, requireRole(['OFFICER', 'ADMIN']), async (req: AuthRequest, res: Response) => {
  try {
    const { policyId, version, sha256Hash, department } = req.body;
    if (!policyId || !sha256Hash) {
      return res.status(400).json({ success: false, error: 'policyId and sha256Hash are required' });
    }
    const entry = await storePolicyHash(policyId, version || 1, sha256Hash, department || 'Ministry Nodal Officer');
    res.json({ success: true, message: 'Policy hash registered on Polygon Smart Contract', data: entry });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 6. NOTIFICATION API NAMESPACE (/api/notification)
// ==========================================
app.get('/api/notification', async (req: Request, res: Response) => {
  try {
    const notifs = await getUserNotifications();
    res.json({ success: true, data: notifs });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/notification/:id/read', async (req: Request, res: Response) => {
  try {
    const success = await markNotificationAsRead(req.params.id);
    res.json({ success });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 7. TRANSLATION API NAMESPACE (/api/translation)
// ==========================================
app.post('/api/translation/translate', async (req: Request, res: Response) => {
  try {
    const { text, targetLang } = req.body;
    const translated = await translateSimplifiedText(text, targetLang);
    res.json({ success: true, data: { translated } });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 8. ANALYTICS API NAMESPACE (/api/analytics)
// ==========================================
app.get('/api/analytics/dashboard', authenticateToken, requireRole(['OFFICER', 'ADMIN']), async (req: AuthRequest, res: Response) => {
  try {
    const kpis = await getAnalyticsKPIs();
    res.json({ success: true, data: kpis });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start express server with Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CivicSense AI Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
