/**
 * CivicSense AI - Policy Service
 * Manages policy corpus, retrieval, search, versioning, and SHA-256 hash generation
 */

import crypto from 'crypto';
import { PolicyScheme, PolicyVersion } from '../../src/types';

export function calculateSHA256(text: string): string {
  return crypto.createHash('sha256').update(text.trim()).digest('hex');
}

// Initial realistic Indian government policy corpus
const rawPoliciesData = [
  {
    id: 'pm-kisan',
    title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    department: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Agriculture',
    shortDescription: 'Income support of ₹6,000 per year in three equal instalments to all landholding farmer families.',
    fullPolicyText: `Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector Scheme to provide income support to all landholding farmers' families in the country to enable them to take care of expenses related to agriculture and allied activities as well as domestic needs. Under the scheme, an amount of ₹6,000/- per year is transferred directly into the bank accounts of farmer families in three equal instalments of ₹2,000/- every four months. Eligibility covers small and marginal farmer families who possess cultivable land up to 2 hectares in their name. High net worth individuals, constitutional post holders, serving/retired government employees, and income tax payers are excluded.`,
    benefits: [
      'Direct income support of ₹6,000 per year',
      '3 instalments of ₹2,000 paid directly via DBT',
      'Covers agricultural input costs (seeds, fertilizers, fuel)'
    ],
    eligibility: {
      maxAnnualIncome: 300000,
      allowedOccupations: ['Farmer', 'Agriculture Worker', 'Self-Employed Farmer', 'Smallholder'],
      allowedStates: [], // All India
      allowedCategories: [],
      requiredDocuments: ['Aadhaar Card', 'Land Ownership Certificate / Khasra Khatuni', 'Active Bank Account']
    },
    requiredDocuments: ['Land Ownership Proof', 'Identity Proof (Aadhaar/Voter ID)', 'Bank Account Passbook'],
    applicationDeadline: '2026-12-31',
    applicationSteps: [
      'Visit the PM-KISAN portal or nearby Common Service Centre (CSC)',
      'Click on "Farmers Corner" and select "New Farmer Registration"',
      'Upload land ownership details (Khasra/Khata number) and identity documents',
      'Submit the application for verification by State Nodal Officer',
      'Track status using Aadhaar number on the PM-KISAN Portal'
    ],
    version: 1,
    featured: true
  },
  {
    id: 'ayushman-bharat',
    title: 'Ayushman Bharat - PM-JAY (Health Insurance)',
    department: 'National Health Authority & Ministry of Health',
    category: 'Health',
    shortDescription: 'Free health insurance cover of up to ₹5 Lakh per family per year for secondary and tertiary care hospitalization.',
    fullPolicyText: `Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) is the world's largest government-funded healthcare scheme. PM-JAY provides a health cover of ₹5 Lakh per family per year for secondary and tertiary care hospitalization across public and empaneled private hospitals in India. It covers over 12 crore poor and vulnerable families (approximately 55 crore beneficiaries). The scheme is cashless and paperless at the point of service. There is no cap on family size, age, or gender. Pre-existing conditions are covered from day one of enrollment.`,
    benefits: [
      '₹5,000,000 health cover per family per year',
      'Cashless & paperless treatment at empaneled hospitals',
      'Covers 1,900+ medical packages including surgery and diagnostics'
    ],
    eligibility: {
      maxAnnualIncome: 250000,
      allowedOccupations: ['Laborer', 'Street Vendor', 'Domestic Worker', 'Farmer', 'Unemployed', 'Artisan', 'Driver'],
      allowedStates: [],
      allowedCategories: ['EWS', 'SC', 'ST', 'OBC', 'General'],
      requiredDocuments: ['Ration Card / SECC Data Proof', 'Identity Card', 'Family ID']
    },
    requiredDocuments: ['Ration Card', 'Aadhaar Card', 'Income Certificate'],
    applicationDeadline: '2027-03-31',
    applicationSteps: [
      'Check eligibility on beneficiary.nha.gov.in using Mobile Number or Ration Card',
      'Visit nearest empaneled hospital or Ayushman Kendra',
      'Present Ration Card and Identity Proof to the Ayushman Mitra',
      'Complete biometric e-KYC verification',
      'Receive instant e-Ayushman Card for family members'
    ],
    version: 1,
    featured: true
  },
  {
    id: 'pm-mudra',
    title: 'PM Mudra Yojana (PMMY Loan Scheme)',
    department: 'Ministry of Finance & SIDBI',
    category: 'Business',
    shortDescription: 'Collateral-free business loans up to ₹20 Lakh for non-farm micro and small enterprises.',
    fullPolicyText: `Pradhan Mantri MUDRA Yojana (PMMY) provides financial assistance to non-corporate, non-farm small/micro enterprises. Loans up to ₹20 Lakh are sanctioned by Member Lending Institutions (Banks, NBFCs, MFIs). MUDRA loans are divided into three categories: Shishu (loans up to ₹50,000), Kishor (loans from ₹50,000 to ₹5 Lakh), and Tarun (loans from ₹5 Lakh to ₹20 Lakh). No collateral security or third-party guarantee is required. Low processing fees and competitive interest rates enable budding entrepreneurs and micro businesses to scale operations.`,
    benefits: [
      'Collateral-free loans from ₹50,000 up to ₹20 Lakh',
      'Flexible repayment tenure up to 5 years',
      'Available for manufacturing, trading, services, and allied agriculture'
    ],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      allowedOccupations: ['Entrepreneur', 'Micro Business Owner', 'Shopkeeper', 'Artisan', 'Self-Employed', 'Trader'],
      allowedStates: [],
      allowedCategories: [],
      requiredDocuments: ['Business Plan Document', 'Identity Proof', 'Address Proof', 'Bank Statement for 6 Months']
    },
    requiredDocuments: ['Identity Proof', 'Address Proof of Business', 'Project Profile / Business Proposal'],
    applicationDeadline: '2026-11-30',
    applicationSteps: [
      'Prepare a clear Business Plan / Project Proposal describing capital requirements',
      'Apply online via JanSamarth portal or visit any scheduled commercial bank branch',
      'Fill Mudra Application Form (Shishu, Kishor, or Tarun)',
      'Submit applicant identity proof, quotation for machinery/goods, and business registration',
      'Bank processes and disburses loan directly to business account upon approval'
    ],
    version: 1,
    featured: true
  },
  {
    id: 'pm-awas',
    title: 'PMAY-U 2.0 (Pradhan Mantri Awas Yojana - Urban)',
    department: 'Ministry of Housing and Urban Affairs',
    category: 'Housing',
    shortDescription: 'Interest subsidy and financial grant of up to ₹2.5 Lakh for constructing or buying a pucca house in urban areas.',
    fullPolicyText: `PMAY-Urban 2.0 addresses urban housing shortages among EWS/LIG/MIG categories by ensuring a 'pucca' house to all eligible urban families. Financial assistance of up to ₹2.50 Lakh is provided per house through Credit Linked Subsidy Scheme (CLSS) or Beneficiary Led Construction (BLC). The beneficiary family must not own a pucca house anywhere in India. Female ownership or joint ownership with female head is encouraged. Special preference is given to widows, single women, SC/ST, persons with disabilities, and transgender individuals.`,
    benefits: [
      'Financial grant / Interest subsidy up to ₹2.50 Lakh',
      'Direct credit into home loan account',
      'Support for eco-friendly construction techniques'
    ],
    eligibility: {
      maxAnnualIncome: 600000,
      allowedOccupations: [],
      allowedStates: [],
      allowedCategories: ['EWS', 'LIG', 'MIG-I', 'SC', 'ST', 'OBC'],
      requiredDocuments: ['No-Pucca House Declaration', 'Income Certificate', 'Property Construction Plan / Land Ownership']
    },
    requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Affidavit stating no existing pucca house'],
    applicationDeadline: '2027-12-31',
    applicationSteps: [
      'Register on PMAY-U 2.0 portal (pmaymis.gov.in)',
      'Fill applicant details, household income, and land/dwelling details',
      'Upload Affidavit affirming non-ownership of any pucca house in India',
      'Urban Local Body (ULB) conducts physical inspection and site verification',
      'Subsidy credited directly into beneficiary bank/loan account upon sanction'
    ],
    version: 1,
    featured: false
  },
  {
    id: 'startup-india',
    title: 'Startup India Seed Fund Scheme (SISFS)',
    department: 'DPIIT & Ministry of Commerce and Industry',
    category: 'Business',
    shortDescription: 'Financial assistance up to ₹50 Lakh for proof of concept, prototype development, product trials, and market entry.',
    fullPolicyText: `The Startup India Seed Fund Scheme (SISFS) provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization. Grants up to ₹20 Lakh are provided for validation of proof of concept and prototype development. Convertible debentures or debt up to ₹50 Lakh are provided for commercialization and market entry. A startup must be DPIIT recognized, incorporated not more than 2 years ago, and have a business idea with a viable product or service with scope of scaling.`,
    benefits: [
      'Up to ₹20 Lakh grant for prototype development',
      'Up to ₹50 Lakh low-interest debt for market expansion',
      'Mentorship from DPIIT-approved incubators'
    ],
    eligibility: {
      minAge: 18,
      allowedOccupations: ['Startup Founder', 'Tech Entrepreneur', 'Researcher', 'Student Entrepreneur'],
      allowedStates: [],
      allowedCategories: [],
      requiredDocuments: ['DPIIT Recognition Certificate', 'Pitch Deck', 'Incorporation Certificate']
    },
    requiredDocuments: ['DPIIT Certificate', 'Company PAN', 'Pitch Deck & Prototype Demo Video'],
    applicationDeadline: '2026-10-31',
    applicationSteps: [
      'Apply for DPIIT Recognition on Startup India portal',
      'Log into SISFS Portal and select eligible incubators based on industry sector',
      'Submit detailed application including problem statement, prototype status, and market feasibility',
      'Incubator Seed Management Committee evaluates application and conducts pitch presentation',
      'Funds disbursed in milestones upon approval'
    ],
    version: 1,
    featured: false
  },
  {
    id: 'nmms-scholarship',
    title: 'National Means-cum-Merit Scholarship (NMMSS)',
    department: 'Department of School Education & Literacy',
    category: 'Education',
    shortDescription: 'Scholarship of ₹12,000 per annum to meritorious students of Economically Weaker Sections from Class IX to XII.',
    fullPolicyText: `The Centrally Sponsored Scheme 'National Means-cum-Merit Scholarship Scheme (NMMSS)' aims to award scholarships to meritorious students of economically weaker sections to arrest their drop out at class VIII and encourage them to continue their study at secondary stage. Scholarship of ₹12,000/- per annum (₹1,000 per month) is provided to selected students every year for study in classes IX, X, XI, and XII in state government, government-aided, and local body schools. Parents' annual income from all sources must not exceed ₹3,500,000.`,
    benefits: [
      '₹12,000 annual scholarship directly transferred to student bank account',
      'Financial security across 4 critical high school years',
      'Merit badge and academic mentorship'
    ],
    eligibility: {
      maxAnnualIncome: 350000,
      allowedOccupations: ['Student'],
      allowedStates: [],
      allowedCategories: [],
      requiredDocuments: ['Class 7/8 Marksheet (Min 55% marks)', 'Income Certificate of Parents', 'School Certificate']
    },
    requiredDocuments: ['Marksheet', 'Parent Income Certificate', 'Aadhaar / School Bonafide Certificate'],
    applicationDeadline: '2026-09-30',
    applicationSteps: [
      'Register on National Scholarship Portal (scholarships.gov.in)',
      'Apply under NMMSS scheme and select applicant State Nodal Officer',
      'Upload Class VIII marksheet and parental income certificate',
      'Appear for State Level Selection Examination (Mental Ability Test & Scholastic Aptitude Test)',
      'Scholarship disbursed directly via Direct Benefit Transfer (DBT) to student Aadhaar-seeded bank account'
    ],
    version: 1,
    featured: false
  },
  {
    id: 'pm-solar-ghar',
    title: 'PM-Surya Ghar: Muft Bijli Yojana',
    department: 'Ministry of New & Renewable Energy',
    category: 'Energy',
    shortDescription: 'Financial subsidy up to ₹78,000 for installing rooftop solar power systems with up to 300 units of free electricity monthly.',
    fullPolicyText: `PM-Surya Ghar: Muft Bijli Yojana aims to provide free electricity up to 300 units every month to 1 Crore households by assisting them in installing rooftop solar systems. Central Financial Assistance (CFA) provides a subsidy of ₹30,000 for 1 kW systems, ₹60,000 for 2 kW systems, and ₹78,000 for 3 kW or higher systems. Collateral-free low-interest loans (around 7% interest rate) are available from public sector banks. Households can also sell surplus electricity back to the local DISCOM grid to earn additional income.`,
    benefits: [
      'Capital subsidy of up to ₹78,000 directly into bank account',
      'Up to 300 units of free monthly electricity',
      'Income generation by selling surplus solar energy to grid'
    ],
    eligibility: {
      allowedOccupations: ['Homeowner', 'Resident', 'Farmer', 'Self-Employed', 'Pensioner', 'Salaried'],
      allowedStates: [],
      allowedCategories: [],
      requiredDocuments: ['Electricity Bill of Household', 'Roof Ownership Proof', 'Bank Passbook']
    },
    requiredDocuments: ['Latest Electricity Bill', 'Proof of Roof Ownership', 'Aadhaar Card'],
    applicationDeadline: '2027-06-30',
    applicationSteps: [
      'Register on National Portal for Rooftop Solar (pmsuryaghar.gov.in)',
      'Enter DISCOM consumer account number and select rooftop capacity (1-3 kW)',
      'Choose an empanelled solar vendor for site feasibility inspection and installation',
      'Upon installation, DISCOM installs net-meter and conducts inspection',
      'Subsidy credited into bank account within 30 days of net-meter commissioning'
    ],
    version: 1,
    featured: true
  }
];

