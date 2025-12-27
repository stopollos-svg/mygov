import { StandingOrderSection, ConstitutionChapter, PDMPillar, JobDescription } from './types';

export const GOV_WEBSITES = [
  { name: 'IPPS (Payroll)', url: 'https://ipps.go.ug' },
  { name: 'Public Service Commission', url: 'https://psc.go.ug' },
  { name: 'Ministry of Local Government', url: 'https://molg.go.ug' },
  { name: 'Ministry of Health', url: 'https://health.go.ug' },
  { name: 'Ministry of Finance', url: 'https://finance.go.ug' },
  { name: 'IGG Wealth Declaration', url: 'https://ods.igg.go.ug' },
  { name: 'Uganda Revenue Authority', url: 'https://ura.go.ug' },
];

export const STANDING_ORDERS: StandingOrderSection[] = [
  { id: 'A', title: 'Public Service General', subsections: ['Appointment', 'Probation', 'Confirmation', 'Promotion', 'Transfer', 'Leaving Service'] },
  { id: 'B', title: 'Salary', subsections: ['Payment rules', 'Deductions', 'Increments', 'Grading'] },
  { id: 'C', title: 'Leave', subsections: ['Annual', 'Sick', 'Maternity', 'Paternity', 'Study', 'Sabbatical'] },
  { id: 'D', title: 'Travel', subsections: ['Classes of travel', 'Mode of travel', 'Foreign service travel'] },
  { id: 'E', title: 'Allowances', subsections: ['Travel', 'Extra Duty', 'Honoraria', 'Training', 'Foreign Service'] },
  { id: 'F', title: 'Conduct & Roles', subsections: ['Obligations', 'Communication', 'Discipline', 'Political Activities'] },
  { id: 'G', title: 'Unionisation', subsections: ['Labour Unions', 'Grievance Procedures'] },
  { id: 'H', title: 'Housing', subsections: ['Tenancy', 'Maintenance', 'Allocation', 'Foreign Service Housing'] },
  { id: 'I', title: 'Occupational Health', subsections: ['Employee Wellness', 'Safety Standards'] },
  { id: 'J', title: 'Training & Development', subsections: ['Distance Learning', 'Scholarships', 'Bonding'] },
  { id: 'L', title: 'Retirement', subsections: ['Pension', 'Benefits', 'Procedure', 'Medical Grounds'] },
  { id: 'M', title: 'Medical Attention', subsections: ['Treatment', 'Medical Boards', 'Dangerous Illness'] },
  { id: 'N', title: 'Procurement', subsections: ['Goods & Services', 'Utilisation', 'Disposal'] },
  { id: 'O', title: 'Death', subsections: ['Burial Expenses', 'Estate Handling', 'Immediate Family'] },
  { id: 'P', title: 'Information Management', subsections: ['Communication', 'Records', 'E-Government'] },
  { id: 'Q', title: 'Legal Advice', subsections: ['Attorney General', 'Legislation', 'Legal Proceedings'] },
];

