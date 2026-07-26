/**
 * CivicSense AI - Authentication Service
 * Express JWT-based authentication & RBAC user role management
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserProfile, UserRole } from '../../src/types';

const JWT_SECRET = process.env.JWT_SECRET || 'civicsense-ai-secret-key-2026';

// Seed demo users matching SDD roles
let usersStore: (UserProfile & { passwordHash: string })[] = [
  {
    id: 'user-citizen-01',
    email: 'citizen@civicsense.in',
    name: 'Rajesh Kumar',
    role: 'CITIZEN',
    age: 34,
    gender: 'Male',
    occupation: 'Farmer',
    annualIncome: 180000,
    state: 'Maharashtra',
    district: 'Pune',
    category: 'OBC',
    preferredLanguage: 'en',
    passwordHash: bcrypt.hashSync('demo123', 8),
    created_at: new Date().toISOString()
  },
  {
    id: 'user-officer-01',
    email: 'officer@gov.in',
    name: 'Dr. Sunita Sharma',
    role: 'OFFICER',
    age: 45,
    gender: 'Female',
    occupation: 'Senior Nodal NITI Officer',
    annualIncome: 1200000,
    state: 'Delhi',
    district: 'New Delhi',
    category: 'General',
    preferredLanguage: 'en',
    passwordHash: bcrypt.hashSync('officer123', 8),
    created_at: new Date().toISOString()
  },
  {
    id: 'user-admin-01',
    email: 'admin@civicsense.gov.in',
    name: 'System Administrator',
    role: 'ADMIN',
    age: 40,
    gender: 'Other',
    occupation: 'IT Director',
    annualIncome: 2000000,
    state: 'Delhi',
    district: 'Central Delhi',
    category: 'General',
    preferredLanguage: 'en',
    passwordHash: bcrypt.hashSync('admin123', 8),
    created_at: new Date().toISOString()
  }
];

export function generateToken(user: UserProfile): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): { id: string; email: string; name: string; role: UserRole } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; email: string; name: string; role: UserRole };
  } catch {
    return null;
  }
}

export async function findUserByEmail(email: string): Promise<UserProfile | null> {
  const user = usersStore.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;
  const { passwordHash: _, ...profile } = user;
  return profile;
}

export async function findUserById(id: string): Promise<UserProfile | null> {
  const user = usersStore.find(u => u.id === id || u.firebaseUid === id);
  if (!user) return null;
  const { passwordHash: _, ...profile } = user;
  return profile;
}

export async function findUserByFirebaseUid(firebaseUid: string): Promise<UserProfile | null> {
  const user = usersStore.find(u => u.firebaseUid === firebaseUid);
  if (!user) return null;
  const { passwordHash: _, ...profile } = user;
  return profile;
}

export async function syncFirebaseUser(data: {
  firebaseUid: string;
  email: string;
  name?: string;
  picture?: string;
}): Promise<{ user: UserProfile; isNewUser: boolean }> {
  // Look up by firebaseUid
  let existingUser = usersStore.find(u => u.firebaseUid === data.firebaseUid);

  // Fallback: look up by email
  if (!existingUser && data.email) {
    existingUser = usersStore.find(u => u.email.toLowerCase() === data.email.toLowerCase());
  }

  if (existingUser) {
    existingUser.firebaseUid = data.firebaseUid;
    if (data.picture) existingUser.avatar = data.picture;
    if (data.name) existingUser.name = data.name;
    const { passwordHash: _, ...profile } = existingUser;
    const isProfileIncomplete = !profile.age || !profile.occupation || !profile.state;
    return { user: profile, isNewUser: isProfileIncomplete };
  }

  const newId = `user-${Date.now()}`;
  const newUser: UserProfile & { passwordHash: string } = {
    id: newId,
    firebaseUid: data.firebaseUid,
    email: data.email || `${data.firebaseUid}@civicsense.in`,
    name: data.name || 'Citizen User',
    avatar: data.picture,
    role: 'CITIZEN',
    preferredLanguage: 'en',
    passwordHash: '',
    isFirstLogin: true,
    created_at: new Date().toISOString()
  };

  usersStore.push(newUser);
  const { passwordHash: _, ...userProfile } = newUser;
  return { user: userProfile, isNewUser: true };
}

export async function registerUser(data: {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
  age?: number;
  gender?: string;
  occupation?: string;
  annualIncome?: number;
  state?: string;
  district?: string;
  category?: string;
  preferredLanguage?: string;
}): Promise<{ user: UserProfile; token: string }> {
  const existing = await findUserByEmail(data.email);
  if (existing) {
    throw new Error('User with this email already exists.');
  }

  const newId = `user-${Date.now()}`;
  const passwordHash = await bcrypt.hash(data.password, 8);

  const newUser: UserProfile & { passwordHash: string } = {
    id: newId,
    email: data.email,
    name: data.name,
    role: data.role || 'CITIZEN',
    age: data.age || 30,
    gender: data.gender || 'Not Specified',
    occupation: data.occupation || 'Self-Employed',
    annualIncome: data.annualIncome || 200000,
    state: data.state || 'Maharashtra',
    district: data.district || 'Mumbai',
    category: data.category || 'General',
    preferredLanguage: data.preferredLanguage || 'en',
    passwordHash,
    created_at: new Date().toISOString()
  };

  usersStore.push(newUser);

  const { passwordHash: _, ...userProfile } = newUser;
  const token = generateToken(userProfile);
  return { user: userProfile, token };
}

export async function loginUser(email: string, password: string): Promise<{ user: UserProfile; token: string }> {
  const user = usersStore.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw new Error('Invalid email or password');
  }

  const { passwordHash: _, ...userProfile } = user;
  const token = generateToken(userProfile);
  return { user: userProfile, token };
}

export async function loginWithGoogle(data: {
  email: string;
  name: string;
  picture?: string;
  sub?: string;
}): Promise<{ user: UserProfile; token: string; isNewUser: boolean }> {
  const existingUser = usersStore.find(u => u.email.toLowerCase() === data.email.toLowerCase());

  if (existingUser) {
    if (data.picture) existingUser.avatar = data.picture;
    if (data.name) existingUser.name = data.name;
    const { passwordHash: _, ...profile } = existingUser;
    const token = generateToken(profile);
    const isProfileIncomplete = !profile.age || !profile.occupation || !profile.state;
    return { user: profile, token, isNewUser: isProfileIncomplete };
  }

  const newId = `user-google-${Date.now()}`;
  const newUser: UserProfile & { passwordHash: string } = {
    id: newId,
    email: data.email,
    name: data.name || 'Citizen User',
    avatar: data.picture,
    role: 'CITIZEN',
    preferredLanguage: 'en',
    passwordHash: '',
    isFirstLogin: true,
    created_at: new Date().toISOString()
  };

  usersStore.push(newUser);
  const { passwordHash: _, ...userProfile } = newUser;
  const token = generateToken(userProfile);
  return { user: userProfile, token, isNewUser: true };
}

export async function updateUserProfile(id: string, updates: Partial<UserProfile>): Promise<UserProfile> {
  const idx = usersStore.findIndex(u => u.id === id);
  if (idx === -1) {
    throw new Error('User not found');
  }

  const current = usersStore[idx];
  // Do NOT allow setting Aadhaar, PAN, or Bank account fields
  const updated = {
    ...current,
    name: updates.name ?? current.name,
    age: updates.age ?? current.age,
    gender: updates.gender ?? current.gender,
    occupation: updates.occupation ?? current.occupation,
    annualIncome: updates.annualIncome ?? current.annualIncome,
    state: updates.state ?? current.state,
    district: updates.district ?? current.district,
    category: updates.category ?? current.category,
    preferredLanguage: updates.preferredLanguage ?? current.preferredLanguage
  };

  usersStore[idx] = updated;
  const { passwordHash: _, ...profile } = updated;
  return profile;
}
