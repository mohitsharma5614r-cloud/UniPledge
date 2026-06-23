export interface DocumentItem {
  id: string;
  name: string;
  consultantTip: string;
  isMandatory: boolean;
}

export interface InterviewQuestion {
  question: string;
  consultantAdvice: string;
}

export interface VisaGuide {
  id: string;
  countryName: string;
  approvalProbability: number;
  expectedTimeline: string;
  totalCost: string;
  financialBreakdown: { label: string; amount: string; isUpfront: boolean; note?: string }[];
  steps: { step: number; title: string; description: string; link?: string }[];
  documents: DocumentItem[];
  commonMistakes: string[];
  interviewQuestions: InterviewQuestion[];
}

export const visaGuides: VisaGuide[] = [
  {
    id: 'italy',
    countryName: 'Italy',
    approvalProbability: 88,
    expectedTimeline: '4 - 8 weeks',
    totalCost: '€50 (Visa Fee) + VFS Charges',
    financialBreakdown: [
      { label: 'Bank Balance Required', amount: '€6,079', isUpfront: false, note: 'Must be maintained in your or parents\' account for 3-6 months.' },
      { label: 'Visa Fee', amount: '€50', isUpfront: true },
      { label: 'VFS Service Charge', amount: '€20-30', isUpfront: true },
      { label: 'Health Insurance', amount: '€150/year', isUpfront: true, note: 'Welcome Association Italy (WAI) is recommended.' }
    ],
    steps: [
      { step: 1, title: 'Universitaly Pre-enrollment', description: 'Mandatory step. You must register on Universitaly.it and get a summary approved by the university.', link: 'https://www.universitaly.it/' },
      { step: 2, title: 'Gather Documents', description: 'Ensure all financial proofs and CIMEA/DOV are ready.' },
      { step: 3, title: 'Book VFS Appointment', description: 'Book a National Visa (Type D) appointment. Slots vanish quickly from June-August.', link: 'https://visa.vfsglobal.com/' },
      { step: 4, title: 'Attend Interview', description: 'Submit biometrics and answer basic motivation questions.' }
    ],
    documents: [
      { id: 'it-doc-1', name: 'Universitaly Summary', consultantTip: 'Must be validated by the university. Do not apply without it.', isMandatory: true },
      { id: 'it-doc-2', name: 'DOV or CIMEA Statement', consultantTip: 'Declaration of Value from consulate or Statement of Comparability from CIMEA. CIMEA is much faster.', isMandatory: true },
      { id: 'it-doc-3', name: 'Financial Proof (Bank Statements)', consultantTip: 'Last 6 months. Must have a clear stamp and signature from the bank manager on every page.', isMandatory: true },
      { id: 'it-doc-4', name: 'Proof of Accommodation', consultantTip: 'At least a 30-day Airbnb/hotel booking, but a rental contract is preferred.', isMandatory: true },
      { id: 'it-doc-5', name: 'Travel Insurance', consultantTip: 'Must cover medical up to €30,000 for the first 30 days of arrival.', isMandatory: true },
    ],
    commonMistakes: [
      'Applying without a validated Universitaly summary.',
      'Providing a "Sponsorship Letter" from an uncle or distant relative (Only parents are accepted).',
      'Unstamped bank statements (e-statements are often rejected unless officially stamped).'
    ],
    interviewQuestions: [
      { question: 'Why did you choose this specific university in Italy?', consultantAdvice: 'Never mention tourism. Talk specifically about the curriculum, professors, or lab facilities. Show you did your research.' },
      { question: 'Who is sponsoring your education?', consultantAdvice: 'State clearly that your parents are sponsoring. Know exactly what their profession is and their annual income.' },
      { question: 'Do you plan to stay in Italy after graduation?', consultantAdvice: 'The safest answer is that you plan to return to your home country to leverage your European degree, unless the course specifically has an integrated internship.' }
    ]
  },
  {
    id: 'germany',
    countryName: 'Germany',
    approvalProbability: 95,
    expectedTimeline: '4 - 6 weeks',
    totalCost: '€75',
    financialBreakdown: [
      { label: 'Blocked Account', amount: '€11,208', isUpfront: true, note: 'Must be locked in a German bank (e.g., Expatrio, Coracle) before applying.' },
      { label: 'Visa Fee', amount: '€75', isUpfront: true },
      { label: 'Public Health Insurance', amount: '€120/month', isUpfront: false, note: 'TK, AOK, or DAK. Often bundled with Expatrio/Coracle.' }
    ],
    steps: [
      { step: 1, title: 'Open Blocked Account', description: 'Use a provider like Expatrio or Coracle to open a Sperrkonto and transfer €11,208.' },
      { step: 2, title: 'Get Health Insurance', description: 'Get a public health insurance certificate (required for visa).' },
      { step: 3, title: 'Book VFS Appointment', description: 'Book a student visa appointment. Depending on your country, APS certification might be required first.' },
      { step: 4, title: 'Submit Documents', description: 'Submit 2 physical sets of all documents exactly in the order specified by the embassy.' }
    ],
    documents: [
      { id: 'de-doc-1', name: 'Admission Letter (Zulassungsbescheid)', consultantTip: 'Ensure the language of instruction is clearly stated.', isMandatory: true },
      { id: 'de-doc-2', name: 'Blocked Account Confirmation', consultantTip: 'The "Sperrkonto-Bestätigung" is the single most important document. Print it in color.', isMandatory: true },
      { id: 'de-doc-3', name: 'Motivation Letter', consultantTip: 'Very important for Germany. Keep it professional, 1-1.5 pages, focusing on academic reasons.', isMandatory: true },
      { id: 'de-doc-4', name: 'APS Certificate', consultantTip: 'Mandatory for students from India, China, and Vietnam.', isMandatory: true },
      { id: 'de-doc-5', name: 'Health Insurance Certificate', consultantTip: 'Must cover you from day 1 until university enrollment.', isMandatory: true },
    ],
    commonMistakes: [
      'Not maintaining the exact order of documents. German embassies are notoriously strict about the stacking order.',
      'Using a regular bank statement instead of a Blocked Account.',
      'Writing a vague motivation letter that sounds like a generic template.'
    ],
    interviewQuestions: [
      { question: 'Why Germany?', consultantAdvice: 'Mention the strong industry ties, low tuition, and specific engineering/research standards in Germany.' },
      { question: 'What is your course structure?', consultantAdvice: 'You MUST know your syllabus. Memorize 3-4 modules from your first semester. Failure to know this will lead to immediate rejection.' },
      { question: 'Where will you live?', consultantAdvice: 'Mention you have applied to the Studierendenwerk (dormitories) or are actively looking in specific areas.' }
    ]
  },
  {
    id: 'france',
    countryName: 'France',
    approvalProbability: 90,
    expectedTimeline: '2 - 4 weeks',
    totalCost: '€50',
    financialBreakdown: [
      { label: 'Living Expenses Proof', amount: '€7,380', isUpfront: false, note: '€615 per month for 12 months.' },
      { label: 'Campus France Fee', amount: '€75', isUpfront: true },
      { label: 'Visa Fee', amount: '€50', isUpfront: true, note: 'Discounted rate for Campus France students.' }
    ],
    steps: [
      { step: 1, title: 'Etudes en France', description: 'Register on the Campus France portal and submit your file.' },
      { step: 2, title: 'Campus France Interview', description: 'Attend the mandatory academic interview. This determines if you get the "Accord Prélable".' },
      { step: 3, title: 'France-Visas Application', description: 'Fill out the visa application online.', link: 'https://france-visas.gouv.fr/' },
      { step: 4, title: 'VFS Appointment', description: 'Submit biometrics and physical documents.' }
    ],
    documents: [
      { id: 'fr-doc-1', name: 'EEF Acceptance (Accord Prélable)', consultantTip: 'The PDF generated after your Campus France interview.', isMandatory: true },
      { id: 'fr-doc-2', name: 'Proof of Accommodation', consultantTip: 'CRITICAL: Must cover at least the first 3 months. Use CROUS or a trusted provider like LivinFrance.', isMandatory: true },
      { id: 'fr-doc-3', name: 'Financial Proof', consultantTip: 'Bank statements or a sponsor letter with their ID and 3 months of payslips.', isMandatory: true },
      { id: 'fr-doc-4', name: 'CV & Motivation Letter', consultantTip: 'Submit the exact same ones you uploaded to Campus France.', isMandatory: true },
    ],
    commonMistakes: [
      'Submitting fake or easily cancellable hotel bookings for accommodation. This results in instant rejection.',
      'Sponsor is not a direct relative (parents/siblings are best).',
      'Bombing the Campus France interview (it carries immense weight for the final visa decision).'
    ],
    interviewQuestions: [
      { question: 'Why France instead of the US or UK?', consultantAdvice: 'Talk about the Grande École system, specific French innovations in your field, or the quality of life.' },
      { question: 'Do you speak French?', consultantAdvice: 'If no, mention you are eager to learn and have enrolled in Duolingo/Alliance Française classes.' },
      { question: 'Explain your financial plan.', consultantAdvice: 'Be very confident about how your €615/month will be managed. Mention the CAF housing subsidy as a bonus.' }
    ]
  },
  {
    id: 'canada',
    countryName: 'Canada',
    approvalProbability: 75,
    expectedTimeline: '8 - 14 weeks',
    totalCost: '$235 CAD',
    financialBreakdown: [
      { label: 'Living Expenses Proof (GIC)', amount: '$20,635 CAD', isUpfront: true, note: 'Guaranteed Investment Certificate (mandatory for SDS stream).' },
      { label: 'First Year Tuition', amount: 'Varies', isUpfront: true, note: 'Must be paid upfront for SDS stream.' },
      { label: 'Study Permit Fee', amount: '$150 CAD', isUpfront: true },
      { label: 'Biometrics Fee', amount: '$85 CAD', isUpfront: true }
    ],
    steps: [
      { step: 1, title: 'Pay Tuition & Get GIC', description: 'Pay your 1st-year tuition in full and open a GIC for living expenses (SDS stream).' },
      { step: 2, title: 'Get PAL', description: 'Receive your Provincial Attestation Letter (PAL) from the university.' },
      { step: 3, title: 'Medical Exam', description: 'Complete your upfront medical exam with an IRCC-approved panel physician.' },
      { step: 4, title: 'Apply via IRCC', description: 'Submit your Study Permit application online.', link: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html' }
    ],
    documents: [
      { id: 'ca-doc-1', name: 'Letter of Acceptance (LOA) & PAL', consultantTip: 'Ensure the PAL is uploaded; applications without it are returned.', isMandatory: true },
      { id: 'ca-doc-2', name: 'GIC Certificate', consultantTip: 'Shows $20,635 CAD deposited. The best proof of funds for Canada.', isMandatory: true },
      { id: 'ca-doc-3', name: 'Tuition Receipt', consultantTip: 'Official receipt from the university showing 1st year is paid.', isMandatory: true },
      { id: 'ca-doc-4', name: 'Statement of Purpose (SOP)', consultantTip: 'Crucial for Canada. Must strongly prove your "ties to home country" and why you will leave after studying.', isMandatory: true },
      { id: 'ca-doc-5', name: 'Upfront Medical E-Medical Sheet', consultantTip: 'Upload the tracking sheet provided by the doctor.', isMandatory: true },
    ],
    commonMistakes: [
      'Weak Statement of Purpose. IRCC officers reject heavily on "purpose of visit" if they think you just want to immigrate.',
      'Applying via the non-SDS stream when eligible for SDS (SDS has much higher approval rates).',
      'Not demonstrating strong ties to the home country (e.g., family assets, future job prospects).'
    ],
    interviewQuestions: [
      { question: 'Note: Canada rarely conducts interviews.', consultantAdvice: 'For Canada, your SOP (Statement of Purpose) IS your interview. Spend weeks perfecting it.' }
    ]
  }
];