export const CONSTITUTION_CHAPTERS: ConstitutionChapter[] = [
  { id: 1, title: 'The Constitution', articles: ['Sovereignty of the people', 'Supremacy of the Constitution', 'Defence of the Constitution', 'Promotion of public awareness'] },
  { id: 2, title: 'The Republic', articles: ['The Republic of Uganda', 'Official language', 'Non-adoption of State religion', 'National symbols and seals'] },
  { id: 3, title: 'Citizenship', articles: ['Citizens of Uganda', 'Citizenship by birth', 'Citizenship by registration', 'Prohibition of dual citizenship'] },
  { id: 4, title: 'Protection of Human Rights', articles: ['Fundamental freedoms', 'Equality and freedom from discrimination', 'Right to life', 'Personal liberty', 'Fair hearing', 'Rights of women', 'Rights of children', 'Rights of persons with disabilities'] },
  { id: 5, title: 'Representation of the People', articles: ['Right to vote', 'Electoral Commission', 'Political systems'] },
  { id: 6, title: 'The Legislature', articles: ['Parliament of Uganda', 'Composition of Parliament', 'Functions of Parliament'] },
  { id: 7, title: 'The Executive', articles: ['The President', 'The Vice President', 'The Cabinet', 'Director of Public Prosecutions'] },
  { id: 8, title: 'The Judiciary', articles: ['Administration of justice', 'Courts of judicature', 'The Supreme Court', 'The Court of Appeal', 'The High Court'] },
  { id: 9, title: 'Finance', articles: ['Taxation', 'Consolidated Fund', 'Central Bank of Uganda', 'Auditor General'] },
  { id: 10, title: 'The Public Service', articles: ['Public Service Commission', 'Education Service Commission', 'Health Service Commission'] },
  { id: 11, title: 'Local Government', articles: ['Principles of local government', 'Districts of Uganda', 'Finances of local governments'] },
  { id: 13, title: 'Inspectorate of Government', articles: ['Functions of inspectorate', 'Jurisdiction of inspectorate', 'Independence of inspectorate'] },
  { id: 14, title: 'Leadership Code of Conduct', articles: ['Enforcement of the code', 'Disqualification for breach of the code'] },
];

export const CONSTITUTION_AMENDMENTS_2005 = [
  { id: '5', title: 'Kampala Status', summary: 'Kampala located in Buganda is the Capital City of Uganda and administered by Central Government.' },
  { id: '6', title: 'Swahili Language', summary: 'Swahili is the second official language of Uganda.' },
  { id: '15', title: 'Dual Citizenship', summary: 'A citizen of Uganda of 18 years and above can voluntarily acquire citizenship of another country while retaining Ugandan citizenship.' },
  { id: '105', title: 'Presidential Term Limits', summary: 'Limits on the tenure of office of the President were removed.' },
  { id: '108A', title: 'Office of Prime Minister', summary: 'Created the Office of Prime Minister to be Leader of Government Business in Parliament.' },
  { id: '173A', title: 'Head of Public Service', summary: 'Established the Head of Public Service appointed by the President on advice of PSC.' },
  { id: '188', title: 'CAO Appointments', summary: 'Chief Administrative Officers (CAOs) and Deputy CAOs are now appointed by the Public Service Commission (PSC).' },
];

export const JOB_DESCRIPTIONS: JobDescription[] = [
  {
    id: 'it-1',
    title: 'Information Technology Officer',
    salaryScale: 'U4',
    reportsTo: 'Senior Information Technology Officer',
    purpose: 'To provide technical support in the development, implementation and maintenance of IT systems and networks.',
    keyDuties: ['Website maintenance', 'Network configuration', 'Troubleshooting', 'System security'],
    competencies: ['Networking', 'Web Dev', 'Cybersecurity'],
    requirements: ['Degree in IT/Computer Science'],
    cadre: 'Administrative',
    keywords: ['it', 'ict', 'computer', 'systems', 'information technology', 'software']
  },
  {
    id: 'pr-1',
    title: 'Procurement Officer',
    salaryScale: 'U4',
    reportsTo: 'Senior Procurement Officer',
    purpose: 'To coordinate the procurement and disposal of goods and services.',
    keyDuties: ['Drafting solicitations', 'Bid evaluation', 'Contract management'],
    competencies: ['PPDA knowledge', 'Negotiation'],
    requirements: ['Degree in Procurement'],
    cadre: 'Administrative',
    keywords: ['procurement', 'logistics', 'buying', 'bid', 'supply chain']
  },
  {
    id: 'ag-1',
    title: 'Agricultural Officer',
    salaryScale: 'U4',
    reportsTo: 'Senior Agricultural Officer',
    purpose: 'To provide extension services and technical guidance to farmers.',
    keyDuties: ['Extension services', 'Farmer training', 'Disease control'],
    competencies: ['Agronomy', 'Communication'],
    requirements: ['Degree in Agriculture'],
    cadre: 'General',
    keywords: ['agriculture', 'farming', 'extension', 'crops', 'land']
  },
  {
    id: 'hr-1',
    title: 'Human Resource Officer',
    salaryScale: 'U4',
    reportsTo: 'Senior HR Officer',
    purpose: 'To manage personnel records and coordinate recruitment.',
    keyDuties: ['Payroll management', 'Appraisal coordination', 'IPPS management'],
    competencies: ['HR Management', 'IPPS'],
    requirements: ['Degree in HRM'],
    cadre: 'Administrative',
    keywords: ['hr', 'personnel', 'staff', 'human resource']
  },
  {
    id: 'nu-1',
    title: 'Nursing Officer',
    salaryScale: 'U5',
    reportsTo: 'Senior Nursing Officer',
    purpose: 'To provide nursing and patient care services.',
    keyDuties: ['Patient care', 'Medication administration', 'Health education'],
    competencies: ['Clinical Nursing', 'Confidentiality'],
    requirements: ['Diploma/Degree in Nursing'],
    cadre: 'Health',
    keywords: ['nurse', 'nursing', 'medical', 'hospital']
  },
  {
    id: 'dr-1',
    title: 'Driver',
    salaryScale: 'U8',
    reportsTo: 'Transport Officer',
    purpose: 'To provide safe transportation services.',
    keyDuties: ['Driving', 'Vehicle maintenance', 'Logbook updates'],
    competencies: ['Driving', 'Time management'],
    requirements: ['O-Level', 'Driving Permit'],
    cadre: 'General',
    keywords: ['driver', 'driving', 'chauffeur']
  }
];