// Initialize in-memory policies store with SHA-256 computed hashes
let policiesCorpus: PolicyScheme[] = rawPoliciesData.map(item => {
  const hash = calculateSHA256(item.fullPolicyText);
  return {
    ...item,
    sha256Hash: hash,
    blockchainVerified: true,
    updatedAt: new Date().toISOString()
  };
});

// Version history ledger
let policyVersionHistory: PolicyVersion[] = policiesCorpus.map(p => ({
  versionId: `v1-${p.id}`,
  policyId: p.id,
  versionNumber: 1,
  sha256Hash: p.sha256Hash,
  updatedBy: 'Ministry Nodal Officer (Govt Admin)',
  updatedAt: p.updatedAt,
  changeSummary: 'Initial official policy release and hash registration.'
}));

export async function getAllPolicies(): Promise<PolicyScheme[]> {
  return policiesCorpus;
}

export async function getPolicyById(id: string): Promise<PolicyScheme | undefined> {
  return policiesCorpus.find(p => p.id === id);
}

export async function searchPolicies(query: string, category?: string): Promise<PolicyScheme[]> {
  const q = query.toLowerCase().trim();
  return policiesCorpus.filter(p => {
    const matchesCategory = !category || category === 'All' || p.category.toLowerCase() === category.toLowerCase();
    if (!q) return matchesCategory;
    const matchesQuery = p.title.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.fullPolicyText.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export async function addOrUpdatePolicy(policyData: Partial<PolicyScheme> & { id: string; title: string; fullPolicyText: string; updatedBy?: string; changeSummary?: string }): Promise<PolicyScheme> {
  const existingIndex = policiesCorpus.findIndex(p => p.id === policyData.id);
  const newHash = calculateSHA256(policyData.fullPolicyText);
  const now = new Date().toISOString();

  if (existingIndex >= 0) {
    const oldPolicy = policiesCorpus[existingIndex];
    const newVersionNum = oldPolicy.version + 1;
    const updatedPolicy: PolicyScheme = {
      ...oldPolicy,
      ...policyData,
      version: newVersionNum,
      sha256Hash: newHash,
      blockchainVerified: true,
      updatedAt: now
    };
    policiesCorpus[existingIndex] = updatedPolicy;

    policyVersionHistory.push({
      versionId: `v${newVersionNum}-${updatedPolicy.id}`,
      policyId: updatedPolicy.id,
      versionNumber: newVersionNum,
      sha256Hash: newHash,
      updatedBy: policyData.updatedBy || 'Officer',
      updatedAt: now,
      changeSummary: policyData.changeSummary || 'Policy amendment updated by ministry authority.'
    });

    return updatedPolicy;
  } else {
    const newPolicy: PolicyScheme = {
      id: policyData.id,
      title: policyData.title,
      department: policyData.department || 'Ministry of Citizen Welfare',
      category: policyData.category || 'General',
      shortDescription: policyData.shortDescription || policyData.fullPolicyText.substring(0, 150) + '...',
      fullPolicyText: policyData.fullPolicyText,
      benefits: policyData.benefits || ['Direct government assistance and subsidies'],
      eligibility: policyData.eligibility || { requiredDocuments: ['Identity Proof', 'Income Proof'] },
      requiredDocuments: policyData.requiredDocuments || ['Identity Proof', 'Income Proof'],
      applicationDeadline: policyData.applicationDeadline || '2027-12-31',
      applicationSteps: policyData.applicationSteps || ['Apply via official online portal', 'Submit verified documents'],
      version: 1,
      sha256Hash: newHash,
      blockchainVerified: true,
      featured: false,
      updatedAt: now
    };
    policiesCorpus.push(newPolicy);

    policyVersionHistory.push({
      versionId: `v1-${newPolicy.id}`,
      policyId: newPolicy.id,
      versionNumber: 1,
      sha256Hash: newHash,
      updatedBy: policyData.updatedBy || 'Officer',
      updatedAt: now,
      changeSummary: 'New scheme created and registered on policy hash ledger.'
    });

    return newPolicy;
  }
}

export async function deletePolicy(id: string): Promise<boolean> {
  const lenBefore = policiesCorpus.length;
  policiesCorpus = policiesCorpus.filter(p => p.id !== id);
  return policiesCorpus.length < lenBefore;
}

export async function getPolicyVersionHistory(policyId: string): Promise<PolicyVersion[]> {
  return policyVersionHistory.filter(v => v.policyId === policyId);
}