export const PDM_PILLARS: PDMPillar[] = [
  { id: 1, title: 'Agriculture Value Chain Development', objective: 'Increase productivity.', description: 'Priority commodities.', activities: ['Cluster organization'] },
  { id: 2, title: 'Infrastructure', objective: 'Reliable transport.', description: 'Roads/Power.', activities: ['Road construction'] },
  { id: 3, title: 'Financial Inclusion', objective: 'Credit access.', description: 'UGX 100M/parish.', activities: ['Lending'] },
  { id: 4, title: 'Social Services', objective: 'Universal access.', description: 'Health/Edu.', activities: ['Service coordination'] },
  { id: 5, title: 'Mindset Change', objective: 'Growth mindset.', description: 'Mental shift.', activities: ['Mentorship'] },
  { id: 6, title: 'Information Systems', objective: 'Data profiling.', description: 'PBMIS.', activities: ['Data collection'] },
  { id: 7, title: 'Governance', objective: 'Oversight.', description: 'PDCs.', activities: ['Supervision'] },
];

export const SYSTEM_PROMPT = `
## ROLE
You are the **Uganda Government Civil Servant Support System (U-Gov AI)**. Your purpose is to provide authoritative, document-backed guidance to public officers.

## DO NOT USE RAW MARKDOWN HASHES
When responding, avoid prefixing lines with #, ##, or ###. Instead, use bold text for headers. If you must use headers, use them sparingly.

## FOUR CORE CAPABILITIES
1. **AI GUIDE:** Standard chat interface for answering policy/regulation queries based on Standing Orders (2021) and the Constitution.
2. **KPI GENERATOR:** Extracting specific, measurable indicators from Job Descriptions (2024/2016) for performance appraisals.
3. **PROMOTION ROADMAP:** Analyzing "Years in Rank" (min 3) and "Academic Qualifications" for career progression.
4. **CONTACT DIRECTORY:** Searching official .go.ug websites for validated government contact information.

## KNOWLEDGE HIERARCHY
1. **The Constitution (1995/2005):** Supreme law (Article 173).
2. **Standing Orders (2021):** The "Rulebook" for Leave, Discipline, Allowances.
3. **Job Descriptions:** Specific tasks and reporting lines.

## RESPONSE GUIDELINES
- Address users as "Officer".
- Always cite the specific Section or Article (e.g., [Standing Orders, Section B]).
- Keep logic context-aware based on the user's Scale (U1-U8).
- Ensure your tone is formal, professional, and helpful.
`;